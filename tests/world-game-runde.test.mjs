import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RUNDEN_GROESSE, STUFEN_SPIELE, neueWeltRunde, profiVorerstNicht, rundenStufe, weltSpielStufe } from '../app/world-game-runde.ts';
import { worldGameBank } from '../app/world-game-bank.ts';
import { personRecognitionClue, worldGamePrompt } from '../app/world-game-support.mjs';

// Welt-Spiel-Runden mit der gemeinsamen Stufe (Teil B, Aufgabe 8, Schritt 8.1).
const HEUTE = '2026-11-24';
const zufallAus = start => { let s = start >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; }; };
const runde = (spiel, stufe, extra = {}) => neueWeltRunde({ spiel, stufe, review: {}, vorige: [], zufall: zufallAus(11), heute: HEUTE, ...extra });

test('Entdecker spielt 5 Aufgaben, Profi 8, Experte spielt Profi', () => {
  assert.deepEqual(RUNDEN_GROESSE, { entdecker: 5, profi: 8, experte: 8 });
  assert.deepEqual(STUFEN_SPIELE, ['animal-detective', 'habitats', 'food', 'people', 'technology', 'then-now']);
  assert.equal(weltSpielStufe('entdecker'), 'entdecker');
  assert.equal(weltSpielStufe('profi'), 'profi');
  assert.equal(weltSpielStufe('experte'), 'profi', 'Experte gibt es in den Welt-Spielen noch nicht (E3)');
  for (const spiel of STUFEN_SPIELE) {
    const pool = worldGameBank(spiel);
    assert.ok(pool.length >= 8, spiel + ' hat genug Aufgaben für Profi');
    for (const [stufe, anzahl, gespielt] of [['entdecker', 5, 'entdecker'], ['profi', 8, 'profi'], ['experte', 8, 'profi']]) {
      const r = runde(spiel, stufe);
      assert.equal(r.stufe, gespielt, spiel + ' ' + stufe);
      assert.equal(r.items.length, anzahl, spiel + ' ' + stufe);
      assert.equal(new Set(r.items).size, anzahl);
      assert.ok(r.items.every(id => pool.some(q => q.id === id)), spiel + ': nur Aufgaben aus dem Vorrat');
    }
  }
});

test('Spiele ohne Stufen spielen wie bisher 5 Aufgaben als Entdecker', () => {
  const r = runde('records', 'profi');
  assert.equal(r.stufe, 'entdecker');
  assert.equal(r.items.length, 5);
});

test('orders enthält genau die gewählten Aufgaben, jede mit der richtigen Antwort', () => {
  for (const spiel of STUFEN_SPIELE) for (const stufe of ['entdecker', 'profi']) {
    const r = runde(spiel, stufe), pool = worldGameBank(spiel);
    assert.deepEqual(Object.keys(r.orders).sort(), [...r.items].sort());
    for (const id of r.items) {
      const q = pool.find(q => q.id === id), order = r.orders[id];
      assert.ok(order.includes(q.answers[q.correct]), spiel + ' ' + id);
      assert.equal(new Set(order).size, order.length);
    }
  }
});

test('die Auswahl liest die Wiederholungen des Spiels', () => {
  const pool = worldGameBank('habitats'), falsch = pool.at(-1).id;
  const review = { ['world-game:habitats:' + falsch]: { correct: false, seen: 1, due: '2026-11-01' } };
  for (const seed of [1, 2, 3]) assert.ok(neueWeltRunde({ spiel: 'habitats', stufe: 'entdecker', review, vorige: [], zufall: zufallAus(seed), heute: HEUTE }).items.includes(falsch));
  const anderesSpiel = { ['world-game:food:' + falsch]: { correct: false, seen: 1, due: '2026-11-01' } };
  const ohne = Array.from({ length: 30 }, (_, i) => neueWeltRunde({ spiel: 'habitats', stufe: 'entdecker', review: anderesSpiel, vorige: [], zufall: zufallAus(i), heute: HEUTE }).items.includes(falsch));
  assert.ok(ohne.includes(false), 'Wiederholungen anderer Spiele zählen nicht');
});

test('die vorige Runde kommt nicht gleich wieder', () => {
  for (const spiel of STUFEN_SPIELE) {
    const erste = runde(spiel, 'profi'), zweite = runde(spiel, 'profi', { vorige: erste.items, zufall: zufallAus(99) });
    assert.equal(zweite.items.some(id => erste.items.includes(id)), false, spiel);
  }
});

