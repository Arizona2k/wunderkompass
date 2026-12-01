import { test } from 'node:test';
import assert from 'node:assert/strict';
import CATALOG from '../app/world-catalog.json' with { type: 'json' };
import FUTTER from '../app/world-game-food-data.json' with { type: 'json' };
import TIER_FALLEN from '../app/world-game-tier-fallen.json' with { type: 'json' };
import NIE_ALS_FALLE from './fixtures/nie-als-falle.json' with { type: 'json' };
import { worldGameHint } from '../app/world-game-support.mjs';

// Tierspiel „Wer frisst was?“ auf Profi (Fleisch-Paket 2, Entscheidungen 3: E7, E9, E10, G9).
const tiere = CATALOG.filter(t => t.animal);
const tier = id => tiere.find(t => t.id === id);
const futterart = new Map(FUTTER.entries.map(r => [r.id, r.comparison]));
const nahrung = TIER_FALLEN.nahrung;
const vorerstNicht = new Set(TIER_FALLEN.profiVorerstNicht.nahrung);
const gespieltAufProfi = tiere.filter(t => !vorerstNicht.has(t.id));

test('E7: genug Tiere auf Profi, mindestens zwei Futterarten mit je vier Tieren', () => {
  assert.deepEqual([...futterart.keys()].sort(), tiere.map(t => t.id).sort(), 'jedes Tier hat eine Futterart');
  assert.ok(gespieltAufProfi.length >= 16, 'Profi spielt nur ' + gespieltAufProfi.length + ' Tiere');
  const jeArt = {};
  for (const t of gespieltAufProfi) jeArt[futterart.get(t.id)] = (jeArt[futterart.get(t.id)] ?? 0) + 1;
  const breit = Object.entries(jeArt).filter(([, n]) => n >= 4);
  assert.ok(breit.length >= 2, 'Futterarten mit mindestens vier Profi-Tieren: ' + JSON.stringify(jeArt));
});

// E9 „Tipp-Echo“: Ein Wortstamm aus dem Tipp (erste 6 Buchstaben jedes Worts ab 5 Buchstaben) darf in der richtigen
// Antwort nur am Wortanfang stehen, wenn er auch in einer Falle derselben Liste steht. Sonst zeigt der Tipp auf die Lösung.
// Stoppwörter: „tier“ und „tiere“ meinen das fressende Tier und stehen in jeder Frage (sonst 9 Fehltreffer aus hints.food).
// Teilwörter zählen nicht („tiere“ in „Meerestiere“).
const STOPP = new Set(['tier', 'tiere']);
const woerter = text => text.toLowerCase().match(/[\p{L}]+/gu) ?? [];
const staemme = tipp => [...new Set(woerter(tipp).filter(w => w.length >= 5 && !STOPP.has(w)).map(w => w.slice(0, 6)))];
const amWortanfang = (text, stamm) => woerter(text).some(w => w.startsWith(stamm));
// Ausnahmen mit Grund, Schlüssel „Tier|Stufe|Stamm“. Zurzeit keine.
const ECHO_AUSNAHMEN = {};
const echoFunde = () => {
  const funde = [];
  for (const t of tiere) for (const stufe of ['entdecker', 'profi']) {
    const tipp = worldGameHint('food', { id: t.id }, stufe), liste = nahrung[t.id][stufe], richtig = t.animal.diet;
    for (const stamm of staemme(tipp))
      if (amWortanfang(richtig, stamm) && !liste.some(f => amWortanfang(f, stamm))) funde.push(t.id + '|' + stufe + '|' + stamm);
  }
  return funde;
};

test('E9: kein Futter-Tipp spiegelt die richtige Antwort (Tipp-Echo)', () => {
  const funde = echoFunde();
  assert.deepEqual(funde.filter(f => !ECHO_AUSNAHMEN[f]), [], 'Tipp spiegelt die Antwort');
  assert.deepEqual(Object.keys(ECHO_AUSNAHMEN).filter(f => !funde.includes(f)), [], 'Ausnahme ohne Fund, streichen');
  // Gegenprobe: Hieße der Pflanzen-Tipp „Was für Pflanzen …“, schlüge er bei Elefant und Känguru („Pflanzen“) an.
  const stamm = staemme('Was für Pflanzen wachsen dort?');
  assert.ok(stamm.includes('pflanz'));
  assert.ok(amWortanfang(tier('animal-african-savanna-elephant').animal.diet, 'pflanz'));
  assert.ok(!amWortanfang('Kleine Meerestiere', 'tiere'), 'Teilwörter zählen nicht');
});

