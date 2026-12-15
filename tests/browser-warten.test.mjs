// Wächter für die Wartehilfe vor gewollten Seitenwechseln (scripts/seitenwechsel.mjs, ladeanfragen in tests/browser/harness.mjs).
// Bricht ein Neuladen oder Schließen ein Bild ab, das noch lädt, schlägt die Fehlerüberwachung an
// (Chromium: net::ERR_ABORTED, Firefox: NS_BINDING_ABORTED, WebKit: Load request cancelled). Ein Bild aus einem nachgeladenen Programmteil startet
// erst, wenn React den Bereich einblendet; React 19 blendet nachgeladene Teile bis zu 300 ms gesammelt ein, die alte
// Ruhezeit von 250 ms war kürzer. Seit dem 24.11.2026 warten reload, goto und close von selbst (Tests unten).
// Geprüft mit einer nachgebauten Seite, ohne Browser.
import assert from 'node:assert/strict';
import test from 'node:test';
import {browserDateien} from './browser-dateien.mjs';
import {ladeanfragen, passBereit, passNeuBeginnen, ready, readyRuhig, RUHEZEIT} from './browser/harness.mjs';
import {beobachteAnfragen, installiere} from '../scripts/seitenwechsel.mjs';
import fs from 'node:fs';
import vm from 'node:vm';

// So lange hält React 19 das Einblenden nachgeladener Teile höchstens zurück (FALLBACK_THROTTLE_MS).
const REACT_SAMMELZEIT = 300;

function nachgebauteSeite({beimZeichnen, zeichnen} = {}) {
  const handler = {};
  const seite = {
    on: (name, fn) => { (handler[name] ??= []).push(fn); },
    waitForTimeout: ms => new Promise(r => setTimeout(r, ms)),
    // Zwei Bildwechsel der Seite: Dabei entscheidet der Browser, ob ein loading="lazy"-Bild jetzt lädt.
    evaluate: async () => {
      seite.versucht++;
      if (zeichnen) return zeichnen(seite.versucht);
      seite.gezeichnet++; beimZeichnen?.(); await new Promise(r => setTimeout(r, 20));
    },
    isClosed: () => false,
    gezeichnet: 0,
    versucht: 0,
  };
  const sende = (name, anfrage) => handler[name]?.forEach(fn => fn(anfrage));
  const anfrage = (typ, url) => ({resourceType: () => typ, isNavigationRequest: () => false, url: () => url});
  return {seite, sende, anfrage};
}
const warte = ms => new Promise(r => setTimeout(r, ms));

test('wartet auf ein Bild, das React bis zu 300 ms nach dem Programmteil einblendet', async () => {
  assert.ok(RUHEZEIT >= REACT_SAMMELZEIT + 200, 'die Ruhezeit braucht Reserve über Reacts Sammelzeit');
  const {seite, sende, anfrage} = nachgebauteSeite();
  const fertig = ladeanfragen(seite);
  const programmteil = anfrage('script', 'http://127.0.0.1/assets/discovery-topic-media.js');
  const bild = anfrage('image', 'http://127.0.0.1/photos/reef.jpg');
  let bildFertig = 0, zurueck = 0;
  sende('request', programmteil);
  setTimeout(() => sende('requestfinished', programmteil), 30);
  setTimeout(() => sende('request', bild), 30 + 290);
  setTimeout(() => { sende('requestfinished', bild); bildFertig = Date.now(); }, 30 + 290 + 60);
  await warte(40);
  await fertig();
  zurueck = Date.now();
  assert.ok(bildFertig, 'die Wartehilfe kam zurück, bevor das spät eingeblendete Bild überhaupt startete');
  assert.ok(zurueck >= bildFertig, 'die Wartehilfe kam zurück, während das Bild noch lud');
});