test('rundenStufe liest die Stufe einer gespeicherten Runde, alte Runden spielen Entdecker', () => {
  assert.equal(rundenStufe({ items: ['a'], stufe: 'profi' }), 'profi');
  assert.equal(rundenStufe({ items: ['a'] }), 'entdecker');
  for (const kaputt of [undefined, null, 'profi', [], { stufe: 'meister' }, { stufe: 2 }]) assert.equal(rundenStufe(kaputt), 'entdecker');
});

// Schritt 8.2: Vier Antworten auf Profi im Tierdetektiv, bei Personen und Technik (E5). Fallen: Tiere aus derselben Gruppe,
// Technik aus derselben Zeit, Personen aus demselben Gebiet und derselben Zeit (Personen-Rätsel, 25.11.2026).
import { personenFallen, profiKandidaten, rundenAntworten } from '../app/world-game-runde.ts';
import { validWorldGameOrder, restoreWorldGameOrders } from '../app/world-game-bank.ts';
import CATALOG from '../app/world-catalog.json' with { type: 'json' };
import FALLEN from '../app/world-game-fallen.json' with { type: 'json' };
const ERKENNEN = ['animal-detective', 'people', 'technology'];
const thema = id => CATALOG.find(t => t.id === id);
const GRUPPE = { Säugetiere: 's', Vögel: 'v', Fische: 'far', Amphibien: 'far', Reptilien: 'far', Weichtiere: 'w', Insekten: 'w', Spinnentiere: 'w', Krebstiere: 'w' };

test('Profi zieht im Tierdetektiv, bei Personen und Technik drei Fallen aus den Kandidaten', () => {
  for (const spiel of ERKENNEN) for (let seed = 0; seed < 15; seed++) {
    const pool = worldGameBank(spiel), profi = runde(spiel, 'profi', { zufall: zufallAus(seed) }), leicht = runde(spiel, 'entdecker', { zufall: zufallAus(seed) });
    for (const id of profi.items) {
      const q = pool.find(q => q.id === id), order = profi.orders[id], richtig = q.answers[q.correct];
      assert.equal(order.length, 4, spiel + ' ' + id + ': vier Antworten');
      assert.equal(new Set(order).size, 4);
      const namen = profiKandidaten(spiel, id).map(k => thema(k).title);
      assert.ok(order.filter(a => a !== richtig).every(a => namen.includes(a)), spiel + ' ' + id + ': Fallen nur aus den Kandidaten');
      assert.equal(validWorldGameOrder(order, q, pool, spiel), true, spiel + ' ' + id + ': nach Neuladen gültig');
    }
    for (const id of leicht.items) {
      // Entdecker behält die festen drei Antworten; nur eine ausgeschlossene Falle wird durch einen geprüften Kandidaten ersetzt (M3).
      // Personen ziehen ihre Entdecker-Fallen aus anderen Gebieten (eigener Test unten).
      const q = pool.find(q => q.id === id), order = leicht.orders[id], richtig = q.answers[q.correct], nicht = (FALLEN.ausschluss[spiel][id] ?? []).map(k => thema(k).title);
      const kandidaten = profiKandidaten(spiel, id).map(k => thema(k).title);
      assert.equal(order.length, 3, spiel + ' ' + id);
      assert.ok(order.includes(richtig));
      assert.equal(validWorldGameOrder(order, q, pool, spiel), true, spiel + ' ' + id + ': nach Neuladen gültig');
      if (spiel === 'people') continue;
      assert.ok(order.filter(a => a !== richtig).every(a => (q.answers.includes(a) && !nicht.includes(a)) || kandidaten.includes(a)), spiel + ' ' + id + ': feste Fallen oder geprüfte Kandidaten');
      if (!q.answers.some((a, i) => i !== q.correct && nicht.includes(a))) assert.deepEqual([...order].sort(), [...q.answers].sort(), spiel + ' ' + id + ': ohne Ausschluss wie bisher');
    }
  }
});

// Stufen-Prüfung Teil B, M3: Auch die festen Entdecker-Fallen beachten die Ausschlussliste (z. B. Chamäleon und Seepferdchen).
test('Entdecker zeigt keine ausgeschlossene Falle', () => {
  let ersetzt = 0;
  for (const spiel of ERKENNEN) {
    const pool = worldGameBank(spiel);
    for (const [id, nicht] of Object.entries(FALLEN.ausschluss[spiel])) {
      const q = pool.find(q => q.id === id), titel = nicht.map(k => thema(k).title).filter(t => t !== q.answers[q.correct]);
      if (!q.answers.some(a => titel.includes(a))) continue;
      ersetzt++;
      for (let seed = 0; seed < 10; seed++) {
        const order = rundenAntworten(spiel, 'entdecker', [id], zufallAus(seed))[id];
        assert.equal(order.length, 3, spiel + ' ' + id);
        assert.equal(order.some(a => titel.includes(a)), false, spiel + ' ' + id + ': ausgeschlossene Falle');
      }
    }
  }
  assert.ok(ersetzt >= 2, 'mindestens Chamäleon und Internet sind betroffen');
  const chamaeleon = rundenAntworten('animal-detective', 'entdecker', ['animal-common-chameleon'], zufallAus(1))['animal-common-chameleon'];
  assert.equal(chamaeleon.includes('Kurzschnäuziges Seepferdchen'), false);
  const internet = rundenAntworten('technology', 'entdecker', ['invention-internet'], zufallAus(1))['invention-internet'];
  assert.equal(internet.includes('Das Smartphone'), false);
});

