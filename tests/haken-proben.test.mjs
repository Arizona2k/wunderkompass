// Haken-Proben (Werkzeug-PR E, Vorausdenken nach A2, Vorschlag 1; BACKLOG Idee 2): Die Fälle aus tests/haken/faelle.mjs
// laufen im selben Prozess, mit derselben Fehlerbehandlung wie als Haken (hakenPruefen):
//   - jeder Grundfall jedes Bash-Wächters in jeder Umschreibung aus tests/haken/umschreibungen.mjs,
//   - Push- und Beleg-Wächter in jedem Git-Umfeld (Wurzel, Unterordner, Nebenordner, Symlink, -C, --git-dir, GIT_*).
// Bekannte Lücken stehen mit Grund und Plan in faelle.mjs. Schließt sich eine, wird der Test rot, damit der Eintrag
// fällt. Denselben Satz gegen einen alten Stand der Haken (als Programm) lässt scripts/haken-vergleich.mjs laufen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { hakenPruefen } from '../.claude/hooks/befehl-teile.mjs';
import { haken as beleg } from '../.claude/hooks/beleg-waechter.mjs';
import { haken as lang } from '../.claude/hooks/lange-pruefung.mjs';
import { haken as prozess } from '../.claude/hooks/prozess-waechter.mjs';
import { haken as push } from '../.claude/hooks/push-waechter.mjs';
import { haken as text } from '../.claude/hooks/text-waechter.mjs';
import { GIT_LUECKEN, GIT_STRENG, gitFaelle, LUECKEN, STRENG, umschreibungsFaelle } from './haken/faelle.mjs';
import { umfeldAnlegen } from './haken/umfeld.mjs';
import { UMSCHREIBUNGEN } from './haken/umschreibungen.mjs';

const HAKEN = {
  'beleg-waechter.mjs': beleg, 'lange-pruefung.mjs': lang, 'prozess-waechter.mjs': prozess, 'push-waechter.mjs': push, 'text-waechter.mjs': text,
};

async function probe(t, faelle, eintraege) {
  const u = umfeldAnlegen();
  t.after(() => u.weg());
  const liste = faelle(u);
  const falsch = [];
  const geschlossen = [];
  for (const fall of liste) {
    u.zuruecksetzen();
    const eingabe = { tool_input: { command: fall.befehl, ...fall.extra }, cwd: fall.cwd };
    const { exit = 0, stdout = '', stderr = '' } = await hakenPruefen(HAKEN[fall.haken], eingabe, u.umgebung(fall.umgebung));
    if (fall.luecke && exit === fall.soll) geschlossen.push(`${fall.name} (${fall.luecke})`);
    if (!fall.luecke && exit !== fall.soll) falsch.push(`${fall.name}: soll ${fall.soll}, ist ${exit}; ${JSON.stringify(fall.befehl)}; ${`${stderr}${stdout}`.split('\n')[0]}`);
  }
  assert.deepEqual(falsch, [], 'Haken entscheidet anders als gewollt');
  assert.deepEqual(geschlossen, [], 'Lücke geschlossen: Eintrag in tests/haken/faelle.mjs streichen');
  // Kein Eintrag ohne Fall: Ein Tippfehler im Schlüssel ließe die Lücke sonst unbemerkt offen.
  const benutzt = new Set(liste.map(fall => fall.schluessel));
  assert.deepEqual(Object.keys(eintraege).filter(schluessel => !benutzt.has(schluessel)), [], 'Eintrag ohne passenden Fall');
  return liste;
}

test('Haken-Proben: jeder Grundfall jedes Bash-Wächters in jeder Umschreibung', async t => {
  const liste = await probe(t, umschreibungsFaelle, { ...LUECKEN, ...STRENG });
  assert.equal(new Set(UMSCHREIBUNGEN.map(([art]) => art)).size, UMSCHREIBUNGEN.length, 'jede Art einmal');
  assert.ok(liste.length > 500, `${liste.length} Fälle`);
});

test('Haken-Proben: Push- und Beleg-Wächter in jedem Git-Umfeld', async t => {
  const liste = await probe(t, gitFaelle, { ...GIT_LUECKEN, ...GIT_STRENG });
  assert.ok(liste.filter(fall => fall.soll === 2 && !fall.luecke).length >= 40, 'genug „soll anhalten“-Fälle ohne Lücke');
});
