// Gegenproben zur Sperrmarke für Browser-Läufe (scripts/lauf-sperre.mjs) im ersten Schritt von `pnpm run check`.
// Lauf: node scripts/gegenprobe.mjs lauf-sperre
const BELEG = 'scripts/beleg.mjs';
const CHECK = 'Sperre: `pnpm run check` fragt sie im ersten Schritt und hält an, bevor etwas läuft';

export const tests = ['tests/lauf-sperre.test.mjs'];

// Werkzeug-PR „Vollprüfung als Pflicht“, Teil E (Schluss-Nachprüfung PR #148, Idee 2; 15.12.2026).
export const fehler = [
  { kennung: 'e2-sperre-ohne-abfrage', name: 'Die Prüfkette fragt die Sperre nicht', datei: BELEG,
    alt: '      if (grund) {\n        console.error(grund);\n        return 1;\n      }\n', neu: '', erwartet: [CHECK] },
  { kennung: 'e2-sperre-nach-start', name: 'Der Startpunkt wird vor der Abfrage geschrieben', datei: BELEG,
    alt: '      if (grund) {\n', neu: '      start(git);\n      if (grund) {\n', erwartet: [CHECK] },
  { kennung: 'e2-sperre-dist-des-skripts', name: 'Gefragt wird für dist/ neben dem Skript statt im Arbeitsordner', datei: BELEG,
    alt: "path.join(git('rev-parse', '--show-toplevel').trim(), 'dist')", neu: "fileURLToPath(new URL('../dist', import.meta.url))", erwartet: [CHECK] },
];
