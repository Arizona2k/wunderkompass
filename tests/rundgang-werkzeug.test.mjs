// Bausteine des Seitenrundgangs (scripts/rundgang/messen.mjs): Kacheln langer Seiten, Namen, Bericht.
// Die Messung in der Seite und die Aufnahmen selbst laufen nur im Browser (geprobt bei W.4 in Chromium, Firefox und WebKit).
import assert from 'node:assert/strict';
import test from 'node:test';
import {dateiName, kachelPlan, kurzname, messenInSeite, messZeilen} from '../scripts/rundgang/messen.mjs';

// Chromium im Handy-Modus (isMobile, im Rundgang Standard bis 1024 px) vergrößert innerWidth mit dem Überlauf: 330 px Inhalt
// in 320 px gab innerWidth 330, und der Rundgang meldete „kein Überlauf“ (Schlussprüfung W, V1; geprobt an einer künstlichen
// Seite in allen drei Engines). Die Messung läuft nur im Browser, darum wird ihr Quelltext geprüft.
test('Rundgang: Überlauf gegen clientWidth, nie gegen innerWidth', () => {
  const quelle = messenInSeite.toString().replace(/\/\/.*$/gm, '');
  assert.match(quelle, /fensterBreite:\s*document\.documentElement\.clientWidth\b/);
  assert.doesNotMatch(quelle, /\binnerWidth\b/, 'Chromium im Handy-Modus vergrößert innerWidth mit dem Überlauf');
});

test('Rundgang: lange Seiten werden in Streifen von zwei Fensterhöhen nebeneinander gekachelt', () => {
  const schmal = kachelPlan({seitenHoehe: 6000, breite: 320, fensterHoehe: 640});
  assert.equal(schmal.hoehe, 1280);
  assert.equal(schmal.spalten, 4, '4 × 320 px plus Abstände passen in 1600 px');
  assert.deepEqual(schmal.bilder.map(bild => bild.length), [4, 1]);
  assert.deepEqual(schmal.bilder.flat().map(streifen => streifen.y), [0, 1280, 2560, 3840, 5120]);
  assert.equal(schmal.bilder[1][0].hoehe, 6000 - 5120, 'der letzte Streifen endet mit der Seite');
  const breit = kachelPlan({seitenHoehe: 1800, breite: 1440, fensterHoehe: 900});
  assert.equal(breit.spalten, 1);
  assert.deepEqual(breit.bilder, [[{y: 0, hoehe: 1800}]], 'genau zwei Fensterhöhen sind ein Streifen');
  assert.equal(kachelPlan({seitenHoehe: 1801, breite: 1440, fensterHoehe: 900}).bilder.length, 2);
});

test('Rundgang: Namen für Dateien und Ordner ohne Umlaute und Leerzeichen', () => {
  assert.equal(kurzname('Wort im Buch'), 'wort-im-buch');
  assert.equal(kurzname('Quiz-Ergebnis'), 'quiz-ergebnis');
  assert.equal(kurzname('Karte animal-polar-bear'), 'karte-animal-polar-bear');
  assert.equal(kurzname('Größe & Übersicht'), 'groesse-uebersicht');
  assert.equal(kurzname('iPhone 13'), 'iphone-13');
  assert.equal(dateiName('Start', 390), 'start-390');
});

test('Rundgang: Bericht nennt Überlauf, Tippflächen ohne Links im Text und kleine Schrift', () => {
  const ergebnis = {
    seitenBreite: 412, fensterBreite: 390,
    klein: [
      {was: 'button.zu', text: 'Schließen', breite: 32, hoehe: 32, imText: false},
      {was: 'a', text: 'Quelle', breite: 50, hoehe: 20, imText: true},
    ],
    schrift: [{was: 'span.pill', px: 12, text: 'Karten'}],
  };
  const zeilen = messZeilen('Pass', 390, ergebnis);
  assert.equal(zeilen[0], 'Pass 390 px: läuft waagerecht über (412 px), 1 kleine Tippflächen (dazu 1 Links im Text), 1 Stellen unter 15.5 px');
  assert.deepEqual(zeilen.slice(1), ['  Tippfläche 32×32 button.zu „Schließen“', '  Schrift 12 px span.pill „Karten“']);
  assert.match(messZeilen('Start', 390, {...ergebnis, seitenBreite: 390, klein: [], schrift: []})[0], /^Start 390 px: kein Überlauf, 0 kleine Tippflächen, 0 Stellen/);
  const viele = {...ergebnis, klein: Array.from({length: 15}, (_, i) => ({was: 'a', text: `Link ${i}`, breite: 30, hoehe: 30, imText: false}))};
  const gedeckelt = messZeilen('Start', 390, viele, {hoechstens: 12});
  assert.equal(gedeckelt.filter(zeile => zeile.startsWith('  Tippfläche')).length, 12);
  assert.ok(gedeckelt.includes('  … und 3 weitere Tippflächen'));
});