test('beginnt die Ruhezeit nach jeder Anfrage neu, auch nach einer, die zwischen zwei Prüfungen startet und endet', async () => {
  const {seite, sende, anfrage} = nachgebauteSeite();
  const fertig = ladeanfragen(seite);
  const daten = anfrage('fetch', 'http://127.0.0.1/world-photos.json');
  const bild = anfrage('image', 'http://127.0.0.1/world/elefant.webp');
  let bildFertig = 0;
  // Die Daten kommen kurz vor Ende der Ruhezeit schnell aus dem Zwischenspeicher (5 ms, zwischen zwei
  // Prüfungen im 50-ms-Takt); ihr Bild erscheint erst danach. Zählte die Ruhezeit nur ab dem Aufruf,
  // käme die Wartehilfe vor dem Bild zurück.
  const daten0 = RUHEZEIT - 200;
  setTimeout(() => sende('request', daten), daten0);
  setTimeout(() => sende('requestfinished', daten), daten0 + 5);
  setTimeout(() => sende('request', bild), daten0 + 5 + REACT_SAMMELZEIT - 10);
  setTimeout(() => { sende('requestfinished', bild); bildFertig = Date.now(); }, daten0 + 5 + REACT_SAMMELZEIT + 30);
  await fertig();
  assert.ok(bildFertig && Date.now() >= bildFertig, 'die Ruhezeit muss nach jeder Anfrage neu beginnen');
});

test('wartet zum Schluss zwei Bildwechsel der Seite ab und zählt Bilder, die dabei starten', async () => {
  let bild;
  const {seite, sende, anfrage} = nachgebauteSeite({
    beimZeichnen: () => {
      if (bild) return;
      bild = anfrage('image', 'http://127.0.0.1/photos/reef.jpg');
      sende('request', bild);
      setTimeout(() => sende('requestfinished', bild), 80);
    },
  });
  const fertig = ladeanfragen(seite);
  await fertig();
  assert.ok(seite.gezeichnet >= 2, 'nach dem Bild, das beim Zeichnen startete, muss noch einmal gezeichnet werden');
  assert.ok(bild, 'die Seite wurde nie gezeichnet');
});

test('nennt nach dem Zeitlimit die offenen Anfragen', async () => {
  const {seite, sende, anfrage} = nachgebauteSeite();
  const fertig = ladeanfragen(seite, {timeout: 300});
  sende('request', anfrage('image', 'http://127.0.0.1/photos/haengt.jpg'));
  await assert.rejects(fertig(), /noch vor dem gewollten Seitenwechsel: http:\/\/127\.0\.0\.1\/photos\/haengt\.jpg/);
});

test('zeichnet nach einem Dokumentwechsel noch einmal, bevor sie freigibt', async () => {
  const {seite} = nachgebauteSeite({
    zeichnen: async versuch => {
      if (versuch === 1) throw Error('Execution context was destroyed, most likely because of a navigation');
      seite.gezeichnet++;
    },
  });
  await ladeanfragen(seite)();
  assert.equal(seite.gezeichnet, 1, 'nach dem abgebrochenen Zeichnen muss die Seite noch einmal zeichnen');
});

test('bricht mit klarer Meldung ab, wenn die Seite nicht mehr zeichnet', {timeout: 5000}, async () => {
  const {seite} = nachgebauteSeite({zeichnen: () => new Promise(() => {})});
  await assert.rejects(ladeanfragen(seite, {timeout: RUHEZEIT + 400})(), /nicht zur Ruhe gekommen/);
});