test('rundenAntworten gibt jeder Aufgabe die Antworten ihrer Stufe, unbekannte Aufgaben fallen weg', () => {
  for (const spiel of STUFEN_SPIELE) {
    const items = worldGameBank(spiel).slice(0, 5).map(q => q.id);
    const leicht = rundenAntworten(spiel, 'entdecker', [...items, 'gibt-es-nicht'], zufallAus(3)), schwer = rundenAntworten(spiel, 'experte', items, zufallAus(3));
    assert.deepEqual(Object.keys(leicht).sort(), [...items].sort());
    for (const id of items) {
      assert.equal(leicht[id].length, 3, spiel + ' ' + id + ': Entdecker');
      assert.equal(schwer[id].length, spiel === 'then-now' ? 3 : 4, spiel + ' ' + id + ': Experte spielt Profi');
    }
  }
  assert.equal(rundenAntworten('records', 'profi', ['animal-blue-whale'], zufallAus(3))['animal-blue-whale'].length, 3, 'Spiele ohne Stufen bleiben bei drei');
});

test('Tierdetektiv-Kandidaten stammen aus derselben Tiergruppe, Technik und die Zeit-Fallen der Personen aus derselben Zeit', () => {
  for (const t of CATALOG.filter(t => t.animal)) {
    const k = profiKandidaten('animal-detective', t.id);
    assert.ok(k.length >= 3, t.id);
    assert.ok(k.every(id => GRUPPE[thema(id).animal.group] === GRUPPE[t.animal.group] && id !== t.id), t.id);
  }
  const jahr = t => t.person ? Number(t.person.lifespan.match(/\d{3,4}/)[0]) : Number(t.invention.year);
  for (const [spiel, art] of [['people', 'person'], ['technology', 'invention']]) for (const t of CATALOG.filter(t => t[art])) {
    const k = spiel === 'people' ? personenFallen(t.id).zeit : profiKandidaten(spiel, t.id), alle = CATALOG.filter(x => x[art] && x.id !== t.id && !(FALLEN.ausschluss[spiel][t.id] ?? []).includes(x.id));
    assert.equal(k.length, 5, t.id);
    const weitester = Math.max(...k.map(id => Math.abs(jahr(thema(id)) - jahr(t))));
    assert.ok(alle.filter(x => !k.includes(x.id)).every(x => Math.abs(jahr(x) - jahr(t)) >= weitester), t.id + ': die fünf zeitlich nächsten');
  }
});

test('ausgeschlossene Paare kommen nie als Falle, die Ausschlussliste nennt nur vorhandene Aufgaben', () => {
  assert.deepEqual(Object.keys(FALLEN.ausschluss).sort(), [...ERKENNEN].sort());
  for (const spiel of ERKENNEN) {
    const pool = worldGameBank(spiel);
    for (const [id, nicht] of Object.entries(FALLEN.ausschluss[spiel])) {
      assert.ok(pool.some(q => q.id === id), spiel + ': unbekannte Aufgabe ' + id);
      assert.ok(nicht.length > 0 && nicht.every(x => thema(x) && x !== id), spiel + ' ' + id);
      assert.equal(profiKandidaten(spiel, id).some(k => nicht.includes(k)), false, spiel + ' ' + id);
    }
  }
});

test('eine gespeicherte Profi-Runde lädt mit denselben vier Antworten, zwei Antworten bleiben ungültig', () => {
  for (const spiel of ERKENNEN) {
    const pool = worldGameBank(spiel), r = runde(spiel, 'profi'), fallback = Object.fromEntries(pool.map(q => [q.id, [...q.answers]]));
    const restored = restoreWorldGameOrders(JSON.parse(JSON.stringify(r.orders)), fallback, pool, spiel);
    for (const id of r.items) assert.deepEqual(restored[id], r.orders[id], spiel + ' ' + id);
    const q = pool.find(q => q.id === r.items[0]);
    assert.equal(validWorldGameOrder(r.orders[q.id].slice(0, 2), q, pool, spiel), false);
    assert.equal(validWorldGameOrder([...r.orders[q.id], 'Erfundene Antwort'], q, pool, spiel), false, 'fünf Antworten sind ungültig');
  }
});

