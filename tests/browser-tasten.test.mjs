// Sperrklinke für Tastendrücke in Browser-Tests (Verlauf der Ideen-Sammlung, „Tastendruck nur auf ein ruhiges Ziel“, Fehlerliste „Eingabe,
// während die Seite noch rollt oder den Fokus setzt“). `focus()` und gleich danach `press(` trifft ein anderes Ziel, wenn die Seite
// den Fokus im nächsten Bild verschiebt (später Fund PR #135). Neue Stellen nehmen `tasteAuf` (tests/browser/harness.mjs).
// Die alten Stellen stehen je Datei in tests/fixtures/fokus-und-taste.json, und ihre Zahl darf nur sinken: Wer eine Stelle
// umstellt, senkt dort die Zahl; eine Datei ohne Stellen fällt aus der Liste. Gezählt wird je Datei, nicht als Summe,
// damit eine umgestellte Stelle eine neue in einer anderen Datei nicht verdeckt.
// Zwischen `focus()` und `press(` darf Leerraum, `;`, `}` (Ende eines Blocks) oder ein Kommentar stehen.
// Grenzen (Code-Prüfung B1, S2 und S3):
// - Die Liste hält je Datei nur eine Zahl fest, keine Stelle. Eine umgestellte und eine neue Stelle in derselben Datei
//   heben sich auf, und eine erhöhte Zahl in der Liste bleibt grün. Darum gilt für Prüfer: Ein Diff dieser Liste darf nur sinken.
// - Nicht erkannt: `press(` an einem Locator mit Argumenten (`page.locator('x').press(`), `el.evaluate(e=>e.focus())` mit
//   anschließendem `press(`, `focus()` mit anschließendem `keyboard.type(`, und `locator.press(…)` ohne eigenes `focus()`
//   (Playwright fokussiert dann selbst und drückt im nächsten Schritt; kommt vor allem an Eingabefeldern und Schiebereglern vor).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import {tastenPauseMs} from './browser/harness.mjs';
import {browserDateien} from './browser-dateien.mjs';

const LISTE = new URL('./fixtures/fokus-und-taste.json', import.meta.url);
export const FOKUS_UND_TASTE = /\.focus\((?:\{[^()]*\})?\)(?:\s|;|\}|\/\/[^\n]*|\/\*[\s\S]*?\*\/)*(?:await\s+)?(?:[\w$]+(?:\(\))?\.)+press\(/g;

const stellen = text => (text.match(FOKUS_UND_TASTE) ?? []).length;

function zaehle() {
  const zahlen = {};
  for (const {datei, text} of browserDateien()) {
    const zahl = stellen(text);
    if (zahl) zahlen[datei] = zahl;
  }
  return zahlen;
}

test('Sperrklinken: lesen tests/browser/ und die Werkzeuge, die den Browser fahren (Code-Prüfung W, K10)', () => {
  const dateien = browserDateien().map(({datei}) => datei);
  for (const datei of ['harness.mjs', 'rundgang.mjs', 'scripts/stilvergleich.mjs', 'scripts/rundgang/rundgang.mjs', 'scripts/rundgang/messen.mjs']) {
    assert.ok(dateien.includes(datei), `${datei} fehlt in browserDateien() (tests/browser-dateien.mjs)`);
  }
  assert.ok(!browserDateien({ohne: ['harness.mjs']}).some(({datei}) => datei === 'harness.mjs'), 'ohne nimmt Dateien heraus');
});

test('Tastendruck: je Datei so viele alte Stellen mit focus() und press( wie in der Liste, neue nehmen tasteAuf', () => {
  const gezaehlt = zaehle();
  const liste = JSON.parse(fs.readFileSync(LISTE, 'utf8'));
  const meldungen = [];
  for (const datei of new Set([...Object.keys(gezaehlt), ...Object.keys(liste)])) {
    const ist = gezaehlt[datei] ?? 0, soll = liste[datei] ?? 0;
    if (ist > soll) meldungen.push(`${datei}: ${ist} Stellen mit focus() und gleich danach press(, erlaubt ${soll}. Neue Stellen nehmen tasteAuf (tests/browser/harness.mjs).`);
    else if (ist < soll) meldungen.push(`${datei}: nur noch ${ist} Stellen, die Liste erlaubt ${soll}. Zahl in tests/fixtures/fokus-und-taste.json senken${ist ? '' : ' (Eintrag löschen)'}.`);
  }
  assert.deepEqual(meldungen, []);
  assert.deepEqual(Object.keys(liste), Object.keys(liste).sort(), 'die Liste ist nach Dateinamen sortiert');
  assert.ok(Object.values(liste).every(zahl => Number.isInteger(zahl) && zahl > 0), 'jede Zahl in der Liste ist eine ganze Zahl über 0');
});

test('Tastendruck: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    "await knopf.focus(); await page.keyboard.press('Enter');",
    "await control.focus();await page.keyboard.press('Enter');",
    "await knopf.focus()\n    await page.keyboard.press('Space');",
    "await el.focus({preventScroll: true}); await el.press('Enter');",
    "await page.getByRole('button').focus();\n  await page.keyboard.press('ArrowDown');",
    "if (tippen) {await knopf.focus();}await page.keyboard.press('Enter');",
    "await knopf.focus(); // gleich bestätigen\n  await page.keyboard.press('Enter');",
    "await knopf.focus(); /* bestätigen */ await page.keyboard.press('Enter');",
  ]) assert.equal(stellen(text), 1, text);
  for (const text of [
    'await tasteAuf(knopf);',
    "await knopf.focus(); await fokusNachAntwort(page); await page.keyboard.press('Enter');",
    "await knopf.click(); await page.keyboard.press('Tab');",
  ]) assert.equal(stellen(text), 0, text);
});

