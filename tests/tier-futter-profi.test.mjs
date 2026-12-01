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

// Sperrklinke (Technik-Prüfung, Vorausdenken Fleisch 2, B2): „Profi vorerst nicht“ darf nur schrumpfen, damit kein Tier
// still von Profi zurückfällt. Kommt ein Tier zurück auf Profi, die Grenze senken und es in SPIELT_PROFI eintragen. Muss ein
// Tier neu pausieren, steht es mit Grund in PAUSE_MIT_GRUND und zählt nicht mit. SPIELT_PROFI fängt auch einen Tausch
// (eins zurück, eins neu), den die Zahl allein nicht sieht (Schlussprüfung Fleisch 2, V-C).
const VORERST_NICHT_GRENZE = 26;
const SPIELT_PROFI = [
  'animal-lion', 'animal-cheetah', 'animal-bengal-tiger', 'animal-giraffe', 'animal-giant-panda', 'animal-polar-bear',
  'animal-blue-whale', 'animal-koala', 'animal-jaguar', 'animal-honey-bee', 'animal-whale-shark', 'animal-white-tailed-eagle',
  'animal-short-beaked-echidna', 'animal-north-american-beaver', 'animal-walrus', 'animal-barn-owl', 'animal-kingfisher',
  'animal-atlantic-puffin', 'animal-common-chameleon', 'animal-fire-salamander', 'animal-european-lobster'
];
const PAUSE_MIT_GRUND = { 'animal-platypus': 'Fleisch-Paket 2, Entscheidungen 3 (Weg 1): pausiert, bis es eine genauere Antwort gibt' };

test('E7: Sperrklinke für „Profi vorerst nicht“', () => {
  assert.deepEqual(Object.keys(PAUSE_MIT_GRUND).filter(id => !vorerstNicht.has(id)), [], 'spielt wieder Profi, aus PAUSE_MIT_GRUND streichen');
  const ohneGrund = [...vorerstNicht].filter(id => !PAUSE_MIT_GRUND[id]).length;
  assert.ok(ohneGrund <= VORERST_NICHT_GRENZE, 'neu pausierende Tiere nur mit Grund in PAUSE_MIT_GRUND');
  assert.ok(ohneGrund >= VORERST_NICHT_GRENZE, 'Tier zurück auf Profi: VORERST_NICHT_GRENZE auf ' + ohneGrund + ' senken');
  assert.deepEqual(SPIELT_PROFI.filter(id => vorerstNicht.has(id) && !PAUSE_MIT_GRUND[id]), [], 'fällt still von Profi zurück');
  assert.deepEqual(gespieltAufProfi.map(t => t.id).filter(id => !SPIELT_PROFI.includes(id)), [], 'neu auf Profi: in SPIELT_PROFI eintragen');
});

test('E7: genug Tiere auf Profi, mindestens zwei Futterarten mit je vier Tieren', () => {
  assert.deepEqual([...futterart.keys()].sort(), tiere.map(t => t.id).sort(), 'jedes Tier hat eine Futterart');
  assert.ok(gespieltAufProfi.length >= 16, 'Profi spielt nur ' + gespieltAufProfi.length + ' Tiere');
  const jeArt = {};
  for (const t of gespieltAufProfi) jeArt[futterart.get(t.id)] = (jeArt[futterart.get(t.id)] ?? 0) + 1;
  const breit = Object.entries(jeArt).filter(([, n]) => n >= 4);
  assert.ok(breit.length >= 2, 'Futterarten mit mindestens vier Profi-Tieren: ' + JSON.stringify(jeArt));
});

