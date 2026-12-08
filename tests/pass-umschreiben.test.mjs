// Prüft die Testhilfe `passUmschreiben` (tests/browser/harness.mjs) gegen den echten Passspeicher (app/local-progress-store.ts),
// ohne Browser: Die Fake-Datenbank speichert erst beim Abschluss einer schreibenden Transaktion, kann diesen Abschluss anhalten,
// und eine lesende Transaktion wartet, bis die schreibende davor fertig ist (wie im Browser, geprobt in Chromium, Firefox und
// WebKit). Die Fälle stammen aus der Technik-Prüfung zum späten Fund in PR #144
// (docs/entwurf/2026-12-08-spieltitel-technik-spaeter-fund.md):
// A: Der Test schreibt, während die Seite in die Datenbank schreibt.
// B: Ein Effekt der Seite schreibt nach dem Laden noch seinen alten Stand (wie `useSavedGame` in app/saved-games.tsx), sofort
//    oder erst ein Bild später (schützt den zweiten ruhigen Durchgang).
// C: Die Datenbank liegt eine oder zwei Fassungen vor dem Journal (Neuladen mitten im Speichern).
// D und E: Die Seite öffnet ihre Verbindung neu (nach einem Fehler) und schreibt erst, nachdem die Hilfe gelesen hat; das Lesen
//    wartet dann nicht. D wie C (schützt den Vergleich der Fassungen), E mit gleicher Fassung (schützt die Fassung + 1).
// Die Vorprobe zeigt, dass jeder Fall die Änderung verliert, wenn ein Test sofort schreibt; sonst prüfte der Test nichts.
// Fehlt der Hilfe das Warten, das Bild, der zweite ruhige Durchgang, der Vergleich der Fassungen oder die Fassung + 1, wird ein
// Fall rot (geprobt). Die neuere Zeit (`updatedAt`) setzt sie wie ein echter Schreibvorgang; ohne sie bliebe der Test grün.
import assert from 'node:assert/strict';
import test from 'node:test';
import {createProgressStore} from '../app/local-progress-store.ts';
import {SAVE_KEY, createSave} from '../app/progress-storage.ts';
import {passUmschreiben} from './browser/harness.mjs';

const daten = new Map();
let gespeichert, halten = null, letzteSchreibung = Promise.resolve(), lesenWartet = true;
const anfrage = beantworten => { const offen = {}; beantworten(offen); return offen; };
const datenbank = {
  objectStoreNames: {contains: () => true},
  transaction(_name, modus) {
    const tx = {abort() {}};
    if (modus === 'readonly') {
      const davor = lesenWartet ? letzteSchreibung : Promise.resolve();
      tx.objectStore = () => ({get: () => anfrage(offen => davor.then(() => queueMicrotask(() => {
        offen.result = gespeichert && structuredClone(gespeichert); offen.onsuccess?.(); tx.oncomplete?.();
      })))});
      return tx;
    }
    let fertig, neu;
    letzteSchreibung = new Promise(weiter => { fertig = weiter; });
    tx.objectStore = () => ({
      get: () => anfrage(offen => queueMicrotask(() => {
        offen.result = gespeichert && structuredClone(gespeichert); offen.onsuccess?.();
        const abschliessen = () => queueMicrotask(() => { if (neu) gespeichert = neu; tx.oncomplete?.(); fertig(); });
        if (halten) halten.push(abschliessen); else abschliessen();
      })),
      put: wert => { neu = structuredClone(wert); },
    });
    return tx;
  },
  close() {},
};
const fakes = {
  localStorage: {getItem: k => daten.get(k) ?? null, setItem: (k, v) => { daten.set(k, v); }, removeItem: k => { daten.delete(k); }},
  window: {addEventListener() {}},
  document: {addEventListener() {}, hidden: false},
  BroadcastChannel: undefined,
  indexedDB: {open: () => anfrage(offen => { offen.result = datenbank; queueMicrotask(() => offen.onsuccess?.()); })},
  requestAnimationFrame: rueckruf => setTimeout(() => rueckruf(Date.now()), 0),
};
const original = new Map(Object.keys(fakes).map(k => [k, Object.getOwnPropertyDescriptor(globalThis, k)]));
test.before(() => { for (const [k, wert] of Object.entries(fakes)) Object.defineProperty(globalThis, k, {configurable: true, writable: true, value: wert}); });
test.after(() => { for (const [k, alt] of original) if (alt) Object.defineProperty(globalThis, k, alt); else delete globalThis[k]; });