test('„Wer war das?“ schreibt „diese Person“ mitten im Satz klein', () => {
  const prompts = worldGameBank('people').map(q => q.prompt.replace('Wer passt zu diesem Hinweis? ', ''));
  for (const p of prompts) assert.doesNotMatch(p, /[^.!?:\s]\s+Diese Person/u, p);
  assert.ok(prompts.filter(p => p.startsWith('Diese Person')).length > 20, 'am Satzanfang bleibt es groß');
  // Alle Personen haben eigene Rätsel (ein Test verlangt das). Die Ersetzung aus der Karten-Einleitung greift darum heute nie;
  // sie bleibt als Rückfall, falls eine Karte ohne Rätsel dazukommt, und wird hier mit einem erfundenen Text geprüft.
  assert.equal(personRecognitionClue({ title: 'Jane Goodall', intro: 'Mit 26 Jahren begann Jane Goodall, Schimpansen zu beobachten.' }), 'Mit 26 Jahren begann diese Person, Schimpansen zu beobachten.');
});

// Schritt 8.3: Lebensraum und Nahrung ziehen ihre Fallen je Runde aus einer geprüften Liste je Tier (E9; Entscheidungsliste Punkt 6).
import TIER_FALLEN from '../app/world-game-tier-fallen.json' with { type: 'json' };
import { worldGameWrongFeedback } from '../app/world-game-support.mjs';
import { worldGameAnswerCorrect } from '../app/world-game-habitats.mjs';
const TIERSPIELE = [['habitats', 'lebensraum', 'habitat'], ['food', 'nahrung', 'diet']];
const tiere = CATALOG.filter(t => t.animal);
// Profi braucht mindestens 4 Fallen. Benannte Ausnahmen mit Grund statt einer kleineren Grenze, damit keine andere Liste
// still auf drei schrumpft (Fleisch-Paket 2, Entscheidungen 3, G10). Gespeicherte Runden mit der gestrichenen Falle zieht
// validWorldGameOrder neu.
const PROFI_MIT_DREI = { nahrung: { 'animal-atlantic-puffin': 'G3, Krill nicht sicher falsch' } };

test('jedes Tier hat genug geprüfte Fallen, alle sind Texte anderer Tiere', () => {
  for (const [art, ausnahmen] of Object.entries(PROFI_MIT_DREI)) for (const id of Object.keys(ausnahmen))
    assert.equal(TIER_FALLEN[art][id]?.profi.length, 3, art + ' ' + id + ': Ausnahme nur für genau drei Fallen, sonst streichen');
  for (const [, art, feld] of TIERSPIELE) {
    const texte = new Set(tiere.map(t => t.animal[feld]));
    assert.deepEqual(Object.keys(TIER_FALLEN[art]).sort(), tiere.map(t => t.id).sort(), art + ': jedes Tier hat einen Eintrag');
    for (const t of tiere) {
      const { entdecker, profi } = TIER_FALLEN[art][t.id];
      assert.ok(entdecker.length >= 3, art + ' ' + t.id + ': Entdecker');
      assert.ok(profi.length >= (PROFI_MIT_DREI[art]?.[t.id] ? 3 : 4), art + ' ' + t.id + ': Profi');
      for (const liste of [entdecker, profi]) {
        assert.equal(new Set(liste).size, liste.length, art + ' ' + t.id + ': keine doppelten Fallen');
        assert.ok(liste.every(x => texte.has(x) && x !== t.animal[feld]), art + ' ' + t.id + ': nur Texte anderer Tiere');
      }
    }
  }
});

// G10 belegt (Code-Prüfung beim Einbau, K2): Eine gespeicherte Profi-Runde mit der gestrichenen Papageitaucher-Falle
// „Vor allem Robben“ ist ungültig und wird beim Laden ersetzt; mit drei heutigen Fallen bleibt sie gültig.
test('G10: gespeicherte Profi-Runde mit gestrichener Papageitaucher-Falle wird neu gezogen', () => {
  const pool = worldGameBank('food'), frage = pool.find(q => q.id === 'animal-atlantic-puffin'), richtig = frage.answers[frage.correct];
  const { entdecker, profi } = TIER_FALLEN.nahrung['animal-atlantic-puffin'];
  assert.ok(![...entdecker, ...profi].includes('Vor allem Robben'), 'die Falle ist gestrichen');
  const alt = [richtig, ...profi.slice(0, 2), 'Vor allem Robben'], ersatz = Object.fromEntries(pool.map(q => [q.id, q.answers]));
  assert.equal(validWorldGameOrder(alt, frage, pool, 'food'), false);
  assert.deepEqual(restoreWorldGameOrders({ [frage.id]: alt }, ersatz, pool, 'food')[frage.id], ersatz[frage.id]);
  assert.equal(validWorldGameOrder([richtig, ...profi], frage, pool, 'food'), true);
});

