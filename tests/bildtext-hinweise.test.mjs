// Bildtexte und Hinweise verraten keine Antwort und locken nicht zu einer falschen (Textrunde Zeitreise Z1,
// 14.12.2026, Ideen 5, 7 und 8). Auf der Wissenskarte steht die Bildunterschrift mit der Urheberzeile im Kartenkopf,
// vor „Rate mal!“; die Hinweise erscheinen, wenn ein Kind nicht weiterweiß.
//
// 1. Bildtext gegen Antworten: Bildunterschrift und Urheberzeile einer Karte enthalten von keiner Frage dieser Karte
//    zwei oder mehr Antworten wörtlich und nie die richtige (Anlass: Apollo 11, „Neil Armstrong“ und „Buzz Aldrin“
//    standen beide in der Bildunterschrift über der Frage, wer im Raumschiff blieb), und keinen Satz aus „Stimmt das?“
//    wörtlich (Code-Prüfung PR #157, S3). „Ordne richtig“ prüft dieser Test nicht: Seine Teile im Bildtext verraten
//    die Reihenfolge nicht, und Hinweise ohne falsche Antworten können nicht locken.
// 2. Hinweis gegen falsche Antworten: Ein Hinweis teilt mit einer falschen Antwort derselben Frage keinen Wortstamm
//    ab 5 Buchstaben, den weder die Frage noch die richtige Antwort noch der Kartentitel hat (Anlass: Timbuktu,
//    „Reisende“ im Hinweis neben der falschen Antwort „… Mondreise …“). Gleiche Stämme sind oft harmlos (ein Hinweis
//    widerspricht der falschen Antwort); dann steht das Paar mit Grund in AUSNAHMEN. Die Treffer vom 14.12.2026
//    stehen ungesichtet in tests/fixtures/hinweis-koeder-bestand.json (BACKLOG: „Hinweis-Köder im Bestand sichten“);
//    die Liste wird nur kürzer: BESTAND_HOECHSTENS sinkt mit, damit jede Erhöhung im Diff steht. Ein Wort, das mit
//    einem Wort des Kartentitels den Stamm teilt, zählt nicht (Grenze der Faustregel, Code-Prüfung PR #157, S4).
import fs from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import catalog from '../app/world-catalog.json' with {type: 'json'};
import fotos from '../app/world-photos.json' with {type: 'json'};
import tippbank from '../app/challenge-hints.json' with {type: 'json'};
import {kartenFragen} from '../app/kern/karte/karten-daten.ts';

const BESTAND_DATEI = new URL('./fixtures/hinweis-koeder-bestand.json', import.meta.url);
// Zahl der Einträge in der Bestandsliste; sinkt mit jedem gesichteten Paar, steigt nie.
const BESTAND_HOECHSTENS = 100;

// Geprüfte Paare: Frage-ID, Wort im Hinweis, Wort in der falschen Antwort, Grund.
const AUSNAHMEN = [
  ['history-timbuktu', 'büchern', 'bücher', 'Der Hinweis widerspricht der falschen Antwort „Dort gab es nie Bücher.“, er stützt sie nicht (Textrunde Zeitreise Z1, Runde 2).'],
];

// Wörter ohne Inhalt; sie treffen fast jede Antwort.
const FUELLWOERTER = new Set(['einem', 'einen', 'einer', 'eines', 'seine', 'seinem', 'seinen', 'seiner', 'ihrer', 'ihren', 'ihrem',
  'nicht', 'keine', 'keinen', 'keiner', 'haben', 'hatte', 'hatten', 'steht', 'stehen', 'werden', 'wurde', 'wurden', 'waren',
  'wollte', 'wollten', 'weiter', 'immer', 'diese', 'dieser', 'dieses', 'diesem', 'diesen', 'welche', 'welcher', 'welches',
  'durch', 'unter', 'zwischen', 'gegen', 'schon', 'damit', 'deshalb', 'warum', 'woran', 'etwas', 'unser', 'unsere', 'eigenen']);

const normal = text => ' ' + String(text).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' ';
const woerter = text => normal(text).trim().split(' ').filter(w => w.length >= 5 && !/^\d+$/.test(w) && !FUELLWOERTER.has(w));
// Gleicher Stamm: Die ersten 5 Buchstaben des einen Worts stecken im anderen („reisende“ und „mondreise“).
const gleicherStamm = (a, b) => b.includes(a.slice(0, 5)) || a.includes(b.slice(0, 5));

