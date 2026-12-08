// Gegenproben zur Gegenprobe selbst (scripts/gegenprobe.mjs, geprüft in tests/gegenproben.test.mjs).
// Lauf: node scripts/gegenprobe.mjs gegenprobe
const WEG = 'Gegenproben: Wegwerf-Dateien eines Testlaufs';
const GP = 'scripts/gegenprobe.mjs';

export const tests = ['tests/gegenproben.test.mjs'];

// Werkzeug-PR E, Schritt 4: eigener Ordner für Wegwerf-Dateien je Testlauf (K-e aus der Schlussprüfung von A2).
export const fehler = [
  { kennung: 'e4-ke-ohne-tmpdir', name: 'Testläufe schreiben Wegwerf-Dateien ins allgemeine /tmp', datei: GP,
    alt: 'const umgebung = { ...gitFreieUmgebung(), TMPDIR: temp };', neu: 'const umgebung = { ...gitFreieUmgebung() };', erwartet: [WEG] },
  { kennung: 'e4-ke-bleibt-liegen', name: 'Wegwerf-Ordner bleibt nach dem Lauf liegen', datei: GP,
    alt: '      rmSync(temp, { recursive: true, force: true });\n      fertig(', neu: '      fertig(', erwartet: [WEG] },
  { kennung: 'e4-ke-testkontext-geerbt', name: 'Innerer Lauf erbt den Testkontext und lässt seine Tests aus', datei: GP,
    alt: '  delete umgebung.NODE_TEST_CONTEXT;\n', neu: '', erwartet: [WEG] },
];
