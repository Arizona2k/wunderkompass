// Bausteine des Seitenrundgangs (scripts/rundgang/rundgang.mjs): Messung in der Seite, Plan für gekachelte Aufnahmen
// langer Seiten, Dateinamen und Berichtszeilen. Ohne Browser prüfbar (tests/rundgang-werkzeug.test.mjs).

// Grenzen der Messung, wie im ersten Rundgang (docs/entwurf/2026-12-01-design-rundgang.md): Tippflächen ab 44 × 44 px,
// Schrift ab 15,5 px (Fließtext soll 16 px haben; die Prüfliste des design-pruefer).
export const TIPPFLAECHE = 44;
export const SCHRIFT = 15.5;

// Läuft in der Seite, darum ohne Bezüge nach außen. Meldet sichtbare Bedienelemente unter der Tippfläche (Links mitten im
// Text eigens markiert, WCAG 2.5.8 nimmt sie aus), Textstellen unter der Schriftgrenze und ob die Seite waagerecht überläuft.
export function messenInSeite({tippflaeche, schrift}) {
  const sichtbar = el => {
    const stil = getComputedStyle(el);
    const box = el.getBoundingClientRect();
    return box.width > 0 && box.height > 0 && stil.visibility !== 'hidden' && stil.display !== 'none' && !el.closest('[aria-hidden=true]');
  };
  const name = el => `${el.tagName.toLowerCase()}${String(el.className?.baseVal ?? el.className ?? '').split(/\s+/).filter(Boolean).slice(0, 2).map(k => '.' + k).join('')}`;
  const kurz = text => text.trim().replace(/\s+/g, ' ').slice(0, 40);
  const klein = [];
  for (const el of document.querySelectorAll('a[href],button,summary,input,select,[role=button],[role=tab],[role=switch],label:has(input)')) {
    if (!sichtbar(el)) continue;
    const box = el.getBoundingClientRect();
    // 1 × 1 px ist das Muster „nur für Screenreader“ (sr-only), keine Tippfläche.
    if ((box.width >= tippflaeche && box.height >= tippflaeche) || (box.width <= 1 && box.height <= 1)) continue;
    const imText = el.tagName === 'A' && getComputedStyle(el).display === 'inline' && Boolean(el.closest('p,li'));
    klein.push({was: name(el), text: kurz(el.innerText || el.getAttribute('aria-label') || ''), breite: Math.round(box.width), hoehe: Math.round(box.height), imText});
  }
  const gesehen = new Set();
  const kleineSchrift = [];
  const gaenger = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let knoten = gaenger.nextNode(); knoten; knoten = gaenger.nextNode()) {
    const text = knoten.textContent.trim();
    const el = knoten.parentElement;
    if (text.length < 3 || !el || !sichtbar(el)) continue;
    const px = Number.parseFloat(getComputedStyle(el).fontSize);
    const schluessel = `${name(el)} ${px}`;
    if (px >= schrift || gesehen.has(schluessel)) continue;
    gesehen.add(schluessel);
    kleineSchrift.push({was: name(el), px, text: kurz(text)});
  }
  // Fensterbreite aus clientWidth, nie innerWidth: Chromium im Handy-Modus (isMobile, Standard bis 1024 px) vergrößert
  // innerWidth mit dem Überlauf, und der Vergleich unten sähe nichts (Schlussprüfung W, V1; Befund vom 21.11.2026).
  return {klein, schrift: kleineSchrift, seitenBreite: document.documentElement.scrollWidth, fensterBreite: document.documentElement.clientWidth, seitenHoehe: document.documentElement.scrollHeight};
}

// Lange Seiten werden in Streifen von zwei Fensterhöhen geschnitten und nebeneinander zu Bildern von höchstens etwa
// 1600 px Breite gelegt; ein einziges sehr hohes Bild wird beim Ansehen so verkleinert, dass Schrift nicht mehr lesbar ist.
export const KACHEL_BREITE = 1600;
export const KACHEL_ABSTAND = 12;
export function kachelPlan({seitenHoehe, breite, fensterHoehe}) {
  const hoehe = 2 * fensterHoehe;
  const spalten = Math.max(1, Math.floor((KACHEL_BREITE + KACHEL_ABSTAND) / (breite + KACHEL_ABSTAND)));
  const streifen = [];
  for (let y = 0; y < seitenHoehe; y += hoehe) streifen.push({y, hoehe: Math.min(hoehe, seitenHoehe - y)});
  const bilder = [];
  for (let i = 0; i < streifen.length; i += spalten) bilder.push(streifen.slice(i, i + spalten));
  return {hoehe, spalten, bilder};
}

// Namen für Dateien und Ordner: „Wort im Buch“ wird „wort-im-buch“, bei 390 px heißt die Aufnahme „wort-im-buch-390“.
export function kurzname(name) {
  const ersatz = {ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss'};
  return name.toLowerCase().replace(/[äöüß]/g, zeichen => ersatz[zeichen]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
export function dateiName(name, breite) {
  return `${kurzname(name)}-${breite}`;
}

// Kurzer Bericht einer Ansicht; alles steht zusätzlich in bericht.json.
export function messZeilen(name, breite, ergebnis, {hoechstens = 12} = {}) {
  const ueberlauf = ergebnis.seitenBreite > ergebnis.fensterBreite;
  const knapp = ergebnis.klein.filter(eintrag => !eintrag.imText);
  const imText = ergebnis.klein.length - knapp.length;
  const zeilen = [`${name} ${breite} px: ${ueberlauf ? `läuft waagerecht über (${ergebnis.seitenBreite} px)` : 'kein Überlauf'}, ${knapp.length} kleine Tippflächen${imText ? ` (dazu ${imText} Links im Text)` : ''}, ${ergebnis.schrift.length} Stellen unter ${SCHRIFT} px`];
  for (const eintrag of knapp.slice(0, hoechstens)) zeilen.push(`  Tippfläche ${eintrag.breite}×${eintrag.hoehe} ${eintrag.was} „${eintrag.text}“`);
  if (knapp.length > hoechstens) zeilen.push(`  … und ${knapp.length - hoechstens} weitere Tippflächen`);
  for (const eintrag of ergebnis.schrift.slice(0, hoechstens)) zeilen.push(`  Schrift ${eintrag.px} px ${eintrag.was} „${eintrag.text}“`);
  if (ergebnis.schrift.length > hoechstens) zeilen.push(`  … und ${ergebnis.schrift.length - hoechstens} weitere Schriftstellen`);
  return zeilen;
}