// E9 „Tipp-Echo“: Ein Wortstamm aus dem Tipp (erste 6 Buchstaben jedes Worts ab 5 Buchstaben) darf in der richtigen
// Antwort nur am Wortanfang stehen, wenn ihn in jeder möglichen Runde auch eine gezogene Falle trägt. Sonst zeigt der Tipp
// auf die Lösung. Gezogen werden 2 (Entdecker) bzw. 3 (Profi) Fallen aus der Liste; gedeckt ist der Stamm also erst ab
// (Listenlänge − gezogene + 1) Fallen mit dem Stamm (Code-Prüfung beim Einbau, K3: „eine Falle“ reichte nicht).
// Stoppwörter: „tier“ und „tiere“ meinen das fressende Tier und stehen in jeder Frage (sonst 9 Fehltreffer aus hints.food).
// Teilwörter zählen nicht („tiere“ in „Meerestiere“).
const STOPP = new Set(['tier', 'tiere']);
const woerter = text => text.toLowerCase().match(/[\p{L}]+/gu) ?? [];
const staemme = tipp => [...new Set(woerter(tipp).filter(w => w.length >= 5 && !STOPP.has(w)).map(w => w.slice(0, 6)))];
const amWortanfang = (text, stamm) => woerter(text).some(w => w.startsWith(stamm));
// Ausnahmen mit Grund, Schlüssel „Tier|Stufe|Stamm“. Zurzeit keine.
const ECHO_AUSNAHMEN = {};
const GEZOGEN = { entdecker: 2, profi: 3 };
const gedeckt = (liste, stamm, stufe) => liste.filter(f => amWortanfang(f, stamm)).length >= liste.length - GEZOGEN[stufe] + 1;
const echoFunde = () => {
  const funde = [];
  for (const t of tiere) for (const stufe of ['entdecker', 'profi']) {
    const tipp = worldGameHint('food', { id: t.id }, stufe), liste = nahrung[t.id][stufe], richtig = t.animal.diet;
    for (const stamm of staemme(tipp))
      if (amWortanfang(richtig, stamm) && !gedeckt(liste, stamm, stufe)) funde.push(t.id + '|' + stufe + '|' + stamm);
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
  // Gegenprobe zur Deckung: Bei vier Profi-Fallen reicht eine Falle mit dem Stamm nicht, zwei reichen.
  assert.ok(!gedeckt(['Pflanzen', 'Bambus', 'Krill', 'Fisch'], 'pflanz', 'profi'));
  assert.ok(gedeckt(['Pflanzen', 'Pflanzensaft', 'Krill', 'Fisch'], 'pflanz', 'profi'));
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
// Sätze und Gründe nach der Fakten-Prüfung beim Einbau (docs/entwurf/2026-12-01-fleisch-paket-2-einbau-fakten.md).
const PAARE = {
  'animal-giraffe|Bambus': ['ausnahme', 'Savannen-Bambus wächst auch in Afrikas Baumsavannen (PROTA). Die Giraffe frisst vor allem Akazienblätter; Bambus ist ein Gras, und Gras frisst sie selten (SDZG).', 'PROTA (Oxytenanthera abyssinica); SDZG „Rarely eat grass“; kein Fraßbeleg gefunden', 'Nr. 32'],
  'animal-giraffe|Eukalyptusblätter': ['erdteil', 'Eukalyptus ist in Australien und auf Inseln Südostasiens heimisch, in Afrika nur gepflanzt (PROSEA). Restrisiko gepflanzte Bäume: Nr. 32.'],
  'animal-giraffe|Rinde von Birke und Ahorn': ['erdteil', 'Birke und Ahorn wachsen wild auf der Nordhalbkugel, nicht in der afrikanischen Savanne (Trees and Shrubs Online). Restrisiko Zoo-Futter: Nr. 32.'],
  'animal-giant-panda|Akazienblätter': ['lebensraum', 'Wilde Akazien wachsen in Westchina vor allem in heißen, trockenen Flusstälern (GBIF); der Panda lebt höher in kühlen Bambuswäldern und frisst zu 99 % Bambus (WWF). Restrisiko: Nr. 32.'],
  'animal-giant-panda|Eukalyptusblätter': ['erdteil', 'Eukalyptus ist nicht in China heimisch, dort steht er nur in Plantagen (PROSEA). Restrisiko Plantagen: Nr. 32.'],
  'animal-giant-panda|Nektar und Pollen': ['pflanzenteil', 'Der Panda frisst Halme, Blätter und Sprosse vom Bambus, selten andere Pflanzenteile, aber keinen Nektar und keinen Pollen (WWF DE, SDZG).'],
  'animal-koala|Bambus': ['lebensraum', 'Australiens wenige heimische Bambusarten wachsen im Norden im Regenwald (RFK, ALA); der Koala lebt in Eukalyptuswäldern und frisst laut SDZ nur Eukalyptusblätter.'],
  'animal-koala|Rinde von Birke und Ahorn': ['erdteil', 'Birke und Ahorn wachsen auf der Nordhalbkugel, nicht in Australien (Trees and Shrubs Online).'],
  'animal-koala|Akazienblätter': ['ausnahme', 'Als Hauptfutter sicher falsch, als Spurenfutter nicht ausgeschlossen.', 'Sullivan et al. 2003 (doi 10.1071/WR00032): über 90 % fünf Eukalyptusarten, auch im Akazienland; Melzer et al. 2014', 'Nr. 32'],
  'animal-honey-bee|Bambus': ['pflanzenteil', 'Die Honigbiene holt Nektar und Pollen aus Blüten; Halme und Blätter frisst sie nicht.'],
  'animal-honey-bee|Eukalyptusblätter': ['pflanzenteil', 'Bienen besuchen Eukalyptusblüten, Blätter fressen sie nicht.'],
  'animal-honey-bee|Akazienblätter': ['pflanzenteil', 'Bienen holen an Akazien Pollen und etwas Nektar, die Blätter selbst fressen sie nicht (PlantNET NSW).'],
  'animal-north-american-beaver|Nektar und Pollen': ['pflanzenteil', 'Der Biber frisst Rinde, Zweige, Blätter und Wasserpflanzen, keinen Nektar und keinen Pollen (ADW, Smithsonian).'],
  'animal-north-american-beaver|Eukalyptusblätter': ['erdteil', 'Eukalyptus ist in Nordamerika nicht heimisch, in Kalifornien nur gepflanzt (USDA PLANTS). Restrisiko: Nr. 32.'],
  'animal-north-american-beaver|Akazienblätter': ['ausnahme', 'Akazien wachsen in Nordamerika nur im Süden (GBIF, USDA); der Biber frisst laut Kartenquellen vor allem Pappel, Espe, Weide, Birke und Ahorn. Die Robinie („Akazie“) ist im Osten heimisch.', 'GBIF, USDA PLANTS; kein Fraßbeleg gefunden', 'Nr. 32']
};
const GRUENDE = new Set(['erdteil', 'lebensraum', 'pflanzenteil', 'ausnahme']);
// Pflanzentexte sind auch die Antworten der Mischfresser und der Tiere mit Futterwechsel, denn auch sie nennen Pflanzen
// (Schlussprüfung Fleisch 2, V-E; Werte von `comparison` in app/world-game-food-data.json).
const MIT_PFLANZEN = new Set(['plant', 'mixed', 'stages']);
const pflanzenTexte = new Set(tiere.filter(t => MIT_PFLANZEN.has(futterart.get(t.id))).map(t => t.animal.diet));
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
  // „Die Liste wächst nur“ (_zweck): Fällt ein Eintrag mit Quelle weg, die Grenze hier senken und den Bericht nennen
  // (Schlussprüfung Fleisch 2, V-D).
  const tiereMitListe = Object.keys(NIE_ALS_FALLE.food).length, eintraege = Object.values(NIE_ALS_FALLE.food).flat().length;
  assert.ok(tiereMitListe >= 15 && eintraege >= 94, `die Liste wächst nur: ${tiereMitListe} Tiere, ${eintraege} Einträge`);
  assert.deepEqual(nieFunde(TIER_FALLEN), []);
  // Gegenprobe: „Fast nur Krill“ beim Papageitaucher (Entwurf 3) macht den Test rot, „Vor allem kleine Fische“ beim Eisbär nicht.
  const probe = structuredClone(TIER_FALLEN);
  probe.nahrung['animal-atlantic-puffin'].profi.push('Fast nur Krill');
  assert.deepEqual(nieFunde(probe), ['food animal-atlantic-puffin profi: „Fast nur Krill“ (krill)']);
  assert.ok(probe.nahrung['animal-polar-bear'].profi.includes('Vor allem kleine Fische'));
});