// Automatische Wartepunkte: nachgebaute Playwright-Klassen, je Test frisch, damit installiere() sie neu einhängen kann.
// Die Ruhezeit ist hier kürzer (KURZ), damit der Wächter schnell bleibt; die echte prüfen die Tests oben.
const KURZ = 100;
function nachgebauteKlassen() {
  const protokoll = [];
  class Kontext {
    constructor() { this.seiten = []; this.routen = []; }
    pages() { return this.seiten; }
    async close() { protokoll.push('kontext geschlossen'); for (const seite of this.seiten) seite.geschlossen = true; }
    async route(url, handler) { this.routen.push(handler); }
    async unroute(url, handler) { this.routen = this.routen.filter(h => h !== handler); }
    async newPage() { const seite = new Seite(); this.seiten.push(seite); return seite; }
  }
  class Seite {
    constructor(adresse = 'http://127.0.0.1/') { this.adresse = adresse; this.handler = {}; this.geschlossen = false; }
    on(name, fn) { (this.handler[name] ??= []).push(fn); }
    sende(name, anfrage) { this.handler[name]?.forEach(fn => fn(anfrage)); }
    waitForTimeout(ms) { return new Promise(r => setTimeout(r, ms)); }
    async evaluate() { await new Promise(r => setTimeout(r, 10)); }
    isClosed() { return this.geschlossen; }
    url() { return this.adresse; }
    async reload() { protokoll.push('neu geladen'); }
    async goto(url) { protokoll.push('goto ' + url); this.adresse = url; }
    async close() { protokoll.push('geschlossen'); this.geschlossen = true; }
    async route(url, handler) { (this.routen ??= []).push(handler); }
    async unroute(url, handler) { this.routen = this.routen.filter(h => h !== handler); }
  }
  installiere(Kontext.prototype, Seite.prototype);
  return {Kontext, Seite, protokoll};
}
const bild = url => ({resourceType: () => 'image', isNavigationRequest: () => false, url: () => url});

test('reload wartet von selbst, bis eine laufende Anfrage fertig ist', async () => {
  const {Seite, protokoll} = nachgebauteKlassen();
  const seite = new Seite();
  beobachteAnfragen(seite, {proof: {errors: []}, ruhezeit: KURZ});
  const anfrage = bild('http://127.0.0.1/world/elefant.webp');
  seite.sende('request', anfrage);
  let fertig = 0;
  setTimeout(() => { seite.sende('requestfinished', anfrage); fertig = Date.now(); }, 200);
  await seite.reload();
  assert.ok(fertig && fertig <= Date.now(), 'reload kam, bevor das Bild fertig war');
  assert.deepEqual(protokoll, ['neu geladen']);
});

test('eine Anfrage, die ein route-Handler des Tests festhält, hält das Neuladen nicht auf', async () => {
  const {Kontext, Seite, protokoll} = nachgebauteKlassen();
  const kontext = new Kontext(), seite = new Seite();
  kontext.seiten.push(seite);
  const proof = {errors: []};
  beobachteAnfragen(seite, {proof, timeout: 1500, ruhezeit: KURZ});
  let freigeben;
  const halten = async eingriff => { await new Promise(r => { freigeben = r; }); return eingriff; };
  await kontext.route('**/held', halten);
  const anfrage = bild('http://127.0.0.1/held');
  seite.sende('request', anfrage);
  const behandelt = kontext.routen[0]({request: () => anfrage});
  await seite.reload();
  assert.deepEqual(proof.errors, [], 'auf eine festgehaltene Anfrage darf niemand warten');
  assert.deepEqual(protokoll, ['neu geladen']);
  freigeben();
  await behandelt;
  await kontext.unroute('**/held', halten);
  assert.equal(kontext.routen.length, 0, 'unroute muss den gehüllten Handler finden');
});

test('kommt die Seite vor dem Schließen nicht zur Ruhe, steht das im Bericht, und sie schließt trotzdem', async () => {
  const {Seite, protokoll} = nachgebauteKlassen();
  const seite = new Seite();
  const proof = {errors: []};
  beobachteAnfragen(seite, {proof, tag: '[chromium] ', timeout: 300});
  seite.sende('request', bild('http://127.0.0.1/photos/haengt.jpg'));
  await seite.close();
  assert.deepEqual(protokoll, ['geschlossen']);
  assert.equal(proof.errors.length, 1);
  assert.match(proof.errors[0], /^\[chromium\] Vor dem gewollten Seitenwechsel \(Schließen\): Anfragen laufen noch .*haengt\.jpg/);
});