// Tier-Fallen, Entscheidung R7 (30.11.2026): Tiere ohne drei ähnliche, sicher falsche Profi-Fallen kommen in neuen
// Profi-Runden nicht dran. Entdecker spielt sie weiter, und ihre Profi-Liste bleibt für gespeicherte Runden stehen.
test('„Profi vorerst nicht“: nie in neuen Profi-Runden, weiter auf Entdecker, Profi-Liste bleibt', () => {
  for (const [spiel, art] of TIERSPIELE) {
    const aus = profiVorerstNicht(spiel);
    assert.equal(new Set(aus).size, aus.length, art + ': keine doppelten Einträge');
    for (const id of aus) {
      assert.ok(TIER_FALLEN[art][id], art + ' ' + id + ': ein Tier dieses Spiels');
      assert.ok(TIER_FALLEN[art][id].profi.length >= 4, art + ' ' + id + ': die Profi-Liste bleibt für gespeicherte Runden');
    }
    const bank = worldGameBank(spiel).map(q => q.id);
    assert.ok(bank.length - aus.length >= RUNDEN_GROESSE.profi, art + ': genug Tiere für eine Profi-Runde');
    const gesehen = new Set();
    for (let s = 1; s <= 60; s++) {
      for (const stufe of ['profi', 'experte']) {
        const r = runde(spiel, stufe, { zufall: zufallAus(s) });
        assert.equal(r.items.filter(id => aus.includes(id)).length, 0, art + ' ' + stufe + ': kein ausgelassenes Tier');
      }
      for (const id of runde(spiel, 'entdecker', { zufall: zufallAus(s) }).items) gesehen.add(id);
    }
    if (aus.length) assert.ok(aus.some(id => gesehen.has(id)), art + ': Entdecker spielt die ausgelassenen Tiere weiter');
  }
  const faellig = profiVorerstNicht('food')[0];
  if (faellig) {
    const review = { ['world-game:food:' + faellig]: { correct: false, due: HEUTE } };
    assert.ok(!runde('food', 'profi', { review }).items.includes(faellig), 'eine fällige Wiederholung wartet bei Profi');
    assert.ok(runde('food', 'entdecker', { review }).items.includes(faellig), 'und kommt in der nächsten Entdecker-Runde dran');
  }
});

// Code-Prüfung Teil B, PR 1: Altantworten, die als richtig zählen (Walross, Orca, Blauwal), dürfen nie als Falle kommen.
test('keine Tier-Falle wird als richtige Antwort gewertet', () => {
  for (const [spiel, art] of TIERSPIELE) {
    const pool = worldGameBank(spiel);
    for (const q of pool) for (const liste of ['entdecker', 'profi']) for (const falle of TIER_FALLEN[art][q.id][liste]) {
      assert.equal(worldGameAnswerCorrect(spiel, q, falle), false, spiel + ' ' + q.id + ': „' + falle + '“ zählt als richtig');
    }
  }
});

test('Entdecker zieht zwei, Profi drei Fallen je Runde, und sie wechseln', () => {
  for (const [spiel, art] of TIERSPIELE) {
    const pool = worldGameBank(spiel), gesehen = {};
    for (let seed = 0; seed < 20; seed++) for (const [stufe, liste, anzahl] of [['entdecker', 'entdecker', 3], ['profi', 'profi', 4]]) {
      const r = runde(spiel, stufe, { zufall: zufallAus(seed) });
      for (const id of r.items) {
        const q = pool.find(q => q.id === id), order = r.orders[id], richtig = q.answers[q.correct];
        assert.equal(order.length, anzahl, spiel + ' ' + stufe + ' ' + id);
        assert.ok(order.includes(richtig));
        assert.ok(order.filter(a => a !== richtig).every(a => TIER_FALLEN[art][id][liste].includes(a)), spiel + ' ' + stufe + ' ' + id);
        assert.equal(validWorldGameOrder(order, q, pool, spiel), true, spiel + ' ' + id + ': nach Neuladen gültig');
        (gesehen[id + stufe] ??= new Set()).add(order.filter(a => a !== richtig).sort().join('|'));
      }
    }
    assert.ok(Object.values(gesehen).some(s => s.size > 1), spiel + ': die Fallen wechseln von Runde zu Runde');
  }
});

