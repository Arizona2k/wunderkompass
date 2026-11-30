// Ratemuster in den Tierspielen „Futter“ und „Lebensräume“ (Tier-Fallen, Entscheidung R3, R6 und R8 vom 30.11.2026;
// Vorausdenken des technik-pruefer, B2). Gezählt wird über alle Antwortsätze, die eine Runde ziehen kann: die richtige
// Antwort und 2 (Entdecker) bzw. 3 (Profi) Fallen aus der Liste des Tiers (world-game-runde.ts, tierAntworten).
// Profi zählt nur Tiere, die Profi auch spielt (ohne „Profi vorerst nicht“).
// Die Rechnung folgt den Messskripten des stufen-pruefer (docs/entwurf/2026-11-30-tier-fallen-skripte/stufen-messung/).
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';

const json = pfad => JSON.parse(readFileSync(new URL('../app/' + pfad, import.meta.url), 'utf8'));
const KATALOG = json('world-catalog.json');
const FALLEN = json('world-game-tier-fallen.json');
const FUTTERART = new Map(json('world-game-food-data.json').entries.map(e => [e.id, e.comparison]));
const WOHNART = new Map(json('world-game-habitat-data.json').entries.map(e => [e.id, e.comparison]));
const TIERE = KATALOG.filter(k => k.animal);
const ART = {nahrung: {feld: 'diet', aus: 'nahrung'}, lebensraum: {feld: 'habitat', aus: 'lebensraum'}};

const teilmengen = (liste, k) => {
  const aus = [];
  const weiter = (bisher, ab) => { if (bisher.length === k) { aus.push(bisher); return; } for (let i = ab; i < liste.length; i++) weiter([...bisher, liste[i]], i + 1); };
  weiter([], 0);
  return aus;
};
const gespielt = (art, stufe) => {
  const aus = new Set(stufe === 'profi' ? FALLEN.profiVorerstNicht?.[ART[art].aus] ?? [] : []);
  return TIERE.filter(t => !aus.has(t.id));
};

// Anteil der Antwortsätze, in denen die richtige Antwort als einzige die längste bzw. die kürzeste ist, gemittelt über die Tiere.
export function laengenMuster(art, stufe) {
  const k = stufe === 'profi' ? 3 : 2, tiere = gespielt(art, stufe), immer = [];
  let laengste = 0, kuerzeste = 0;
  for (const t of tiere) {
    const richtig = t.animal[ART[art].feld], saetze = teilmengen(FALLEN[art][t.id][stufe], k);
    let l = 0, ku = 0;
    for (const fallen of saetze) {
      const n = [richtig, ...fallen].map(x => x.length), max = Math.max(...n), min = Math.min(...n);
      if (richtig.length === max && n.filter(x => x === max).length === 1) l++;
      if (richtig.length === min && n.filter(x => x === min).length === 1) ku++;
    }
    laengste += l / saetze.length; kuerzeste += ku / saetze.length;
    if (l === saetze.length || ku === saetze.length) immer.push(t.id);
  }
  return {laengste: laengste / tiere.length, kuerzeste: kuerzeste / tiere.length, immer: immer.sort()};
}

// Eine Futter-Falle ist „ohne Fachwissen weg“, wenn jedes Tier mit diesem Text eine andere Futterart hat (Pflanzen, Tiere,
// beides, je nach Alter) oder wenn das gefragte Tier an Land lebt und jedes dieser Tiere im Wasser.
const besitzer = (art, text) => TIERE.filter(t => t.animal[ART[art].feld] === text);
const andereFutterart = (tier, text) => besitzer('nahrung', text).every(o => FUTTERART.get(o.id) !== FUTTERART.get(tier.id));
const nurWasser = (tier, text) => WOHNART.get(tier.id) === 'land' && besitzer('nahrung', text).every(o => WOHNART.get(o.id) === 'water');
const weg = (tier, text) => andereFutterart(tier, text) || nurWasser(tier, text);

export function ohneFachwissen() {
  const tiere = gespielt('nahrung', 'profi');
  return tiere.reduce((summe, t) => { const s = teilmengen(FALLEN.nahrung[t.id].profi, 3); return summe + s.filter(f => f.every(x => weg(t, x))).length / s.length; }, 0) / tiere.length;
}

// Wie viele gespielte Profi-Listen jeden Fallentext enthalten.
export function vorrat(art) {
  const zaehler = new Map();
  for (const t of gespielt(art, 'profi')) for (const x of FALLEN[art][t.id].profi) zaehler.set(x, (zaehler.get(x) ?? 0) + 1);
  return zaehler;
}

// Je Spiel und Stufe ein eigener Test: Ein roter Fall verdeckt so die anderen nicht (Vorschlag karten-autor, Entwurf 2, Paket C).
// Zufall: bei vier Antworten (Profi) 25 %, bei drei (Entdecker) 33 %. Entdecker hat etwas Spielraum (heute 35 und 38 %).
for (const [stufe, grenze] of [['profi', 0.25], ['entdecker', 0.4]]) for (const art of Object.keys(ART)) {
  test(`Tier-Fallen ${art} ${stufe}: die richtige Antwort ist nicht öfter die längste oder kürzeste als durch Zufall`, () => {
    const m = laengenMuster(art, stufe);
    assert.ok(m.laengste <= grenze, `${art} ${stufe}: richtige Antwort in ${(100 * m.laengste).toFixed(1)} % die einzige längste`);
    assert.ok(m.kuerzeste <= grenze, `${art} ${stufe}: richtige Antwort in ${(100 * m.kuerzeste).toFixed(1)} % die einzige kürzeste`);
  });
}

test('Tier-Fallen: Profi ist ohne Fachwissen nicht leichter als vor der Überarbeitung (R8)', () => {
  // Heute 0,0 % (test-live vorher 18,1 %, Zwischenstand 21,8 %; Schlussprüfung Tier-PR, 30.11.2026). Die Grenze 5 % lässt
  // Raum für einzelne Fälle, fängt aber einen Rückfall. Wer Fallen ändert, darf den Wert nicht über die Grenze heben.
  const anteil = ohneFachwissen();
  assert.ok(anteil <= 0.05, `Profi-Futter: ${(100 * anteil).toFixed(1)} % der Aufgaben ohne Fachwissen lösbar`);
});

test('Tier-Fallen: Profi-Futter-Fallen gehören meist zur Futterart der richtigen Antwort (R3)', () => {
  for (const t of gespielt('nahrung', 'profi')) {
    const liste = FALLEN.nahrung[t.id].profi;
    const gleich = liste.filter(x => !andereFutterart(t, x)).length;
    assert.ok(gleich * 3 >= liste.length * 2, `${t.id}: nur ${gleich} von ${liste.length} Fallen mit derselben Futterart`);
    assert.ok(liste.filter(x => !andereFutterart(t, x) && nurWasser(t, x)).length <= 1, `${t.id}: mehr als eine Falle nur von Wassertieren`);
  }
});