test('der erste goto einer frischen Seite wartet nicht, ein späterer schon', async () => {
  const {Seite} = nachgebauteKlassen();
  const seite = new Seite('about:blank');
  beobachteAnfragen(seite, {proof: {errors: []}, ruhezeit: KURZ});
  let start = Date.now();
  await seite.goto('http://127.0.0.1/');
  assert.ok(Date.now() - start < KURZ, 'eine leere Seite hat nichts abzubrechen');
  start = Date.now();
  await seite.goto('http://127.0.0.1/#updates');
  assert.ok(Date.now() - start >= KURZ, 'eine geladene Seite wartet die Ruhezeit ab');
});

test('context.close wartet auf jede überwachte Seite des Kontexts', async () => {
  const {Kontext, Seite, protokoll} = nachgebauteKlassen();
  const kontext = new Kontext(), a = new Seite(), b = new Seite();
  kontext.seiten.push(a, b);
  beobachteAnfragen(a, {proof: {errors: []}, ruhezeit: KURZ});
  beobachteAnfragen(b, {proof: {errors: []}, ruhezeit: KURZ});
  const anfrage = bild('http://127.0.0.1/world/eisbaer.webp');
  b.sende('request', anfrage);
  let fertig = 0;
  setTimeout(() => { b.sende('requestfinished', anfrage); fertig = Date.now(); }, 200);
  await kontext.close();
  assert.ok(fertig, 'der Kontext schloss, während auf der zweiten Seite noch ein Bild lud');
  assert.deepEqual(protokoll, ['kontext geschlossen']);
});

test('Schließen zählt die Ruhezeit nur ab der letzten Anfrage: eine lange ruhige Seite schließt sofort', async () => {
  const {Seite} = nachgebauteKlassen();
  const ruhig = new Seite();
  beobachteAnfragen(ruhig, {proof: {errors: []}, ruhezeit: KURZ});
  const fertigeAnfrage = bild('http://127.0.0.1/world/elefant.webp');
  ruhig.sende('request', fertigeAnfrage);
  ruhig.sende('requestfinished', fertigeAnfrage);
  await warte(KURZ + 50);
  const start = Date.now();
  await ruhig.close();
  assert.ok(Date.now() - start < KURZ, 'war die Seite länger ruhig, schließt sie nach zwei Bildwechseln');
});

test('Schließen kurz nach einem Programmteil wartet auch auf Bilder, die React erst danach einblendet', async () => {
  const {Seite} = nachgebauteKlassen();
  const seite = new Seite();
  const proof = {errors: []};
  beobachteAnfragen(seite, {proof});
  const programmteil = {resourceType: () => 'script', isNavigationRequest: () => false, url: () => 'http://127.0.0.1/assets/knowledge-book.js'};
  seite.sende('request', programmteil);
  seite.sende('requestfinished', programmteil);
  // React blendet bis zu 300 ms später ein; erst dann startet das Bild.
  const bildAnfrage = bild('http://127.0.0.1/photos/buch.webp');
  let fertig = 0;
  setTimeout(() => seite.sende('request', bildAnfrage), REACT_SAMMELZEIT);
  setTimeout(() => { seite.sende('requestfinished', bildAnfrage); fertig = Date.now(); }, REACT_SAMMELZEIT + 100);
  await seite.close();
  assert.ok(fertig && fertig <= Date.now(), 'das Schließen kam, bevor das spät eingeblendete Bild fertig war');
  assert.deepEqual(proof.errors, []);
});

test('Schließen wartet auf eine laufende Anfrage', async () => {
  const {Seite} = nachgebauteKlassen();
  const ladend = new Seite();
  beobachteAnfragen(ladend, {proof: {errors: []}, ruhezeit: KURZ});
  const anfrage = bild('http://127.0.0.1/world/eisbaer.webp');
  ladend.sende('request', anfrage);
  let fertig = 0;
  setTimeout(() => { ladend.sende('requestfinished', anfrage); fertig = Date.now(); }, 200);
  await ladend.close();
  assert.ok(fertig && fertig <= Date.now(), 'eine laufende Anfrage wird vor dem Schließen fertig');
});

