// Die Ersatzschriften (kern.css, „… Ersatz“) halten den Text beim Laden ruhig, bis die echten Schriften da sind.
// Firefox lädt eine Ersatzschrift aus local() aber nicht von selbst, solange die echte Schrift noch lädt, und zeichnet
// bis dahin mit system-ui (gemessen am 01.12.2026: Zeilen bei 14 px 17 statt 22 px hoch, beim Eintreffen der echten
// Schrift springt der ganze Text). Einmal ausdrücklich laden, dann nimmt Firefox sie. In Chromium und WebKit ist das
// ohne Wirkung, sie laden die Ersatzschrift ohnehin. Prüfung: kern-huelle, „Schriften verzögert geladen“.
const ERSATZ = ['500 1em "WunderKompass Text Ersatz"', '700 1em "WunderKompass Text Ersatz"', '700 1em "Bricolage Ersatz"'];

export function ersatzSchriftenLaden(fonts: FontFaceSet | undefined = globalThis.document?.fonts) {
  if (!fonts?.load) return;
  for (const schrift of ERSATZ) fonts.load(schrift).catch(() => {});
}
