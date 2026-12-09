// Angaben für eine rote Suite: der geprüfte Stand (unten) und bekannte Fehler einer Engine, die eine Suite rot machen, ohne
// dass die Seite schuld ist. Für diese hängt der Runner (run.mjs) an eine rote Suite einen Hinweis an. Die Suite bleibt rot; wiederholt wird nur von Hand und mit Grund, nie automatisch (CLAUDE.md,
// Tests: nichts blind wiederholen). Bringt Playwright eine Engine-Version, in der ein Fehler behoben ist, wird
// tests/engine-fehler.test.mjs rot mit „Sonderfall entfernen“.
// Herkunft: BACKLOG „Firefox: too much recursion in der Suche“, Technik-Prüfung zum späten Fund in PR #150, Idee 1
// (docs/entwurf/2026-12-09-pr150-spaeter-fund-technik.md); in der Fehlerliste „Roter Engine-Lauf, den lokal nichts nachstellt“.
import {readFileSync} from 'node:fs';
import path from 'node:path';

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

// Kennung des geprüften Stands, die der Runner an jede rote Suite hängt: das Einstiegsskript aus `<dist>/index.html`, bei
// `--base` die Adresse. So ist „lief derselbe Stand schon grün?“ ohne drei Job-Logs beantwortet (Schluss-Nachprüfung
// PR #150, Idee 2). Ein Fehler beim Lesen gibt einen Ersatztext, damit die Meldung der roten Suite nicht untergeht.
export function bauKennung({base, dist}) {
  if (base) return base;
  try {
    return readFileSync(path.join(dist, 'index.html'), 'utf8').match(/assets\/index-[\w-]+\.js/)?.[0] ?? 'ohne Einstiegsskript';
  } catch {
    return `${path.join(dist, 'index.html')} fehlt`;
  }
}