test('ohne Bericht wirft der Wartepunkt nicht: Meldung in console.error, und der Kontext schließt trotzdem', async () => {
  const {Kontext, protokoll} = nachgebauteKlassen();
  const kontext = new Kontext();
  const seite = await kontext.newPage();
  beobachteAnfragen(seite, {timeout: 300, ruhezeit: KURZ});
  seite.sende('request', bild('http://127.0.0.1/photos/haengt.jpg'));
  const meldungen = [], alt = console.error;
  console.error = meldung => meldungen.push(meldung);
  try {
    await kontext.close();
  } finally {
    console.error = alt;
  }
  assert.deepEqual(protokoll, ['kontext geschlossen']);
  assert.equal(meldungen.length, 1);
  assert.match(meldungen[0], /^Vor dem gewollten Seitenwechsel \(Schließen\): Anfragen laufen noch .*haengt\.jpg/);
});

test('nach dem ersten Zeitlimit wartet dieselbe Seite nicht noch einmal (ein Fehler im Bericht reicht)', async () => {
  const {Seite, protokoll} = nachgebauteKlassen();
  const seite = new Seite();
  const proof = {errors: []};
  beobachteAnfragen(seite, {proof, timeout: 300, ruhezeit: KURZ});
  seite.sende('request', bild('http://127.0.0.1/photos/haengt.jpg'));
  await seite.reload();
  const start = Date.now();
  await seite.reload();
  await seite.close();
  assert.ok(Date.now() - start < 200, 'nach dem ersten Scheitern darf kein Wartepunkt mehr das Zeitlimit abwarten');
  assert.equal(proof.errors.length, 1);
  assert.deepEqual(protokoll, ['neu geladen', 'neu geladen', 'geschlossen']);
});

test('jede neue Seite wird gleich beobachtet; der Bericht kommt mit der Überwachung nach, samt Browser-Name', async () => {
  const {Kontext} = nachgebauteKlassen();
  const seite = await new Kontext().newPage();
  const anfrage = bild('http://127.0.0.1/world/elefant.webp');
  seite.sende('request', anfrage);
  let fertig = 0;
  setTimeout(() => { seite.sende('requestfinished', anfrage); fertig = Date.now(); }, 150);
  beobachteAnfragen(seite, {ruhezeit: KURZ});
  await seite.reload();
  assert.ok(fertig && fertig <= Date.now(), 'auch ohne Überwachung wartet reload auf eine Anfrage, die vor der Überwachung startete');
  const proof = {errors: []};
  beobachteAnfragen(seite, {proof, tag: '[webkit] ', timeout: 300});
  seite.sende('request', bild('http://127.0.0.1/photos/haengt.jpg'));
  await seite.close();
  assert.match(proof.errors[0] ?? '', /^\[webkit\] Vor dem gewollten Seitenwechsel \(Schließen\)/);
});