test('Tastenpause: nur ganze Zahlen ab 0, sonst eine klare Meldung', () => {
  assert.equal(tastenPauseMs(undefined), 0);
  assert.equal(tastenPauseMs('0'), 0);
  assert.equal(tastenPauseMs('300'), 300);
  for (const falsch of ['', ' ', '150ms', '-1', '1.5', 'abc', ' 300']) {
    assert.throws(() => tastenPauseMs(falsch), /QA_TASTEN_PAUSE_MS muss eine ganze Zahl ab 0 sein/, JSON.stringify(falsch));
  }
});

// Sperrklinke für Klicks in Spielrunden (Fehlerliste „Eingabe, während die Seite noch rollt oder den Fokus setzt“). Nach einer Antwort und nach
// „Nächste Aufgabe“ rollt die Seite im nächsten Bild (app/kern/spiel-fokus.ts). Kommt das Rollen zwischen Drücken und Loslassen,
// verpufft der Klick still. Darum gehen Klicks und Tippen auf Antworten (`.quiz-answer`) und auf die Weiter-Knöpfe einer Runde
// über `klickNachBild` (tests/browser/harness.mjs), überall, auch wo die Seite heute nicht rollt: eine Regel ohne Ausnahmeliste.
// Erkannt wird `await <Ausdruck>.click(` oder `.tap(`, wenn der Ausdruck `.quiz-answer`, einen Weiter-Knopf oder einen Namen
// enthält, der mit `const x = ….locator('….quiz-answer…')` angelegt wurde. Grenzen: Klicks ohne eigenes `await` (etwa in
// `Promise.all([…])`), Antworten, die über ihren Text gesucht werden (`getByRole('button', {name: …})`), und Weiter-Knöpfe,
// deren Name in einer Variablen steckt (außer `weiter`), sieht die Regel nicht.
const WEITER = /Nächste Aufgabe|Spielstempel sammeln|Runde abschließen|Noch eine Runde|name: *weiter\b/;

function ausdruckVor(text, ende) {
  let tiefe = 0;
  for (let i = ende - 1; i >= 0; i--) {
    const zeichen = text[i];
    if (')]}'.includes(zeichen)) tiefe++;
    else if ('([{'.includes(zeichen)) { if (!tiefe) return null; tiefe--; }
    else if (!tiefe && text.startsWith('await ', i)) return text.slice(i + 6, ende);
    else if (!tiefe && (zeichen === ';' || zeichen === ',')) return null;
  }
  return null;
}

