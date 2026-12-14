import {ROSE_ANSICHT, ROSE_MITTE, ROSE_NADEL_NORD, ROSE_NADEL_SUED, ROSE_PEILUNG, ROSE_RING, ROSE_STRICHE, ROSE_STRICH_BREITE} from './kompass-rose';

// Die Marke: Kompass-Rose aus app/kern/kompass-rose.ts in den Kern-Farben (kern.css, „.kern-rose“). Im Kopf und als Bild des
// Eintrags über die Marke in „Was ist neu?“, damit Kinder dort genau das Zeichen von oben links wiedersehen.
export default function KompassRose() {
  return <svg className="kern-rose" viewBox={ROSE_ANSICHT} aria-hidden="true" focusable="false">
    <circle className="kern-rose-flaeche" r={ROSE_RING.r} strokeWidth={ROSE_RING.breite}/>
    <g className="kern-rose-striche" strokeWidth={ROSE_STRICH_BREITE} strokeLinecap="round">
      {ROSE_STRICHE.map(([x1, y1, x2, y2]) => <line key={`${x1} ${y1}`} x1={x1} y1={y1} x2={x2} y2={y2}/>)}
    </g>
    <g transform={`rotate(${ROSE_PEILUNG})`}>
      <path className="kern-rose-nord" d={ROSE_NADEL_NORD}/>
      <path className="kern-rose-sued" d={ROSE_NADEL_SUED}/>
      <circle className="kern-rose-flaeche" r={ROSE_MITTE.r} strokeWidth={ROSE_MITTE.breite}/>
    </g>
  </svg>;
}