// Sperrklinke gegen eigene Kopien der Wartehilfe (Fehlerliste „Eigene Kopie einer Testhilfe“). `ready` und `bedienbar` in
// tests/browser/harness.mjs warten auf den aktiven Pass-Knopf; `ready` wartet auf einer Spiel-Adresse dazu auf den ruhigen
// Spielraum. Eine Suite mit eigener Kopie (`const ready=page=>….waitFor()`) oder direktem Warten auf den Pass-Knopf bekam diese
// Korrektur nicht mit und klickte nach dem Neuladen im Spiel zu früh (Technik-Prüfung zum zweiten späten Fund in PR #144, D2).
// Die alten Stellen (keine auf einer Spiel-Adresse) stehen je Datei in tests/fixtures/warten-auf-pass-knopf.json, ihre Zahl darf
// nur sinken; neue Stellen nehmen `ready` oder `bedienbar`. Grenzen: Ein Locator in einer Variablen (`const pass=…; pass.waitFor()`)
// und `expect(…).toBeEnabled()` werden nicht erkannt, ebenso `waitForSelector(…)`, `….first().waitFor()` (auch `.nth()`, `.filter()`),
// eine über Zeilen umgebrochene Kette und `waitForFunction` mit `querySelector` (Code-Prüfung der Korrekturen, PR #144, K2; heute
// kommt keine davon vor, BACKLOG „Gemeinsamer Leser für die Sperrklinken“); eine umgestellte und eine neue Stelle in derselben
// Datei heben sich auf.
const PASS_LISTE = new URL('./fixtures/warten-auf-pass-knopf.json', import.meta.url);
export const WARTEN_AUF_PASS_KNOPF = /Entdeckerpass öffnen[^()\n]{0,30}(?:\(\[disabled\]\))?[^()\n]{0,20}\)\.waitFor\(/g;
const passWarten = text => (text.match(WARTEN_AUF_PASS_KNOPF) ?? []).length;

test('Wartehilfe: je Datei so viele alte Stellen mit eigenem Warten auf den Pass-Knopf wie in der Liste, neue nehmen ready', () => {
  const gezaehlt = {};
  for (const {datei, text} of browserDateien({ohne: ['harness.mjs']})) {
    const zahl = passWarten(text);
    if (zahl) gezaehlt[datei] = zahl;
  }
  const liste = JSON.parse(fs.readFileSync(PASS_LISTE, 'utf8'));
  const meldungen = [];
  for (const datei of new Set([...Object.keys(gezaehlt), ...Object.keys(liste)])) {
    const ist = gezaehlt[datei] ?? 0, soll = liste[datei] ?? 0;
    if (ist > soll) meldungen.push(`${datei}: ${ist} Stellen warten selbst auf den Pass-Knopf, erlaubt ${soll}. Neue Stellen nehmen ready oder bedienbar (tests/browser/harness.mjs).`);
    else if (ist < soll) meldungen.push(`${datei}: nur noch ${ist} Stellen, die Liste erlaubt ${soll}. Zahl in tests/fixtures/warten-auf-pass-knopf.json senken${ist ? '' : ' (Eintrag löschen)'}.`);
  }
  assert.deepEqual(meldungen, []);
  assert.deepEqual(Object.keys(liste), Object.keys(liste).sort(), 'die Liste ist nach Dateinamen sortiert');
  assert.ok(Object.values(liste).every(zahl => Number.isInteger(zahl) && zahl > 0), 'jede Zahl in der Liste ist eine ganze Zahl über 0');
});

test('Wartehilfe: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    `const ready=page=>page.locator('[aria-label="Entdeckerpass öffnen"]:not([disabled])').waitFor();`,
    `await page.locator('[aria-label="Entdeckerpass öffnen"]:not([disabled])').waitFor({timeout: 26000});`,
    `await p.getByRole('button',{name:'Entdeckerpass öffnen',exact:true}).waitFor();`,
    `await page.getByRole('button', {name: 'Entdeckerpass öffnen', exact: true}).waitFor();`,
    `await page.locator('[aria-label="Entdeckerpass öffnen"]').waitFor();`,
  ]) assert.equal(passWarten(text), 1, text);
  for (const text of [
    'await ready(page);',
    'await bedienbar(page);',
    `await page.getByRole('button',{name:'Entdeckerpass öffnen',exact:true}).click();`,
    `await page.locator('[aria-label="Entdeckerpass öffnen"]:not([disabled])').click();`,
  ]) assert.equal(passWarten(text), 0, text);
});

