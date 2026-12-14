// Kompass-Rose der Marke (Stilprobe C: rose({klein: true, peilung: 30}) in docs/entwurf/2026-11-25-stilproben/bauen.mjs).
// Eine Zeichnung für Kopf, Favicon und App-Symbole: app/kern/kopfzeile.tsx zeichnet sie mit den Farben aus kern.css,
// scripts/marke-bilder.mjs schreibt daraus public/favicon.svg und die PNG-Symbole. tests/marke.test.mjs prüft, dass das
// Favicon genau diese Zeichnung in den Kern-Farben ist.
// Nur Typen, die Node beim Laden einfach weglässt: Skripte und Tests laden die Datei ohne Übersetzer.

export const ROSE_ANSICHT = '-102 -102 204 204';
// Die Nadel zeigt leicht nach rechts oben, wie in der Stilprobe.
export const ROSE_PEILUNG = 30;
export const ROSE_RING = {r: 97, breite: 9};
export const ROSE_MITTE = {r: 12, breite: 7};
export const ROSE_STRICH_BREITE = 9;
export const ROSE_NADEL_NORD = 'M0,-70L18,0L-18,0Z';
export const ROSE_NADEL_SUED = 'M0,70L18,0L-18,0Z';

const STRICH_AUSSEN = 90;
const runden = (zahl: number) => Math.round(zahl * 10) / 10 || 0;
// Acht Striche innen am Ring: lange bei Nord, Ost, Süd und West, kurze dazwischen.
export const ROSE_STRICHE: ReadonlyArray<readonly [number, number, number, number]> = Array.from({length: 8}, (_, k) => {
  const winkel = (k * 45 - 90) * Math.PI / 180;
  const innen = STRICH_AUSSEN - (k % 2 ? 9 : 14);
  return [runden(STRICH_AUSSEN * Math.cos(winkel)), runden(STRICH_AUSSEN * Math.sin(winkel)),
    runden(innen * Math.cos(winkel)), runden(innen * Math.sin(winkel))] as const;
});

export type RoseFarben = {flaeche: string; tinte: string; nadel: string};

// Die Rose als eigenständige SVG-Datei (Favicon, Vorlage der PNG-Symbole).
export function roseSvg(farben: RoseFarben): string {
  const striche = ROSE_STRICHE.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ROSE_ANSICHT}">`
    + `<circle r="${ROSE_RING.r}" fill="${farben.flaeche}" stroke="${farben.tinte}" stroke-width="${ROSE_RING.breite}"/>`
    + `<g stroke="${farben.tinte}" stroke-width="${ROSE_STRICH_BREITE}" stroke-linecap="round">${striche}</g>`
    + `<g transform="rotate(${ROSE_PEILUNG})">`
    + `<path d="${ROSE_NADEL_NORD}" fill="${farben.nadel}"/><path d="${ROSE_NADEL_SUED}" fill="${farben.tinte}"/>`
    + `<circle r="${ROSE_MITTE.r}" fill="${farben.flaeche}" stroke="${farben.tinte}" stroke-width="${ROSE_MITTE.breite}"/>`
    + '</g></svg>\n';
}
