import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import test from 'node:test';
import {ungeschuetzteHover} from '../scripts/hover-pruefung.mjs';

// Hover nur mit Maus (scripts/hover-pruefung.mjs). Das fertige CSS prüft `pnpm run build`; hier die Regel selbst und die Quellen.
test('Hover-Prüfung erkennt geschützte und ungeschützte Regeln', () => {
  const selektoren = css => ungeschuetzteHover(css).map(fund => fund.selektor);
  assert.deepEqual(selektoren('.a:hover{color:red}'), ['.a:hover']);
  assert.deepEqual(selektoren('@media (hover: hover){.a:hover{color:red}}'), []);
  assert.deepEqual(selektoren('@media(hover:hover){.a:hover{color:red}}'), []);
  assert.deepEqual(selektoren('@media (any-hover: hover){.a:hover{color:red}}'), []);
  assert.deepEqual(selektoren('@media (hover: hover) and (prefers-reduced-motion: reduce){.a:hover{transform:none}}'), []);
  // Nur die Abfrage „hover: hover“ schützt, nicht irgendeine andere Medienabfrage.
  assert.deepEqual(selektoren('@media (prefers-reduced-motion: reduce){.a:hover{transform:none}}'), ['.a:hover']);
  assert.deepEqual(selektoren('@media (hover: none){.a:hover{color:red}}'), ['.a:hover']);
  // Schon geschlossene Blöcke schützen die nächste Regel nicht mehr.
  assert.deepEqual(selektoren('@media (hover: hover){.a:hover{color:red}}.b:hover{color:blue}'), ['.b:hover']);
  // Gemischte Selektoren: `:focus-visible` gehört nicht in den Hover-Rahmen, darum wird die Regel geteilt.
  assert.deepEqual(selektoren('.a:hover,.a:focus-visible{color:red}'), ['.a:hover,.a:focus-visible']);
  // Kommentare zählen nicht.
  assert.deepEqual(selektoren('/* .a:hover{} */.b{color:red}'), []);
  assert.equal(ungeschuetzteHover('.x{}\n\n.a:hover{color:red}')[0].zeile, 3);
});

test('Jede eigene :hover-Regel in app/ steht in @media (hover: hover)', () => {
  const dateien = execFileSync('git', ['ls-files', '*.css'], {encoding: 'utf8'}).split('\n').filter(datei => datei.startsWith('app/') || datei.startsWith('components/'));
  assert.ok(dateien.length > 5, 'CSS-Dateien gefunden');
  const funde = dateien.flatMap(datei => ungeschuetzteHover(fs.readFileSync(datei, 'utf8')).map(fund => `${datei}:${fund.zeile} ${fund.selektor}`));
  assert.deepEqual(funde, [], 'Hover ohne @media (hover: hover) bleibt auf dem Handy nach dem Antippen hängen');
});