// Die Bedingung von `ready` (readyRuhig in tests/browser/harness.mjs) mit einer gemessenen Rollspur: Firefox bei 1440 px und sanftem
// Rollen zeigte mitten im Rollen zwei gleiche Bilder (Technik-Prüfung zum zweiten späten Fund in PR #144, D1). Die Bedingung läuft
// wie bei waitForFunction als Text in einem eigenen Kontext; so fällt auch ein Bezug auf etwas außerhalb der Seite auf.
const SPIEL = '#games/world/habitats';
function fertigBeiBild(bedingung, spur, {hash = SPIEL, marke = 1, seite} = {}) {
  seite ??= {};
  Object.assign(seite, {location: {hash}, steht: true});
  seite.document = {querySelectorAll: () => [{getClientRects: () => (seite.steht ? [{}] : [])}]};
  seite.window = seite;
  const kontext = vm.isContext(seite) ? seite : vm.createContext(seite);
  const abfrage = vm.runInContext('(' + bedingung.toString() + ')', kontext);
  for (const [i, bild] of spur.entries()) {
    if (bild === null) seite.steht = false;
    else { seite.steht = true; seite.scrollY = bild; }
    if (abfrage(marke)) return i;
  }
  return -1;
}
// Anfang und Endlage gemessen (Probe des technik-pruefer, Firefox, 08.12.2026: Doppelbild bei 283, Endlage 109), Mitte nachgebildet.
const FIREFOX_SPUR = [284, 283, 283, 276, 262, 238, 205, 170, 140, 121, 112, 109, 109, 109, 109, 109, 109, 109, 109, 109];
const ENDE = FIREFOX_SPUR.indexOf(109) + 5;

test('ready: endet erst nach sechs gleichen Bildern, nicht beim Doppelbild mitten im Rollen', () => {
  assert.equal(fertigBeiBild(readyRuhig, FIREFOX_SPUR), ENDE);
  assert.equal(FIREFOX_SPUR[ENDE], 109, 'fertig erst in der Endlage');
  // Die Spur trennt: Die alte Bedingung (zwei gleiche Abfragen) wäre beim Doppelbild fertig gewesen.
  const zweiAbfragen = function () {
    const steht = Array.from(document.querySelectorAll('.game-room')).some(raum => raum.getClientRects().length);
    const vorher = window.__wkReadyRollstelle;
    window.__wkReadyRollstelle = steht ? scrollY : undefined;
    return steht && vorher === scrollY;
  };
  assert.equal(fertigBeiBild(zweiAbfragen, FIREFOX_SPUR), 2);
});

test('ready: wartet auf den Spielraum, endet sofort außerhalb einer Spiel-Adresse und zählt je Aufruf neu', () => {
  assert.equal(fertigBeiBild(readyRuhig, [null, null, 0, 0, 0, 0, 0, 0]), 7, 'erst ab dem Bild, in dem der Spielraum steht');
  assert.equal(fertigBeiBild(readyRuhig, [0, 0, null, 0, 0, 0, 0, 0, 0]), 8, 'verschwindet der Spielraum, beginnt das Zählen neu');
  assert.equal(fertigBeiBild(readyRuhig, [500], {hash: '#games'}), 0);
  assert.equal(fertigBeiBild(readyRuhig, [500], {hash: '#world/topic/animal-honey-bee'}), 0);
  const seite = vm.createContext({});
  assert.equal(fertigBeiBild(readyRuhig, [109, 109, 109, 109, 109, 109], {seite, marke: 1}), 5);
  assert.equal(fertigBeiBild(readyRuhig, [109, 109, 109, 109, 109, 109], {seite, marke: 2}), 5, 'ein neuer Aufruf übernimmt den alten Zähler nicht');
});

// Nur eine echte Zeitüberschreitung heißt „nach 26 s“. Endet das Warten aus einem anderen Grund (Lauf angehalten, Seite oder Browser
// geschlossen), kommt der Fehler unverändert durch: Die alte Meldung schickte die Suche nach einem roten Lauf, den der Lauf selbst nach
// 3,8 s beendet hatte, auf die falsche Spur (PR #144).
function seiteMitFehler(fehler) {
  return {
    locator: () => ({waitFor: async () => {}}),
    waitForFunction: async () => { throw fehler; },
  };
}

