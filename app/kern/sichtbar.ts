// „Sichtbar“ heißt: über der festen Leiste unten am Handy. Unter 768 px liegt die Leiste über dem Seitenende; wie hoch, sagt
// scroll-padding-bottom an <html> (kern.css). Oben zählt scroll-padding-top, heute 0 (der Kopf rollt mit).
// Jede Stelle in app/, die prüft, ob etwas im Bild steht, fragt hier. Drei Stellen prüften nur gegen innerHeight und
// ließen Knopf oder Titel hinter der Leiste stehen (Spielrunden 25.11.2026, heikle Karte in PR #159, Rollwege W1 bis W3 im
// Bericht 2026-12-15-titel-handy-rollwege). tests/sichtbar-sperre.test.mjs hält neue Stellen außerhalb dieser Datei an.
// Gerollt wird immer sofort (`instant`): html hat scroll-behavior: smooth (globals.css), und Tests messen gleich danach.

export type Bereich = {oben: number; unten: number};
type Rechteck = {top: number; bottom: number; height: number};

export function sichtbarerBereich(): Bereich {
  const stil = getComputedStyle(document.documentElement);
  return {oben: parseFloat(stil.scrollPaddingTop) || 0, unten: innerHeight - (parseFloat(stil.scrollPaddingBottom) || 0)};
}

// Passt ein Element ganz in den Bereich, muss es mit `rand` Abstand darin stehen. Ist es höher als der Bereich, reicht es,
// wenn es ihn schneidet: Ganz passt es nie, und ein Rollen verschöbe die gemerkte Lesestelle (200 % Zoom, 640×475).
export function stehtImBild(r: Rechteck, rand = 8, bereich: Bereich = sichtbarerBereich()): boolean {
  if (r.height > bereich.unten - bereich.oben) return r.bottom > bereich.oben && r.top < bereich.unten;
  return r.top >= bereich.oben + rand && r.bottom <= bereich.unten - rand;
}

// Ist ein Element höher als der sichtbare Bereich? (scheduleRouteRestore wartet dann einen Takt länger.)
export const hoeherAlsBereich = (r: Rechteck, bereich: Bereich = sichtbarerBereich()) => r.height > bereich.unten - bereich.oben;

// Ein Knopf in der festen Leiste rollt nie mit; er steht immer im Bild, auch wenn er unter dem Bereich liegt. Seine Lage im
// Fenster sagt darum nichts über die Lesestelle (restoreRouteView gleicht sie nicht aus, Schlussprüfung PR #160, V1).
export function inFestemBehaelter(el: HTMLElement): boolean {
  for (let e: HTMLElement | null = el; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') return true;
  return false;
}

// Fokus ohne Rollen, dann nur bei Bedarf rollen. `rollen` ist das Element, das ins Bild kommt (z. B. Weltzeile und Titel
// zusammen), sonst das fokussierte selbst; geprüft wird immer das fokussierte.
export function fokusInsBild(el: HTMLElement, {rand = 8, block = 'center', rollen = el}: {rand?: number; block?: ScrollLogicalPosition; rollen?: HTMLElement} = {}) {
  el.focus({preventScroll: true});
  insBild(el, {rand, block, rollen});
}

export function insBild(el: HTMLElement, {rand = 8, block = 'center', rollen = el}: {rand?: number; block?: ScrollLogicalPosition; rollen?: HTMLElement} = {}) {
  if (stehtImBild(el.getBoundingClientRect(), rand) || inFestemBehaelter(el)) return;
  rollen.scrollIntoView({block, behavior: 'instant'});
}