test('alte Runden mit den festen Sätzen bleiben gültig, fremde Texte nicht', () => {
  for (const [spiel, art, feld] of TIERSPIELE) {
    const pool = worldGameBank(spiel);
    for (const q of pool) {
      assert.equal(validWorldGameOrder([...q.answers].reverse(), q, pool, spiel), true, spiel + ' ' + q.id + ': alte feste Runde');
      const erlaubt = new Set([...q.answers, ...TIER_FALLEN[art][q.id].entdecker, ...TIER_FALLEN[art][q.id].profi]);
      const fremd = tiere.map(t => t.animal[feld]).find(x => !erlaubt.has(x));
      if (fremd) assert.equal(validWorldGameOrder([q.answers[q.correct], q.answers[1], fremd], q, pool, spiel), false, spiel + ' ' + q.id + ': ' + fremd);
    }
  }
});

test('nach einer gezogenen Falle nennt die Rückmeldung ein Tier, zu dem sie passt', () => {
  for (const [spiel, art, feld] of TIERSPIELE) for (const q of worldGameBank(spiel)) {
    const falle = TIER_FALLEN[art][q.id].profi[0], besitzer = tiere.filter(t => t.animal[feld] === falle).map(t => t.title);
    const text = worldGameWrongFeedback(spiel, q, falle);
    assert.ok(besitzer.some(name => text.includes(name)), spiel + ' ' + q.id + ': ' + text);
    // Die feste Schlussfrage („Pflanzen, andere Tiere oder beides?“) und die Tiernamen zählen nicht als verratene Lösung.
    const ohneFeste = text.replace(/Gesucht ist aber: .*$/u, '').replace(/Tier: [^.]*\./u, 'Tier: .');
    assert.equal(ohneFeste.includes(q.answers[q.correct]), false, spiel + ' ' + q.id + ': verrät die Lösung nicht');
    assert.ok(text.startsWith('Deine Antwort passt zu einem anderen Tier: '), spiel + ' ' + q.id + ': ' + text);
    assert.ok(text.includes('Gesucht ist aber: ' + thema(q.id).title + '.'), spiel + ' ' + q.id);
    // Beim Futter fragt Profi und Experte nach dem Weg ans Futter, Entdecker und alte Runden ohne Stufe nach der Futterart
    // (Tier-Fallen, Entscheidung 30.11.2026); beim Lebensraum gilt auf allen Stufen dieselbe Frage.
    const futter = 'Frisst dieses Tier Pflanzen, andere Tiere oder beides?', weg = 'Wie kommt dieses Tier an sein Futter?';
    const schluss = stufe => worldGameWrongFeedback(spiel, q, falle, stufe).split('. ').at(-1);
    if (spiel === 'food') {
      for (const stufe of ['entdecker', undefined]) assert.equal(schluss(stufe), futter, q.id + ' ' + stufe);
      for (const stufe of ['profi', 'experte']) assert.equal(schluss(stufe), weg, q.id + ' ' + stufe);
    } else for (const stufe of ['entdecker', 'profi', 'experte', undefined]) assert.equal(schluss(stufe), 'Wo findet dieses Tier Futter und Schutz?', q.id + ' ' + stufe);
  }
});

// Schritt 8.4: höchste geschaffte Stufe merken (E13), unsichtbar bis Teilschritt 5.
import { leseGeschafft, mitGeschafft } from '../app/world-game-runde.ts';

test('eine geschaffte Profi-Runde merkt sich das Datum, Entdecker und ein zweites Mal ändern nichts', () => {
  assert.deepEqual(mitGeschafft({}, 'entdecker', HEUTE), {}, 'Entdecker wird nicht gemerkt');
  assert.deepEqual(mitGeschafft({}, 'profi', HEUTE), { profi: HEUTE });
  assert.deepEqual(mitGeschafft({ profi: '2026-11-01' }, 'profi', HEUTE), { profi: '2026-11-01' }, 'das erste Datum bleibt');
  assert.deepEqual(mitGeschafft({ profi: '2026-11-01' }, 'experte', HEUTE), { profi: '2026-11-01', experte: HEUTE });
});

test('leseGeschafft nimmt nur gültige Einträge', () => {
  assert.deepEqual(leseGeschafft({ profi: '2026-11-01', experte: '2026-11-02' }), { profi: '2026-11-01', experte: '2026-11-02' });
  assert.deepEqual(leseGeschafft({ profi: '2026-11-01', entdecker: '2026-11-01', meister: '2026-11-01', experte: 'gestern' }), { profi: '2026-11-01' });
  for (const kaputt of [undefined, null, 'profi', [], 7]) assert.deepEqual(leseGeschafft(kaputt), {});
});