export function klickStellen(text) {
  const namen = [...text.matchAll(/(?:const|let)\s+([\w$]+)\s*=\s*[\w$.]+\.locator\((['"])[^'"]*\.quiz-answer[^'"]*\2\)\s*[;,]/g)].map(m => m[1]);
  const gefunden = [];
  for (const treffer of text.matchAll(/\.(?:click|tap)\(/g)) {
    const ausdruck = ausdruckVor(text, treffer.index);
    if (ausdruck !== null && (ausdruck.includes('.quiz-answer') || WEITER.test(ausdruck) || namen.some(name => ausdruck.startsWith(name + '.')))) gefunden.push(ausdruck);
  }
  return gefunden;
}

test('Klick in Spielrunden: Antworten und Weiter-Knöpfe nur über klickNachBild', () => {
  const meldungen = [];
  for (const {datei, text} of browserDateien()) {
    for (const ausdruck of klickStellen(text)) meldungen.push(`${datei}: ${ausdruck.slice(0, 120)} klickt direkt, bitte klickNachBild (tests/browser/harness.mjs)`);
  }
  assert.deepEqual(meldungen, []);
});

test('Klick in Spielrunden: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    "await room.locator('.quiz-answer').filter({has:p.getByText(a,{exact:true})}).click();",
    "await room.getByRole('button',{name:i===5?'Spielstempel sammeln':'Nächste Aufgabe',exact:true}).click();",
    "const answers=room.locator('.quiz-answer');\n  await answers.filter({has:page.getByText(b)}).click();",
    "await raum.locator('.knowledge-challenge .quiz-answer').first().tap();",
    "await brett.getByRole('button', {name: weiter, exact: true}).click({timeout: 500});",
    "if(index){await room.getByRole('button',{name:'Noch eine Runde',exact:true}).click();}",
  ]) assert.equal(klickStellen(text).length, 1, text);
  for (const text of [
    "await klickNachBild(room.locator('.quiz-answer').first());",
    "await klickNachBild(raum.locator('.quiz-answer').first(), {tippen: true});",
    "assert.equal(await room.getByRole('button',{name:'Nächste Aufgabe',exact:true}).count(),0);",
    "await hint.locator('summary').click();",
    "const answers=room.locator('.quiz-answer');\n  await hint.click();",
  ]) assert.equal(klickStellen(text).length, 0, text);
});