test('E9: Profi-Tipp je Futterart für Pflanzen- und Mischfresser, sonst der Größen-Tipp', () => {
  const groesse = worldGameHint('food', { id: 'animal-lion' }, 'entdecker');
  for (const t of tiere) {
    const art = futterart.get(t.id), profi = worldGameHint('food', { id: t.id }, 'profi');
    assert.equal(worldGameHint('food', { id: t.id }, 'entdecker'), groesse, t.id + ': Entdecker behält den Größen-Tipp');
    assert.equal(worldGameHint('food', { id: t.id }, 'experte'), profi, t.id + ': Experte spielt Profi');
    if (art === 'plant' || art === 'mixed') assert.notEqual(profi, groesse, t.id + ': eigener Tipp für ' + art);
    else assert.equal(profi, groesse, t.id + ': Tierfresser und Monarchfalter behalten den Größen-Tipp');
  }
});

// E10 Paarliste: Jede Pflanzen-Falle (Futtertext eines Pflanzenfressers) bei einem Pflanzenfresser, der Profi spielt,
// braucht einen geprüften Grund, warum sie falsch ist. Eine Erdteil-Regel reicht nicht: Bambus und Akazien wachsen auf
// vier Erdteilen (Faktenprüfung 3). Die Gründe prüft der fakten-pruefer beim Einbau, nicht dieser Test.
// Gründe: erdteil (wächst dort nicht wild), lebensraum (wächst nicht dort, wo das Tier lebt, oder das Tier frisst dort
// anderes), pflanzenteil (das Tier frisst einen anderen Teil), ausnahme (Restrisiko mit Quelle und Nummer der Entscheidung).
const PAARE = {
  'animal-giraffe|Bambus': ['lebensraum', 'Bambus wächst in Afrika vor allem in Bergwäldern; die Giraffe frisst in der Savanne laut SDZ Blätter von Bäumen und Sträuchern wie Akazien, keinen Bambus.'],
  'animal-giraffe|Eukalyptusblätter': ['erdteil', 'Eukalyptus ist in Australien und auf Inseln Südostasiens heimisch, in Afrika nur gepflanzt (PROSEA). Restrisiko gepflanzte Bäume: Nr. 32.'],
  'animal-giraffe|Rinde von Birke und Ahorn': ['erdteil', 'Birke und Ahorn wachsen auf der Nordhalbkugel, nicht in der afrikanischen Savanne (Trees and Shrubs Online).'],
  'animal-giant-panda|Akazienblätter': ['lebensraum', 'Akazien wachsen in Asien in warmen, trockenen Gegenden; der Panda lebt in kühlen Bergwäldern Chinas und frisst fast nur Bambus (Kartenquellen). Restrisiko: Nr. 32.'],
  'animal-giant-panda|Eukalyptusblätter': ['erdteil', 'Eukalyptus ist nicht in China heimisch, dort steht er nur in Plantagen (PROSEA). Restrisiko Plantagen: Nr. 32.'],
  'animal-giant-panda|Nektar und Pollen': ['pflanzenteil', 'Der Panda frisst Halme, Blätter und Sprosse vom Bambus, keine Blüten.'],
  'animal-koala|Bambus': ['lebensraum', 'Die wenigen heimischen Bambusarten Australiens wachsen im tropischen Norden; der Koala frisst laut SDZ fast nur Eukalyptusblätter.'],
  'animal-koala|Rinde von Birke und Ahorn': ['erdteil', 'Birke und Ahorn wachsen auf der Nordhalbkugel, nicht in Australien (Trees and Shrubs Online).'],
  'animal-koala|Akazienblätter': ['ausnahme', 'Als Hauptfutter sicher falsch, als Spurenfutter nicht ausgeschlossen.', 'Sullivan et al. 2003 (doi 10.1071/WR00032): über 90 % fünf Eukalyptusarten, auch im Akazienland; Melzer et al. 2014', 'Nr. 32'],
  'animal-honey-bee|Bambus': ['pflanzenteil', 'Die Honigbiene holt Nektar und Pollen aus Blüten; Halme und Blätter frisst sie nicht.'],
  'animal-honey-bee|Eukalyptusblätter': ['pflanzenteil', 'Bienen besuchen Eukalyptusblüten, Blätter fressen sie nicht.'],
  'animal-honey-bee|Akazienblätter': ['pflanzenteil', 'Bienen besuchen Akazienblüten, Blätter fressen sie nicht.'],
  'animal-north-american-beaver|Nektar und Pollen': ['pflanzenteil', 'Der Biber frisst Rinde, Zweige, Blätter und Wasserpflanzen, keinen Nektar und keinen Pollen (ADW, Smithsonian).'],
  'animal-north-american-beaver|Eukalyptusblätter': ['erdteil', 'Eukalyptus ist in Nordamerika nicht heimisch, in Kalifornien nur gepflanzt (PROSEA). Restrisiko: Nr. 32.'],
  'animal-north-american-beaver|Akazienblätter': ['lebensraum', 'Akazien wachsen in Nordamerika nur im trockenen Süden; der Biber frisst laut Kartenquellen Pappel, Espe, Weide, Birke und Ahorn. Die Robinie („Akazie“ im Volksmund) ist im Osten heimisch. Restrisiko: Nr. 32.']
};
const GRUENDE = new Set(['erdteil', 'lebensraum', 'pflanzenteil', 'ausnahme']);
const pflanzenTexte = new Set(tiere.filter(t => futterart.get(t.id) === 'plant').map(t => t.animal.diet));
const profiPaare = () => gespieltAufProfi.filter(t => futterart.get(t.id) === 'plant')
  .flatMap(t => nahrung[t.id].profi.filter(f => pflanzenTexte.has(f)).map(f => t.id + '|' + f));