// Im Browser schickt `page.evaluate` die Funktion in die Seite; hier läuft sie direkt.
const browserSeite = {evaluate: (fn, arg) => fn(arg)};
const takt = () => new Promise(weiter => setTimeout(weiter, 0));
const marke = save => { save.progress.favorites = ['topic:test-marke']; };
const hatMarke = save => save.progress.favorites.includes('topic:test-marke');
// Schreibt sofort: wie Tests vor PR #144 (alte Fassung) und wie die erste Fassung der Hilfe (Fassung + 1).
const sofort = plusEins => {
  const save = JSON.parse(daten.get(SAVE_KEY));
  marke(save);
  if (plusEins) { save.revision = (save.revision ?? 0) + 1; save.updatedAt = new Date(Math.max(Date.now(), Date.parse(save.updatedAt) + 1)).toISOString(); }
  daten.set(SAVE_KEY, JSON.stringify(save));
};

async function fall({imSpeicherfenster = false, effekt = '', datenbankVorJournal = 0, wartet = true}, schreiben) {
  daten.clear(); halten = null; letzteSchreibung = Promise.resolve(); lesenWartet = wartet;
  const anfang = {...createSave(), epoch: 'e1', epochAt: 1, revision: 5};
  daten.set(SAVE_KEY, JSON.stringify(anfang));
  gespeichert = {...anfang, revision: 5 + datenbankVorJournal};
  const seite = createProgressStore();
  await seite.start();
  let speichern;
  if (imSpeicherfenster) { halten = []; speichern = seite.flush(); await takt(); } else await seite.flush();
  // Der Effekt ist schon geplant, wenn der Test schreibt, und setzt die Favoriten auf seinen alten Stand.
  const effektSchreibt = () => seite.update(p => ({...p, favorites: []}));
  // Der Fall wartet unten, bis der Effekt gelaufen ist, statt auf eine feste Pause: Stockt der Rechner, käme der Effekt sonst erst
  // nach dem letzten Speichern, und eine Vorprobe bliebe grün (Nachprüfung PR #144, V1: 3 von 78 Läufen rot unter Last).
  let effektFertig = Promise.resolve();
  const dann = fertig => () => { effektSchreibt(); fertig(); };
  if (effekt === 'sofort') effektFertig = new Promise(fertig => setTimeout(dann(fertig), 0));
  if (effekt === 'ein Bild später') effektFertig = new Promise(fertig => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(dann(fertig), 0))));
  const geschrieben = schreiben();
  // Die Seite bleibt 30 ms im Speicherfenster: genug für mehrere Durchgänge der Hilfe.
  if (imSpeicherfenster) { await new Promise(weiter => setTimeout(weiter, 30)); const offen = halten; halten = null; offen.forEach(weiter => weiter()); await speichern; }
  const ergebnis = await geschrieben;
  await effektFertig;
  // Bis zum Neuladen läuft die alte Seite noch kurz weiter (geplante Effekte), beim Verlassen speichert sie noch einmal.
  await new Promise(weiter => setTimeout(weiter, 10));
  await seite.flush();
  const neu = createProgressStore();
  await neu.start();
  await neu.flush();
  return {ergebnis, seite: hatMarke(neu.getSnapshot().save), journal: hatMarke(JSON.parse(daten.get(SAVE_KEY))), datenbank: hatMarke(gespeichert)};
}

// Name, Lage und wie die Vorprobe schreibt (mit Fassung + 1 oder mit alter Fassung).
const FAELLE = [
  ['A', {imSpeicherfenster: true}, false],
  ['B', {effekt: 'sofort'}, true],
  ['B, ein Bild später', {effekt: 'ein Bild später'}, true],
  ['C', {imSpeicherfenster: true, datenbankVorJournal: 1}, true],
  ['C, zwei Fassungen', {imSpeicherfenster: true, datenbankVorJournal: 2}, true],
  ['D', {imSpeicherfenster: true, datenbankVorJournal: 1, wartet: false}, true],
  ['E', {imSpeicherfenster: true, wartet: false}, false],
];

test('passUmschreiben: Vorprobe, wer sofort schreibt, verliert die Änderung in jedem Fall', async () => {
  for (const [name, lage, plusEins] of FAELLE) assert.equal((await fall(lage, () => sofort(plusEins))).seite, false, name);
});

test('passUmschreiben: die Änderung steht nach dem Neuladen in Seite, Journal und Datenbank', async () => {
  for (const [name, lage] of FAELLE) {
    const stand = await fall(lage, () => passUmschreiben(browserSeite, (save, zahl) => { save.progress.favorites = ['topic:test-marke']; return zahl + 1; }, 41));
    assert.deepEqual(stand, {ergebnis: 42, seite: true, journal: true, datenbank: true}, name);
  }
});