// Sperrklinke für Klicks in den Fuß der Seite (Fehlerliste „Eingabe, während die Seite noch rollt oder den Fokus setzt“). Gleich
// nach dem Laden kommen die unteren Teile einer Seite oft noch nach und schieben den Fuß nach unten. Kommt das zwischen Drücken
// und Loslassen, verpufft der Klick, und Playwright meldet trotzdem Erfolg (CI-Lauf 45397127026, Firefox, 24.11.2026; später Fund
// in `offline-cold`, CI-Lauf 48050055674, Firefox, PR #144). Darum gehen Klicks auf Ziele im Fuß über `klickNachRuhe`
// (tests/browser/harness.mjs). Erkannt wird `await <Ausdruck>.click(` oder `.tap(`, wenn der Ausdruck den Fuß (`contentinfo`,
// `'footer'`, `.kern-fuss`, `.offline-learning`, „Offline lernen“) oder einen seiner Knöpfe nennt („Für offline vorbereiten“,
// „Neue Version laden“, „Auf dem Gerät installieren“, genau „Für Eltern“ oder „Was ist neu?“; Liste aus `app/kern/fusszeile.tsx`
// und `app/learning-offline.tsx`, Technik-Prüfung zum dritten späten Fund, B1) oder mit einem Namen beginnt, der mit
// `const x = …` aus so einem Ausdruck angelegt wurde. Nicht `footer` ohne Anführungszeichen: das träfe Variablen und `.pass-footer`. Grenzen wie bei den Spielrunden: Klicks ohne eigenes `await` und Ziele,
// deren Name in einer Variablen steckt, sieht die Regel nicht; ebenso Ziele aus Listen und Schleifen, Hilfsfunktionen wie `tippe(ziel)`,
// `page.click('…')` und Namen als Regex (BACKLOG „Klick-Sperrklinke für weitere Schreibweisen“).
// Ausnahme mit Grund: `offline-resilience.mjs` hält im nativen Lauf der Suite `journeys` eine Anfrage der Seite absichtlich fest, darauf
// würde `klickNachRuhe` 20 s warten und scheitern (BACKLOG „Klick in den Fuß bei festgehaltener Anfrage“). Die Zahl zählt nur
// die Stellen, sie darf im Diff nur sinken: Wer dort eine Stelle umstellt und eine neue direkte dazuschreibt, bliebe sonst grün.
const FUSS = /contentinfo|\.offline-learning|\.kern-fuss|(['"])footer\1|Für offline vorbereiten|(['"])(?:Für Eltern|Was ist neu\?)\2|Neue Version laden|Auf dem Gerät installieren|Offline lernen/;
export const FUSS_AUSNAHMEN = {'offline-resilience.mjs': 3};

export function fussKlickStellen(text) {
  const namen = [...text.matchAll(/(?:const|let)\s+([\w$]+)\s*=\s*([^;\n]*)/g)].filter(m => FUSS.test(m[2])).map(m => m[1]);
  const gefunden = [];
  for (const treffer of text.matchAll(/\.(?:click|tap)\(/g)) {
    const ausdruck = ausdruckVor(text, treffer.index);
    if (ausdruck !== null && (FUSS.test(ausdruck) || namen.some(name => ausdruck === name || ausdruck.startsWith(name + '.')))) gefunden.push(ausdruck);
  }
  return gefunden;
}

test('Klick in den Fuß: nur über klickNachRuhe (Ausnahme mit Grund: offline-resilience.mjs)', () => {
  const meldungen = [];
  for (const {datei, text} of browserDateien()) {
    const stellen = fussKlickStellen(text), erlaubt = FUSS_AUSNAHMEN[datei] ?? 0;
    if (stellen.length > erlaubt) for (const ausdruck of stellen) meldungen.push(`${datei}: ${ausdruck.slice(0, 120)} klickt direkt in den Fuß, bitte klickNachRuhe (tests/browser/harness.mjs)`);
    else if (stellen.length < erlaubt) meldungen.push(`${datei}: nur noch ${stellen.length} direkte Klicks in den Fuß, die Ausnahme erlaubt ${erlaubt}. Zahl in FUSS_AUSNAHMEN senken${stellen.length ? '' : ' (Eintrag löschen)'}.`);
  }
  assert.deepEqual(meldungen, []);
});

test('Klick in den Fuß: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    "await page.getByRole('button', {name: 'Für offline vorbereiten', exact: true}).click();",
    "await p.getByRole('contentinfo').getByRole('link',{name:'Was ist neu?',exact:true}).click();",
    "const footer=page.getByRole('contentinfo').getByRole('button',{name:'Für Eltern',exact:true});\n await footer.click();",
    "await page.getByRole('button',{name:'Für Eltern',exact:true}).tap();",
    "await page.locator('.offline-learning button').click();",
    "await page.locator('footer').getByRole('button').first().click();",
    "await page.locator('.kern-fuss a').click();",
    "await page.getByRole('link',{name:'Was ist neu?',exact:true}).click();",
    "await page.getByRole('button',{name:'Neue Version laden'}).click();",
    "const box=page.getByRole('complementary',{name:'Offline lernen'});\n await box.getByRole('button').click();",
  ]) assert.equal(fussKlickStellen(text).length, 1, text);
  for (const text of [
    "await klickNachRuhe(page.getByRole('button', {name: 'Für offline vorbereiten', exact: true}));",
    "const footer=page.getByRole('contentinfo').getByRole('button',{name:'Für Eltern',exact:true});\n await klickNachRuhe(footer);",
    "await help.getByRole('button',{name:'Für Eltern & Lehrkräfte',exact:true}).click();",
    "await footer.focus();await page.keyboard.press('Enter');",
    "await page.getByRole('button',{name:'Merken',exact:true}).click();",
    "const footer=page.locator('.pass-footer button');\n await footer.click();",
    "await page.getByRole('heading',{name:'Was ist neu? Alles auf einen Blick'}).click();",
  ]) assert.equal(fussKlickStellen(text).length, 0, text);
});