test('E10: jede Pflanzen-Falle bei einem Profi-Pflanzenfresser steht mit Grund in der Paarliste', () => {
  const paare = profiPaare();
  assert.deepEqual(paare.filter(p => !PAARE[p]), [], 'Paar ohne geprüften Grund (neue Falle oder Rückkehr auf Profi)');
  assert.deepEqual(Object.keys(PAARE).filter(p => !paare.includes(p)), [], 'Eintrag gehört zu keinem Paar mehr, streichen');
  for (const [paar, [grund, satz, quelle, nr]] of Object.entries(PAARE)) {
    assert.ok(GRUENDE.has(grund), paar + ': unbekannter Grund ' + grund);
    assert.ok(satz?.length > 20, paar + ': kurzer Satz fehlt');
    if (grund === 'ausnahme') assert.ok(quelle && /^Nr\. \d+$/.test(nr ?? ''), paar + ': Ausnahme braucht Quelle und Nummer der Entscheidung');
  }
  // Gegenprobe: Käme „Bambus“ in die Profi-Liste des Bibers, fehlte ein Eintrag.
  assert.ok(pflanzenTexte.has('Bambus') && !PAARE['animal-north-american-beaver|Bambus']);
});

// G9 „Nie als Falle“: Kein Fallentext eines Tiers enthält ein Wort seiner Liste, auf keiner Stufe, auch nicht auf
// „Profi vorerst nicht“. So kommt eine abgelehnte Falle nicht still wieder (Krill beim Papageitaucher kam dreimal).
const FALLEN_ART = { food: 'nahrung', habitats: 'lebensraum' };
const verboten = (eintrag, falle) => {
  const f = falle.toLowerCase();
  return f.includes(eintrag.wort.toLowerCase()) && !(eintrag.ausser && f.includes(eintrag.ausser.toLowerCase()));
};
const nieFunde = fallen => {
  const funde = [];
  for (const [spiel, jeTier] of Object.entries(NIE_ALS_FALLE).filter(([k]) => !k.startsWith('_')))
    for (const [id, eintraege] of Object.entries(jeTier))
      for (const [stufe, liste] of Object.entries(fallen[FALLEN_ART[spiel]][id]))
        for (const falle of liste) for (const e of eintraege) if (verboten(e, falle)) funde.push(`${spiel} ${id} ${stufe}: „${falle}“ (${e.wort})`);
  return funde;
};

test('G9: keine Falle enthält ein Wort aus „Nie als Falle“', () => {
  for (const [spiel, jeTier] of Object.entries(NIE_ALS_FALLE).filter(([k]) => !k.startsWith('_'))) {
    assert.ok(FALLEN_ART[spiel], 'unbekanntes Spiel ' + spiel);
    for (const [id, eintraege] of Object.entries(jeTier)) {
      assert.ok(tier(id), spiel + ': unbekanntes Tier ' + id);
      for (const e of eintraege) assert.ok(e.wort && e.beleg, spiel + ' ' + id + ': Wort und Beleg');
      assert.equal(new Set(eintraege.map(e => e.wort)).size, eintraege.length, spiel + ' ' + id + ': kein Wort doppelt');
    }
  }
  assert.deepEqual(nieFunde(TIER_FALLEN), []);
  // Gegenprobe: „Fast nur Krill“ beim Papageitaucher (Entwurf 3) macht den Test rot, „Vor allem kleine Fische“ beim Eisbär nicht.
  const probe = structuredClone(TIER_FALLEN);
  probe.nahrung['animal-atlantic-puffin'].profi.push('Fast nur Krill');
  assert.deepEqual(nieFunde(probe), ['food animal-atlantic-puffin profi: „Fast nur Krill“ (krill)']);
  assert.ok(probe.nahrung['animal-polar-bear'].profi.includes('Vor allem kleine Fische'));
});
