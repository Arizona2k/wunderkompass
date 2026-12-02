// Hover nur mit Maus (Umbau-Schritt 6, Design-Rundgang 01.12.2026): Auf dem iPhone bleibt eine `:hover`-Regel nach dem
// Antippen hängen, eine Kachel bleibt angehoben oder verfärbt. Darum steht jede `:hover`-Regel in `@media (hover: hover)`
// (oder `any-hover`). Tailwinds `hover:` macht das von selbst, eigene Regeln brauchen den Rahmen von Hand.
// `pnpm run build` prüft damit das fertige CSS in `dist/assets` (auch CSS aus Paketen), `tests/hover.test.mjs` die Quellen.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// Gibt die Selektoren mit `:hover` zurück, die in keiner Hover-Medienabfrage stehen. Kommentare zählen nicht mit.
export function ungeschuetzteHover(css) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, kommentar => kommentar.replace(/[^\n]/g, ' '));
  const stapel = [], funde = [];
  let anfang = 0;
  for (let i = 0; i < text.length; i++) {
    const zeichen = text[i];
    if (zeichen === '{') {
      const kopf = text.slice(anfang, i).trim();
      if (!kopf.startsWith('@') && kopf.includes(':hover') && !stapel.some(aussen => /\(\s*(?:any-)?hover\s*:\s*hover\s*\)/.test(aussen))) {
        funde.push({selektor: kopf, zeile: text.slice(0, i).split('\n').length});
      }
      stapel.push(kopf);
      anfang = i + 1;
    } else if (zeichen === '}') {
      stapel.pop();
      anfang = i + 1;
    } else if (zeichen === ';') {
      anfang = i + 1;
    }
  }
  return funde;
}

export function pruefeOrdner(ordner) {
  return fs.readdirSync(ordner).filter(name => name.endsWith('.css')).flatMap(name =>
    ungeschuetzteHover(fs.readFileSync(path.join(ordner, name), 'utf8')).map(fund => ({datei: name, ...fund})));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ordner = process.argv[2] ?? 'dist/assets';
  const funde = pruefeOrdner(ordner);
  if (funde.length) {
    console.error('Hover ohne @media (hover: hover) im gebauten CSS (bleibt auf dem Handy nach dem Antippen hängen):');
    for (const fund of funde) console.error(`  ${fund.datei}: ${fund.selektor.slice(0, 160)}`);
    process.exitCode = 1;
  } else {
    console.log('Hover-Prüfung: jede :hover-Regel steht in @media (hover: hover)');
  }
}