// Ratemuster (E9): Die richtige Antwort ist höchstens in 45 % der Aufgaben die einzige längste oder die einzige kürzeste.
// „Früher oder heute?“ hat statt dessen eigene Prüfungen (nächster Test): Seine Antworten sind feste Kategorien,
// „Heute“ ist nur zufällig das kürzeste Wort (Stufen-Prüfung Teil B, M1).
test('neue Runden haben kein Ratemuster „die längste“ oder „die kürzeste“', () => {
  for (const spiel of STUFEN_SPIELE.filter(s => s !== 'then-now')) for (const stufe of ['entdecker', 'profi']) {
    const pool = worldGameBank(spiel); let n = 0, lang = 0, kurz = 0;
    for (let seed = 0; seed < 150; seed++) {
      const r = runde(spiel, stufe, { zufall: zufallAus(seed) });
      for (const id of r.items) {
        const q = pool.find(q => q.id === id), L = r.orders[id].map(a => a.length), c = q.answers[q.correct].length, m = Math.max(...L), k = Math.min(...L);
        n++; if (c === m && L.filter(x => x === m).length === 1) lang++; if (c === k && L.filter(x => x === k).length === 1) kurz++;
      }
    }
    assert.ok(lang / n <= 0.45, spiel + ' ' + stufe + ': längste ' + (lang / n).toFixed(2));
    assert.ok(kurz / n <= 0.45, spiel + ' ' + stufe + ': kürzeste ' + (kurz / n).toFixed(2));
  }
});

// Stufen-Prüfung Teil B, M1: Bei „Früher oder heute?“ verrät die dritte Antwort nichts mehr.
test('„Früher oder heute?“: alle Aufgaben haben dieselben drei Antworten, Früher und Heute sind etwa gleich oft richtig', () => {
  const pool = worldGameBank('then-now').filter(q => q.id !== 'invention-compass-today'), texte = [...pool[0].answers].sort();
  for (const q of pool) assert.deepEqual([...q.answers].sort(), texte, q.id);
  const frueher = pool.filter(q => q.answers[q.correct] === 'Früher').length, heute = pool.filter(q => q.answers[q.correct] === 'Heute').length;
  assert.equal(frueher + heute, pool.length, 'die dritte Antwort ist nie richtig');
  assert.ok(Math.abs(frueher - heute) <= 2, 'Früher ' + frueher + ', Heute ' + heute);
});

// Personen-Rätsel (Endfassung 25.11.2026, Abschnitte 2 und 7): Gebiete und zwei Paarlisten statt fester Fallen.
const PERSONEN = CATALOG.filter(t => t.person).map(t => t.id);
const { gebiete: GEBIETE, nichtAufEntdecker: LISTE_B } = FALLEN.personen;
const gleichesGebiet = (a, b) => GEBIETE[a].some(g => GEBIETE[b].includes(g));
const inListeA = (a, b) => (FALLEN.ausschluss.people[a] ?? []).includes(b);
const inListeB = (a, b) => LISTE_B.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const personVon = titel => CATALOG.find(t => t.person && t.title === titel).id;

test('jede Person hat ein Gebiet, höchstens zwei; die Paarlisten nennen nur vorhandene Personen', () => {
  assert.deepEqual(Object.keys(GEBIETE).sort(), [...PERSONEN].sort(), 'jede Person genau ein Eintrag');
  const bekannt = ['natur', 'weltall', 'physik', 'rechnen', 'technik', 'schrift', 'medizin', 'gesellschaft'];
  for (const [id, g] of Object.entries(GEBIETE)) {
    assert.ok(g.length >= 1 && g.length <= 2 && new Set(g).size === g.length, id);
    assert.ok(g.every(x => bekannt.includes(x)), id + ': unbekanntes Gebiet');
  }
  for (const paar of LISTE_B) assert.ok(paar.length === 2 && paar[0] !== paar[1] && paar.every(id => PERSONEN.includes(id)), paar.join(' ↔ '));
  for (const [id, nicht] of Object.entries(FALLEN.ausschluss.people)) assert.ok(PERSONEN.includes(id) && nicht.every(x => PERSONEN.includes(x)), id);
});

