import assert from 'node:assert/strict';

// Text, der aus seinem eigenen Rahmen ragt, als Liste mit Überstand in px. Läuft im Browser:
// `locator.evaluateAll(textAusserhalb)`. Darum ohne Bezug nach außen, Playwright überträgt nur den Quelltext.
// Unsichtbares und Text in geschlossenen Aufklappern (außer der Zusammenfassung) zählt nicht, ebenso Text nur für
// Vorleseprogramme (`sr-only`: ein Kasten von 1 px, der abschneidet; z. B. das Flaggenzeichen in CountryFlag, das sonst
// im Flaggen-Memory 17 px „unter der Karte“ stand, Memory-PR).
// Waagerecht zählt der Textkasten. Senkrecht zählt die Zeile, nicht der Platz, den die Schrift über und unter ihr für
// gestapelte Akzente reserviert: Die Textschrift reserviert 1,61-mal die Schriftgröße (1,22 über, 0,39 unter der
// Grundlinie), Zeilen sind 1,3- bis 1,5-mal so hoch. `Range.getClientRects()` liefert den reservierten Platz; der ragte
// in allen drei Engines 1 bis 7 px über Rahmen, obwohl die Buchstaben drin blieben (Schriften-PR, 01.12.2026). Darum
// zählt oben und unten nur die Zeile, wie CSS sie setzt, aber nie weniger als 1,3-mal die Schriftgröße: Bei engerer
// Zeile würden Ober- und Unterlängen (gemessen 1,00 und 0,24) wirklich abgeschnitten (Technik-Prüfung, K1). Bei
// `line-height: normal` zählt der ganze Kasten.
export function textAusserhalb(elemente) {
  return elemente.flatMap(element => {
    if (!element.getClientRects().length) return [];
    const rahmen = element.getBoundingClientRect(), walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), funde = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const eltern = node.parentElement;
      if (!node.textContent.trim() || !eltern.getClientRects().length) continue;
      if (eltern.closest('details:not([open])') && !eltern.closest('summary')) continue;
      let nurVorlesen = false;
      for (let teil = eltern; teil && !nurVorlesen && teil !== element.parentElement; teil = teil.parentElement) {
        const kasten = teil.getBoundingClientRect();
        nurVorlesen = kasten.width <= 1 && kasten.height <= 1 && getComputedStyle(teil).overflow !== 'visible';
      }
      if (nurVorlesen) continue;
      const stil = getComputedStyle(eltern), zeile = Math.max(parseFloat(stil.lineHeight), 1.3 * parseFloat(stil.fontSize));
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) {
        if (!r.width || !r.height) continue;
        const rand = zeile < r.height ? (r.height - zeile) / 2 : 0;
        const ueber = {
          links: rahmen.left - r.left, rechts: r.right - rahmen.right,
          oben: rahmen.top - (r.top + rand), unten: r.bottom - rand - rahmen.bottom,
        };
        if (Object.values(ueber).some(px => px > 1)) {
          funde.push({text: node.textContent.trim(), ...Object.fromEntries(Object.entries(ueber).filter(([, px]) => px > 1).map(([seite, px]) => [seite, Math.round(px * 10) / 10]))});
        }
      }
    }
    return funde;
  });
}

export async function assertTextInsideControls(page,selector,label){
 const controls=page.locator(selector);assert.ok(await controls.count(),label+' controls present');
 assert.deepEqual(await controls.evaluateAll(textAusserhalb),[],label+' text stays within its own control');
}

// Read the actual painted colors of essential diagram parts on their real surface.
// A declared SVG fill can be the backdrop even when every CSS background is transparent.
export async function assertMeaningfulGraphicContrast(figure,parts,label){
 const rows=[];
 for(const part of parts){
  const elements=figure.locator(part.selector);assert.equal(await elements.count(),1,label+' '+part.name+' exists once');
  const row=await elements.evaluate((el,part)=>{
   const style=getComputedStyle(el);let surface=el;
   while(surface.parentElement&&['transparent','rgba(0, 0, 0, 0)'].includes(getComputedStyle(surface).backgroundColor))surface=surface.parentElement;
   const backdrop=part.backdropSelector?el.closest('svg').querySelector(part.backdropSelector):null;
   if(part.backdropSelector&&!backdrop)throw Error('Missing declared graphic backdrop');
   let opacity=1;for(let node=el;node;node=node.parentElement)opacity*=Number(getComputedStyle(node).opacity);
   return {part:part.name,color:style[part.paint],background:backdrop?getComputedStyle(backdrop).fill:getComputedStyle(surface).backgroundColor,opacity,paintOpacity:Number(part.paint==='stroke'?style.strokeOpacity:style.fillOpacity)};
  },part);
  const luminance=color=>{const values=color.match(/[\d.]+/g)?.map(Number);assert(values&&(values.length===3||values.length===4&&values[3]===1),'opaque actual computed graphic color');const rgb=values.slice(0,3).map(n=>{const v=n/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];};
  assert.equal(row.opacity,1,label+' opaque diagram ancestors');assert.equal(row.paintOpacity,1,label+' opaque graphic paint');const[a,b]=[row.color,row.background].map(luminance);row.contrast=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);assert(row.contrast>=3,label+' '+row.part+' meaningful graphic contrast at least3:1: '+row.contrast);rows.push(row);
 }
 return rows;
}
