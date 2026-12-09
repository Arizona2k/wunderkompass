// Bekannte Fehler einer Engine, die eine Suite rot machen, ohne dass die Seite schuld ist. Der Runner (run.mjs) hängt an eine
// rote Suite einen Hinweis an. Die Suite bleibt rot; wiederholt wird nur von Hand und mit Grund, nie automatisch (CLAUDE.md,
// Tests: nichts blind wiederholen). Bringt Playwright eine Engine-Version, in der ein Fehler behoben ist, wird
// tests/engine-fehler.test.mjs rot mit „Sonderfall entfernen“.
// Herkunft: BACKLOG „Firefox: too much recursion in der Suche“, Technik-Prüfung zum späten Fund in PR #150, Idee 1
// (docs/entwurf/2026-12-09-pr150-spaeter-fund-technik.md); in der Fehlerliste „Roter Engine-Lauf, den lokal nichts nachstellt“.
export const BEKANNTE_ENGINE_FEHLER = [
  {
    engine: 'firefox', text: 'too much recursion', behobenAb: 162,
    hinweis: 'bekannter Firefox-Fehler (Bug 2096645, behoben ab Firefox 162; etwa 1 von 100 Firefox-Jobs): einmal mit Grund wiederholen. Wird die Suite wieder rot, ist es ein echter Fund.',
  },
];

// Hinweise für eine rote Suite: Engine, Version (wie `browser.version()`, etwa „159.0“) und der Text aus Fehler und Browserfehlern.
export function engineHinweise(engine, version, text, liste = BEKANNTE_ENGINE_FEHLER) {
  const haupt = Number.parseInt(String(version), 10);
  return liste.filter(fehler => fehler.engine === engine && haupt < fehler.behobenAb && text.includes(fehler.text))
    .map(fehler => fehler.hinweis);
}