// Sperrklinke für Klicks auf die Bereichsleiste (Rennen-Paket, Technik-Prüfung zum dritten späten Fund, B3). Rutscht der Link
// zwischen Drücken und Loslassen weg, verpufft der Klick still, und die nächste Zeile läuft stumm in eine Zeitgrenze. Darum gehen
// Klicks und Tippen auf einen Bereich über `bereichOeffnen` (tests/browser/harness.mjs), das die neue Adresse verlangt; überall,
// ohne Ausnahmeliste. Erkannt wird `bereich(…).click(` oder `.tap(`, `klickNachRuhe(`, `klickNachBild(` oder `tasteAuf(` um
// `bereich(…)` und dasselbe über einen Namen, der mit `const x = bereich(…)` angelegt wurde.
// Grenzen: eigene Locator auf die Leiste (`getByRole('navigation', {name: 'Bereiche'})`, so in `discovery-central`, das die Adresse
// selbst prüft, und `kern-huelle`) und Hilfsfunktionen wie `activate(page, bereich(…), touch)` (learning-tasks; tippt nur auf dem
// Handy, sonst Eingabetaste) sieht die Regel nicht.
export function leistenKlickStellen(text) {
  const gefunden = [...text.matchAll(/\bbereich\([^()]*\)\s*\.(?:click|tap)\(|\b(?:klickNachRuhe|klickNachBild|tasteAuf)\(\s*bereich\(/g)].map(m => m[0]);
  for (const anlage of text.matchAll(/(?:const|let)\s+([\w$]+)\s*=\s*bereich\(/g)) {
    // Der Name gilt von seiner Anlage bis zur nächsten Anlage desselben Namens (in einer anderen Suite-Funktion heißt oft etwas anderes so).
    const name = anlage[1].replaceAll('$', '\\$'), ab = anlage.index + anlage[0].length;
    const naechste = text.slice(ab).search(new RegExp(`(?:const|let)\\s+${name}\\s*=|[,{]\\s*${name}\\s*=`));
    const bereichDesNamens = text.slice(ab, naechste < 0 ? undefined : ab + naechste);
    for (const m of bereichDesNamens.matchAll(new RegExp(`(?<![\\w$.])${name}\\s*\\.(?:click|tap)\\(|\\b(?:klickNachRuhe|klickNachBild|tasteAuf)\\(\\s*${name}(?![\\w$])`, 'g'))) gefunden.push(m[0]);
  }
  return gefunden;
}

test('Klick auf die Bereichsleiste: nur über bereichOeffnen', () => {
  const meldungen = [];
  for (const {datei, text} of browserDateien({ohne: ['harness.mjs']})) {
    for (const stelle of leistenKlickStellen(text)) meldungen.push(`${datei}: ${stelle} klickt direkt auf die Leiste, bitte bereichOeffnen (tests/browser/harness.mjs)`);
  }
  assert.deepEqual(meldungen, []);
});

test('Klick auf die Bereichsleiste: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    "await bereich(page, 'games').click();",
    "await bereich(p,'explore').tap();",
    "const select=p=>bereich(p,'games').click();",
    "await bereich(p, id).click({timeout: 500});",
    "const spielen=bereich(page,'games');\n  await spielen.click();",
    "const $leiste = bereich(page, 'world'); await $leiste.tap();",
    "await klickNachRuhe(bereich(p,'games'));",
    "await klickNachBild(bereich(page, 'world'));",
    "await tasteAuf(bereich(page,'explore'));",
    "const spielen=bereich(page,'games');\n  await klickNachRuhe(spielen);",
  ]) assert.equal(leistenKlickStellen(text).length, 1, text);
  for (const text of [
    "await bereichOeffnen(page, 'games');",
    "await bereichOeffnen(p, 'explore', {tippen: true});",
    "const start=bereich(page,'explore');await start.focus();await page.keyboard.press('Enter');",
    "assert.equal(await bereich(page, 'games').getAttribute('aria-current'), 'page');",
    "const spielen=bereich(page,'games');\n  await nichtspielen.click();",
    "const start=bereich(page,'explore');await start.focus();\n}\nfunction b(){const start=page.getByRole('button');await start.click();}",
    "if(touch)await start.tap();\nconst start=bereich(page,'explore');await start.focus();",
    "await unterbereich(page, 'x').click();",
  ]) assert.equal(leistenKlickStellen(text).length, 0, text);
});

// Sperrklinke für das Schließen des Passes per Knopf (Rennen-Paket, BACKLOG „Pass per Knopf schließen nur noch mit `passSchliessen`“).
// Wer „Entdeckerpass schließen“ selbst klickt, wartet oft weder auf das Verschwinden noch auf den Fokus, und ein Klick, der
// verpufft, lässt den Pass offen: Die nächsten Schritte laufen dann hinter ihm ins Leere. Darum geht das Schließen über
// `passSchliessen` (tests/browser/harness.mjs). Erkannt wird ein Satz (bis zum nächsten `;`), der den Knopf nennt (auch in
// Backticks) und `.click(`, `.tap(`, `activate(`, `tasteAuf(`, `klickNachRuhe(` oder `klickNachBild(` enthält, und ein Name, der aus so einem Ausdruck angelegt und später so bedient wird.
// Erlaubt bleibt der Knopf ohne Bedienung (pass-atlas fokussiert ihn nur, um den Fokusring zu messen). Grenzen: eigene Hilfen,
// die den Namen als Text bekommen (`closeAndFocus(…, 'Entdeckerpass schließen')` in audit-ui, prüft den Fokus selbst), und
// Namen als Regex sieht die Regel nicht.
const PASS_ZU = /(['"`])Entdeckerpass schließen\1/g;
const BEDIENT = /\.(?:click|tap)\(|\b(?:activate|tasteAuf|klickNachRuhe|klickNachBild)\(/;

export function passKnopfStellen(text, knopf = PASS_ZU) {
  const gefunden = [];
  for (const treffer of text.matchAll(knopf)) {
    const anfang = Math.max(text.lastIndexOf(';', treffer.index), text.lastIndexOf('\n', treffer.index)) + 1;
    const ende = text.indexOf(';', treffer.index);
    const satz = text.slice(anfang, ende < 0 ? undefined : ende + 1);
    if (BEDIENT.test(satz)) { gefunden.push(satz.trim()); continue; }
    const name = text.slice(anfang, treffer.index).match(/([\w$]+)\s*=(?!=)[^;=]*$/)?.[1];
    if (!name) continue;
    const muster = name.replaceAll('$', '\\$'), ab = ende < 0 ? text.length : ende;
    const naechste = text.slice(ab).search(new RegExp(`(?:const|let)\\s+${muster}\\s*=|[,{]\\s*${muster}\\s*=`));
    const bereichDesNamens = text.slice(ab, naechste < 0 ? undefined : ab + naechste);
    const bedient = new RegExp(`(?<![\\w$.])${muster}\\s*\\.(?:click|tap)\\(|\\b(?:activate|tasteAuf|klickNachRuhe|klickNachBild)\\(\\s*${muster}\\b`, 'g');
    for (const m of bereichDesNamens.matchAll(bedient)) gefunden.push(`${name}: ${m[0]}`);
  }
  return gefunden;
}

test('Pass schließen per Knopf: nur über passSchliessen', () => {
  const meldungen = [];
  for (const {datei, text} of browserDateien({ohne: ['harness.mjs']})) {
    for (const stelle of passKnopfStellen(text)) meldungen.push(`${datei}: ${stelle.slice(0, 120)} schließt den Pass selbst, bitte passSchliessen (tests/browser/harness.mjs)`);
  }
  assert.deepEqual(meldungen, []);
});

test('Pass schließen per Knopf: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    "await page.getByRole('button',{name:'Entdeckerpass schließen',exact:true}).click();",
    "await page.getByRole('button', {name: 'Entdeckerpass schließen', exact: true}).tap();",
    "const close=async()=>{await page.getByRole('button',{name:'Entdeckerpass schließen',exact:true}).click();await x.waitFor();};",
    "await activate(pass.getByRole('button',{name:'Entdeckerpass schließen',exact:true}));",
    "await tasteAuf(page.getByRole('button',{name:\"Entdeckerpass schließen\"}));",
    "const zu=pass.getByRole('button',{name:'Entdeckerpass schließen',exact:true});\n  await zu.click();",
    "const a=1,zu=pass.getByRole('button',{name:'Entdeckerpass schließen'});await activate(zu);",
    "await klickNachRuhe(page.getByRole('button',{name:'Entdeckerpass schließen',exact:true}));",
    "await page.getByRole('button',{name:`Entdeckerpass schließen`}).click();",
    "const zu=pass.getByRole('button',{name:'Entdeckerpass schließen'});\n  await klickNachBild(zu);",
  ]) assert.equal(passKnopfStellen(text).length, 1, text);
  for (const text of [
    'await passSchliessen(page);',
    "await passSchliessen(page,{art:'taste',oeffner:opener});",
    "const close=pass.getByRole('button',{name:'Entdeckerpass schließen',exact:true});await close.focus();await keyboardRing(close,'header close');",
    "await closeAndFocus(page,passport,passOpener,'Entdeckerpass schließen');",
    "await page.getByRole('button',{name:'Entdeckerpass öffnen',exact:true}).click();",
    "const zu=pass.getByRole('button',{name:'Entdeckerpass schließen'});await zu.focus();\nfunction b(){const zu=page.getByRole('button');await zu.click();}",
  ]) assert.equal(passKnopfStellen(text).length, 0, text);
});

// Sperrklinke für „Pass neu beginnen“ (später Fund PR #160, Engine-Schnellprüfung Firefox, Lauf 49617591425): Über dem Knopf laden
// Teile des Passes nach und schieben ihn nach dem Öffnen um rund 1700 px nach unten. Ein Klick in dieser Zeit verpufft, und die
// Bestätigung kommt nie. Darum geht der Klick über `passNeuBeginnen` (tests/browser/harness.mjs), das nach Ruhe klickt und auf die
// Bestätigung wartet. Erkannt wird wie beim Schließen des Passes (`passKnopfStellen`), mit denselben Grenzen; der Name in deutschen
// Anführungszeichen („Pass neu beginnen“, in Kommentaren und Berichtstexten) zählt nicht.
const PASS_NEU = /(['"`])Pass neu beginnen\1/g;

test('Pass neu beginnen: nur über passNeuBeginnen', () => {
  const meldungen = [];
  for (const {datei, text} of browserDateien({ohne: ['harness.mjs']})) {
    for (const stelle of passKnopfStellen(text, PASS_NEU)) meldungen.push(`${datei}: ${stelle.slice(0, 120)} klickt selbst auf „Pass neu beginnen“, bitte passNeuBeginnen (tests/browser/harness.mjs)`);
  }
  assert.deepEqual(meldungen, []);
});

test('Pass neu beginnen: die Regel erkennt die üblichen Schreibweisen', () => {
  for (const text of [
    "await page.getByRole('button', {name: 'Pass neu beginnen', exact: true}).click();",
    "await pass.getByRole('button',{name:'Pass neu beginnen',exact:true}).click();const confirmation=page.getByRole('alertdialog');",
    "await dialog.getByRole('button', {name: 'Pass neu beginnen', exact: true}).tap();",
    "await klickNachRuhe(page.getByRole('button',{name:\"Pass neu beginnen\"}));",
    "const neu=pass.getByRole('button',{name:`Pass neu beginnen`});\n  await activate(neu);",
  ]) assert.equal(passKnopfStellen(text, PASS_NEU).length, 1, text);
  for (const text of [
    'await passNeuBeginnen(page);',
    "const confirmation=await passNeuBeginnen(page);await confirmation.getByRole('button',{name:'Weiter sammeln',exact:true}).click();",
    "await a.waitForFunction(()=>document.activeElement?.getAttribute('data-slot')==='alert-dialog-trigger'&&document.activeElement.textContent?.trim()==='Pass neu beginnen'&&!!document.activeElement.closest('.passport-dialog'));",
    "report.checks.push('Pass mit Bestätigung „Pass neu beginnen“');",
  ]) assert.equal(passKnopfStellen(text, PASS_NEU).length, 0, text);
});