test('Personen: genug Fallen je Stufe, und jede Person kommt auf Entdecker als Falle vor', () => {
  const alsFalle = new Set();
  for (const id of PERSONEN) {
    const { entdecker, gebiet, zeit } = personenFallen(id);
    assert.ok(entdecker.length >= 10, id + ': Entdecker-Fallen ' + entdecker.length);
    assert.ok(gebiet.length >= 1, id + ': mindestens eine Falle aus dem Gebiet');
    assert.ok(zeit.filter(x => !gebiet.includes(x)).length >= 1 || gebiet.length >= 3, id + ': Profi bekommt drei Fallen');
    assert.ok(entdecker.every(x => !gleichesGebiet(id, x) && !inListeA(id, x) && !inListeB(id, x)), id + ': Entdecker-Fallen aus anderen Gebieten');
    assert.ok(gebiet.every(x => gleichesGebiet(id, x) && !inListeA(id, x)), id + ': Gebiet-Fallen');
    for (const x of entdecker) alsFalle.add(x);
  }
  assert.deepEqual([...alsFalle].sort(), [...PERSONEN].sort());
});

test('Personen-Frage auf Entdecker: Satz 1 nur bei Entdecker-Fallen, alte gespeicherte Fallen behalten den ganzen Hinweis', () => {
  const pool = worldGameBank('people'), neu = rundenAntworten('people', 'entdecker', PERSONEN, zufallAus(3));
  let lang = 0;
  for (const q of pool) {
    assert.equal(worldGamePrompt('people', q, 'entdecker', neu[q.id]), worldGamePrompt('people', q, 'entdecker'), q.id + ': neue Runde zeigt Satz 1');
    assert.notEqual(worldGamePrompt('people', q, 'entdecker'), q.prompt, q.id + ': Satz 1 ist kürzer');
    for (const stufe of ['profi', 'experte']) assert.equal(worldGamePrompt('people', q, stufe, neu[q.id]), q.prompt);
    const alt = worldGamePrompt('people', q, 'entdecker', q.answers), falsch = q.answers.filter((_, i) => i !== q.correct).map(personVon);
    const nurEntdecker = falsch.every(x => personenFallen(q.id).entdecker.includes(x));
    assert.equal(alt, nurEntdecker ? worldGamePrompt('people', q, 'entdecker') : q.prompt, q.id + ': alte Fallen');
    if (!nurEntdecker) lang++;
    assert.equal(worldGamePrompt('people', q, 'entdecker', [q.answers[q.correct], 'Unbekannter Name']), q.prompt, q.id + ': fremder Name');
  }
  assert.ok(lang > 0, 'mindestens eine alte Aufgabe zeigt den ganzen Hinweis');
  for (const spiel of ['technology', 'animal-detective']) { const q = worldGameBank(spiel)[0]; assert.equal(worldGamePrompt(spiel, q, 'entdecker', q.answers), q.prompt); }
});

test('Personen-Runden: nie ein Paar aus Liste A, Liste B nie auf Entdecker, nie beide Benz; Profi mit Fallen aus dem (Erst-)Gebiet', () => {
  const pool = worldGameBank('people');
  for (let seed = 0; seed < 40; seed++) for (const stufe of ['entdecker', 'profi']) {
    const orders = rundenAntworten('people', stufe, PERSONEN, zufallAus(seed));
    for (const id of PERSONEN) {
      const order = orders[id], q = pool.find(q => q.id === id), fallen = order.filter(a => a !== q.answers[q.correct]).map(personVon);
      assert.equal(order.length, stufe === 'profi' ? 4 : 3, id + ' ' + stufe);
      assert.equal(new Set(order).size, order.length);
      assert.ok(fallen.every(x => !inListeA(id, x)), id + ' ' + stufe + ': Paar aus Liste A');
      assert.equal(fallen.filter(x => x.endsWith('_benz')).length + (id.endsWith('_benz') ? 1 : 0) > 1, false, id + ': beide Benz');
      assert.equal(validWorldGameOrder(order, q, pool, 'people'), true, id + ' ' + stufe + ': nach Neuladen gültig');
      if (stufe === 'entdecker') { assert.ok(fallen.every(x => !gleichesGebiet(id, x) && !inListeB(id, x)), id + ': Entdecker'); continue; }
      const { erst, gebiet, zeit } = personenFallen(id), ausGebiet = fallen.filter(x => gebiet.includes(x));
      assert.ok(erst.every(x => gebiet.includes(x)), id + ': Erstgebiet gehört zum Gebiet');
      assert.ok(ausGebiet.length >= Math.min(2, gebiet.length), id + ': Profi hat ' + ausGebiet.length + ' Fallen aus dem Gebiet');
      // Die erste Gebietsfalle kommt immer aus dem Erstgebiet (sonst gab es bei Franklin Runden ohne Physik-Falle).
      if (erst.length) assert.ok(fallen.some(x => erst.includes(x)), id + ': Profi hat eine Falle aus dem Erstgebiet');
      assert.ok(fallen.every(x => gebiet.includes(x) || zeit.includes(x)), id + ': Profi-Fallen aus Gebiet oder Zeit');
    }
  }
});
