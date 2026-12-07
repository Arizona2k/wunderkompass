// Gegenproben zur Testlaufzeit (scripts/test-runtime.mjs): Git wie auf dem Runner der CI.
// Lauf: node scripts/gegenprobe.mjs laufzeit
const RT = 'scripts/test-runtime.mjs';
const GIT = 'Testlaufzeit: Git wie auf dem Runner, auch in Kindprozessen';

export const tests = ['tests/test-runtime.test.mjs'];

// Werkzeug-PR B1: Git-Umgebung jedes Testlaufs (Technik-Prüfung zum späten Fund von E, 07.12.2026).
export const fehler = [
  { kennung: 'b1-laufzeit-global', name: 'Globale Git-Datei des Containers gilt im Testlauf', datei: RT,
    alt: "process.env.GIT_CONFIG_GLOBAL = '/dev/null';\n", neu: '', erwartet: [GIT] },
  { kennung: 'b1-laufzeit-system', name: 'System-Datei von Git gilt im Testlauf', datei: RT,
    alt: "process.env.GIT_CONFIG_NOSYSTEM = '1';\n", neu: '', erwartet: [GIT] },
  { kennung: 'b1-laufzeit-geerbt', name: 'Geerbte GIT_*-Angaben (GIT_EDITOR, GIT_CONFIG_COUNT) bleiben stehen', datei: RT,
    alt: "for (const name of Object.keys(process.env)) if (name.startsWith('GIT_')) delete process.env[name];\n", neu: '', erwartet: [GIT] },
  { kennung: 'b1-laufzeit-nur-config', name: 'Nur GIT_CONFIG_*-Angaben entfernt, GIT_EDITOR bleibt', datei: RT,
    alt: "if (name.startsWith('GIT_')) delete", neu: "if (name.startsWith('GIT_CONFIG')) delete", erwartet: [GIT] },
  { kennung: 'b1-laufzeit-nicht-geladen', name: 'pnpm test lädt die Testlaufzeit nicht', datei: 'package.json',
    alt: '"test": "node --import ./scripts/test-runtime.mjs --test', neu: '"test": "node --test', erwartet: ['Testlaufzeit: pnpm test lädt sie'] },
];