export function bildtextFunde(karten = catalog, bilder = fotos, bank = tippbank) {
  const funde = [];
  for (const karte of karten) {
    const foto = karte.image && bilder[karte.image];
    if (!foto?.caption) continue;
    const sichtbar = normal(`${foto.caption} ${foto.author ?? ''}`);
    for (const frage of kartenFragen(karte, bank)) {
      const {answers, correct} = frage.question;
      const drin = answers.filter(antwort => normal(antwort).trim() && sichtbar.includes(normal(antwort)));
      if (drin.length >= 2) funde.push(`${frage.id}: Bildtext nennt ${drin.length} Antworten (${drin.join(' / ')})`);
      else if (drin.includes(answers[correct])) funde.push(`${frage.id}: Bildtext nennt die richtige Antwort „${answers[correct]}“`);
    }
    for (const behauptung of karte.claims ?? []) {
      if (sichtbar.includes(normal(behauptung.text))) funde.push(`${behauptung.id}: Bildtext enthält den Satz aus „Stimmt das?“`);
    }
  }
  return funde;
}

export function koederFunde(karten = catalog, bank = tippbank) {
  const funde = new Set();
  for (const karte of karten) {
    for (const frage of kartenFragen(karte, bank)) {
      const {prompt, answers, correct} = frage.question;
      const sonst = [prompt, answers[correct], karte.title].flatMap(woerter);
      for (const hinweis of frage.hints ?? []) {
        for (const hw of woerter(hinweis)) {
          answers.forEach((antwort, i) => {
            if (i === correct) return;
            for (const aw of woerter(antwort)) {
              if (gleicherStamm(hw, aw) && !sonst.some(w => gleicherStamm(hw, w) || gleicherStamm(aw, w))) funde.add(`${frage.id}: ${hw} ~ ${aw}`);
            }
          });
        }
      }
    }
  }
  return [...funde].sort();
}

test('Bildunterschrift und Urheberzeile verraten keine Antwort einer Frage ihrer Karte', () => {
  assert.deepEqual(bildtextFunde(), []);
});

test('die Bildtext-Prüfung fängt zwei Antworten und die richtige, nicht aber eine einzelne falsche', () => {
  const karte = {...catalog.find(k => k.id === 'history-apollo11'), image: 'probe'};
  const mit = caption => bildtextFunde([karte], {probe: {caption, author: 'NASA'}});
  assert.equal(mit('Neil Armstrong machte dieses Foto. Er spiegelt sich im Helm.').length, 0, 'eine falsche Antwort allein ist erlaubt');
  assert.match(mit('Neil Armstrong fotografierte Buzz Aldrin.').join(), /rate-1: Bildtext nennt 2 Antworten/);
  assert.match(mit('Michael Collins wartete oben.').join(), /rate-1: Bildtext nennt die richtige Antwort/);
  assert.ok(karte.claims?.length, 'die Probe braucht einen Satz aus „Stimmt das?“');
  assert.match(mit(`Auf dem Mond. ${karte.claims[0].text}`).join(), /stimmt-1: Bildtext enthält den Satz/);
});

test('Hinweise locken nicht über einen gleichen Wortstamm zu einer falschen Antwort', () => {
  const liste = JSON.parse(fs.readFileSync(BESTAND_DATEI, 'utf8'));
  const bestand = new Set(liste);
  assert.equal(bestand.size, liste.length, 'kein Eintrag doppelt');
  assert.ok(bestand.size <= BESTAND_HOECHSTENS, 'Die Bestandsliste wird nur kürzer: neue Funde umschreiben, nicht eintragen');
  assert.ok(bestand.size >= BESTAND_HOECHSTENS - 5, `BESTAND_HOECHSTENS auf ${bestand.size} senken`);
  const ausnahmen = new Set(AUSNAHMEN.map(([frage, hw, aw]) => `${frage}: ${hw} ~ ${aw}`));
  const funde = koederFunde();
  const neu = funde.filter(f => !bestand.has(f) && !ausnahmen.has(f));
  assert.deepEqual(neu, [], 'Hinweis umschreiben oder, wenn er der falschen Antwort widerspricht, mit Grund in AUSNAHMEN');
  const weg = [...bestand, ...ausnahmen].filter(f => !funde.includes(f));
  assert.deepEqual(weg, [], 'Eintrag trifft nicht mehr: aus tests/fixtures/hinweis-koeder-bestand.json oder AUSNAHMEN streichen');
  for (const [, , , grund] of AUSNAHMEN) assert.ok(grund.length > 20, 'jede Ausnahme braucht einen Grund');
});

test('die Köder-Prüfung findet „Reisende“ neben „Mondreise“, aber nicht Wörter aus Frage oder richtiger Antwort', () => {
  const karte = catalog.find(k => k.id === 'history-timbuktu');
  const mit = steps => koederFunde([karte], {...tippbank, 'history-timbuktu:mini': {steps}});
  const falsch = karte.question.answers.find((a, i) => i !== karte.question.correct && /mondreise/i.test(a));
  assert.ok(falsch, 'die Probe braucht die falsche Antwort mit „Mondreise“');
  assert.ok(mit(['In die Stadt kamen viele Reisende.']).some(f => /reisende ~ mondreise/.test(f)));
  const richtig = woerter(karte.question.answers[karte.question.correct])[0];
  assert.ok(!mit([`Denk an ${richtig}.`]).some(f => f.includes(`: ${richtig} ~`)), 'Wort der richtigen Antwort zählt nicht');
});