test('ready: nennt nur eine Zeitüberschreitung „nach 26 s“ und reicht jeden anderen Fehler unverändert weiter', async () => {
  const zeit = Object.assign(new Error('page.waitForFunction: Timeout 26000ms exceeded.'), {name: 'TimeoutError'});
  await assert.rejects(ready(seiteMitFehler(zeit)), fehler => fehler.message.includes('nach 26 s') && fehler.cause === zeit);
  const zu = new Error('page.waitForFunction: Target page, context or browser has been closed');
  await assert.rejects(ready(seiteMitFehler(zu)), fehler => fehler === zu);
});

// Dasselbe für `passBereit` (Technik-Prüfung zum späten Fund „Pass neu beginnen“, B1): nur eine Zeitüberschreitung heißt „nach 15 s“.
test('passBereit: nennt nur eine Zeitüberschreitung „nach 15 s“ und reicht jeden anderen Fehler unverändert weiter', async () => {
  const zeit = Object.assign(new Error('page.waitForFunction: Timeout 15000ms exceeded.'), {name: 'TimeoutError'});
  await assert.rejects(passBereit(seiteMitFehler(zeit)), fehler => fehler.message.includes('nach 15 s') && fehler.cause === zeit);
  const zu = new Error('page.waitForFunction: Target page, context or browser has been closed');
  await assert.rejects(passBereit(seiteMitFehler(zu)), fehler => fehler === zu);
});

// Bleibt die Bestätigung von „Pass neu beginnen“ aus, nennt die Meldung Lage des Knopfs, Platzhalter und Fokus. Die Funktion für
// `page.evaluate` läuft in der Seite, nicht in Node: Hier läuft sie als Text in einem leeren vm-Kontext mit Ersatz-document. Vorher
// las sie eine Konstante aus harness.mjs, warf in der Seite einen ReferenceError, und die Meldung sagte nur „nicht lesbar“
// (Schluss-Nachprüfung PR #160, N1).
test('passNeuBeginnen: Meldung ohne Bestätigung nennt die Lage des Knopfs aus der Seite', async () => {
  const knopf = {textContent: 'Pass neu beginnen', outerHTML: '<button>Pass neu beginnen</button>', getBoundingClientRect: () => ({top: 3922, left: 24})};
  const body = {outerHTML: '<body>'};
  const seitenwelt = () => ({
    document: {body, activeElement: knopf, querySelectorAll: s => s.includes('button') ? [knopf] : s.includes('[data-tone="loading"]') ? [{}, {}] : [], querySelector: () => null},
    requestAnimationFrame: f => setTimeout(f, 1), setTimeout, clearTimeout, Math, JSON, Promise,
  });
  const seite = {
    on() {}, waitForTimeout: ms => new Promise(r => setTimeout(r, ms)),
    locator: () => ({waitFor: async () => {}}),
    waitForFunction: async () => {},
    evaluate: async (fn, arg) => vm.runInNewContext(`(${fn})(arg)`, {...seitenwelt(), arg}),
    getByRole: rolle => rolle === 'alertdialog'
      ? {waitFor: async () => { throw Object.assign(new Error('locator.waitFor: Timeout 10000ms exceeded.'), {name: 'TimeoutError'}); }}
      : {page: () => seite, click: async () => {}},
  };
  await assert.rejects(passNeuBeginnen(seite), fehler => {
    assert.match(fehler.message, /Bestätigung kam nicht/);
    assert.ok(!fehler.message.includes('nicht lesbar'), `Seitenfunktion lief nicht: ${fehler.message}`);
    assert.match(fehler.message, /"knopf":\{"oben":3922,"links":24\},"platzhalter":2,"fokus":"<button>Pass neu beginnen<\/button>"/);
    return fehler.cause?.name === 'TimeoutError';
  });
});
