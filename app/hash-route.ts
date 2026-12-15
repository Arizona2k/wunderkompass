'use client';
import {useEffect,useRef,useSyncExternalStore} from 'react';
import {bookLookup,bookLookupFocus} from './book-location';
import {fokusInsBild,hoeherAlsBereich,inFestemBehaelter,stehtImBild} from './kern/sichtbar';
const EVENT='wunder-route';
const read=()=>window.location.hash.slice(1)||'home';
// Pin a legacy resume alias to its actual chapter without adding a history entry.
// `state`: Ersetzt eine Spiel-Adresse durch `games`, merkt sich der Eintrag die Kachel des Spiels als Fokus (earth-explorer.tsx).
export function replaceHash(path:string,state:unknown=history.state){if(read()===path)return;history.replaceState(state,'','#'+path);window.dispatchEvent(new Event(EVENT));}
// Ein Schritt zurück kommt erst 1 bis 10 ms später an (popstate, je nach Engine). Legt in der Zeit jemand einen neuen Eintrag an,
// verwerfen Chromium und WebKit ihn; ein zweites `back()` geht in Chromium und Firefox zwei Schritte (Code-Prüfung Spiel-Adresse, S1).
// Darum: Solange ein Schritt aussteht, geht niemand ein zweites Mal zurück, und `nachZurueck` wartet mit dem nächsten Schritt.
// Kommt kein popstate an, gibt ein Notfall-Takt nach 1 s frei. Ein echter Weg ohne popstate ist nicht bekannt; ein Gerät, das
// länger als 1 s bis zum popstate braucht, öffnete das Rennen aus S1 wieder (Code-Prüfung „Zurück im Spiel“, Klein).
let zurueckWartet:(()=>void)[]|null=null;
export function zurueckEinmal(){
 if(zurueckWartet)return;
 const warten:(()=>void)[]=[];zurueckWartet=warten;
 const fertig=()=>{if(zurueckWartet!==warten)return;zurueckWartet=null;window.removeEventListener('popstate',fertig);clearTimeout(notfall);for(const schritt of warten)schritt();};
 const notfall=setTimeout(fertig,1000);
 window.addEventListener('popstate',fertig);history.back();
}
export const zurueckLaeuft=()=>zurueckWartet!==null;
export function nachZurueck(schritt:()=>void){if(zurueckWartet)zurueckWartet.push(schritt);else schritt();}
function subscribe(fn:()=>void){window.addEventListener('hashchange',fn);window.addEventListener('popstate',fn);window.addEventListener(EVENT,fn);return()=>{window.removeEventListener('hashchange',fn);window.removeEventListener('popstate',fn);window.removeEventListener(EVENT,fn);};}
// Browser-entry UI state only; learning progress stays in the central pass.
// spielZurueck: Das Spiel kam von genau `#games`; „Alle Spiele“ geht dann einen Schritt zurück statt einen Eintrag anzulegen (spiel-adresse.ts).
export function navigateHash(path:string,options:{preserveControl?:boolean;replace?:boolean;returnChapter?:string;nachdenken?:string;spielZurueck?:boolean}={}){if(path==='home')window.dispatchEvent(new Event('wunder-home'));if(read()===path){window.dispatchEvent(new Event(EVENT));return;}try{
 const active=document.activeElement as HTMLElement|null;
 // Lage des Knopfs im Fenster beim Weggehen. Kommt bis zur Rückkehr über ihm etwas dazu (z. B. „Weiter entdecken“ über der
 // Karte), rollt restoreRouteView um den Unterschied nach; scrollY allein lag dann 163 px daneben (Code-Prüfung PR #160, W1).
 const merker=active?.dataset.routeFocus,lage=merker?{merker,oben:active!.getBoundingClientRect().top}:undefined;
 const open=Array.from(document.querySelectorAll<HTMLDetailsElement>('details[data-history-disclosure][open]')).map(el=>el.dataset.historyDisclosure);
 const hero=document.querySelector<HTMLElement>('[data-discovery-hero]')?.dataset.discoveryHero;
 const trail=document.querySelector<HTMLElement>('[data-discovery-trail-current]')?.dataset.discoveryTrailCurrent;
 history.replaceState({...history.state,wunderScroll:scrollY,wunderFocus:merker,wunderLage:lage,wunderOpen:open,...(hero?{wunderHero:hero}:{}),...(trail?{wunderTrail:trail}:{})},'',location.href);
 // A normal fragment navigation creates its own native history entry. The
 // untouched book lookup is fully described by that URL; only the departing
 // entry needs its reading position and actual opener saved above.
 if(bookLookup(path)&&!options.replace&&!options.preserveControl&&!options.returnChapter){location.hash=path;window.dispatchEvent(new CustomEvent(EVENT,{detail:{bookLookup:true}}));return;}
 // nachdenken: „Noch einmal nachdenken“ im Wissensbuch; die Karte liest den Merker einmal (wissenskarte.tsx, NACHDENKEN).
 const next={wunderRoute:true,...(options.spielZurueck?{wunderSpielZurueck:true}:{}),...(options.nachdenken?{wunderNachdenken:options.nachdenken}:{}),...(options.returnChapter?{wunderReturnChapter:options.returnChapter}:{}),...(options.preserveControl?{wunderScroll:scrollY,wunderFocus:merker,wunderLage:lage,wunderOpen:open}:{})};
 if(options.replace)history.replaceState(next,'','#'+path);else history.pushState(next,'','#'+path);window.dispatchEvent(new Event(EVENT));
}catch{location.hash=path;}}
export function focusLearningMain(){document.getElementById('learning-main')?.focus({preventScroll:true});}
export function restoreRouteView(path:string,focus=true){
 const state=history.state;
 if((path==='home'||path==='globe'||path==='updates'||path==='world'||path.startsWith('world/')||path==='book'||path.startsWith('book/')||path==='journeys'||path.startsWith('journeys/'))&&Array.isArray(state?.wunderOpen))for(const el of document.querySelectorAll<HTMLDetailsElement>('details[data-history-disclosure]'))el.open=state.wunderOpen.includes(el.dataset.historyDisclosure);
 window.scrollTo({top:typeof state?.wunderScroll==='number'?state.wunderScroll:0,behavior:'instant'});
 if(!focus)return;
 const lookup=bookLookup(path),focusKey=state?.wunderFocus??(!state?.wunderBook&&lookup?bookLookupFocus(lookup):undefined);
 const opener=Array.from(document.querySelectorAll<HTMLElement>('[data-route-focus]')).find(el=>el.dataset.routeFocus===focusKey&&el.getClientRects().length);
 if(opener){
  // Sichtbar heißt über der Leiste unten am Handy (app/kern/sichtbar.ts). Eine Kachel, die höher ist als der Bereich
  // (kurzes oder gezoomtes Fenster), bleibt an der gemerkten Lesestelle, solange sie ihn schneidet; Mittig-Rollen verschöbe
  // sie wieder. Ganz sichtbare Kacheln dürfen bis an den Rand stehen (Rand 0), Werkzeugknöpfe behalten 8 px Abstand.
  // Steht der Knopf nicht mehr dort, wo er beim Weggehen stand (Inhalt darüber ist gewachsen), rollt die Seite nach. Ein Knopf
  // in der festen Leiste rollt nicht mit; ändert sich die Fensterhöhe, verschöbe der Ausgleich die Seite (Schlussprüfung, V1).
  const lage=state?.wunderLage;
  if(typeof state?.wunderScroll==='number'&&lage?.merker===focusKey&&typeof lage.oben==='number'&&!inFestemBehaelter(opener)){const abstand=opener.getBoundingClientRect().top-lage.oben;if(Math.abs(abstand)>=1)window.scrollBy({top:abstand,behavior:'instant'});}
  fokusInsBild(opener,{rand:opener.dataset.routeFocus?.startsWith('world-topic-')?0:8});return;
 }
 if(path.startsWith('labs/'))document.getElementById('lab-heading')?.focus({preventScroll:true});
 else if(path==='journeys'||path.startsWith('journeys/')){const heading=document.getElementById('journey-title')??document.getElementById('journey-hub-title');if(heading)fokusInsBild(heading);}
 else if(path==='updates')document.getElementById('updates-title')?.focus({preventScroll:true});
 else if(path==='world'||path.startsWith('world/')){
  const heading=(/^world\/[^/]+\/page\/\d+$/.test(path)?document.getElementById('world-results'):null)??document.getElementById('world-topic-title')??document.getElementById('world-category-title');
  if(!heading)focusLearningMain(); // Completed routes have a finish view rather than an article.
  // Zurück oder Vor auf eine gemerkte Lesestelle, deren Knopf fehlt (Pass, „Für Eltern“): Die Seite bleibt dort; der Titel
  // bekommt den Fokus nur, wenn er im Bild steht (Rollwege W1, 15.12.2026). Früher sprang sie zum Titel in der Mitte.
  else if(typeof state?.wunderScroll==='number'){if(stehtImBild(heading.getBoundingClientRect()))heading.focus({preventScroll:true});else focusLearningMain();}
  // Ankunft auf einer Karte (kartenTitelZeigen). Meist rollt nichts, weil der Titel schon im Bild steht.
  else if(heading.id==='world-topic-title')kartenTitelZeigen(heading);
  else fokusInsBild(heading);
 }
 else focusLearningMain();
}
// Titel einer Wissenskarte zeigen (Ankunft, nächste Station). Gerollt wird nur, wenn der Titel nicht im Bild steht. Dann steht
// oben der Kopf der Karte: unter 900 px die Titelzeile mit dem Bild darunter (in der Mitte rollte das Foto weg, Spieltest Z2),
// ab 900 px mit dem Bild daneben, das höher reicht als die Titelzeile (Code-Prüfung PR #160, V1). Auf einer Lernroute steht die
// Zeile „Station 1/7 …“ darüber, damit das Kind sieht, dass es auf einer Route ist (Spieltest PR #160). Passt der Titel dann
// nicht mehr ins Bild (sehr kurzes Fenster), kommt der Kopf allein nach oben. Abstand nach oben: scroll-margin-top im CSS.
export function kartenTitelZeigen(heading:HTMLElement){
 const kopf=heading.closest<HTMLElement>('.wissenskarte-kopf')??heading;
 const davor=heading.closest('.wissenskarte')?.previousElementSibling as HTMLElement|null|undefined;
 const station=davor?.classList?.contains('route-progress-note')?davor:null;
 fokusInsBild(heading,{block:'start',rollen:station??kopf});
 if(station&&!stehtImBild(heading.getBoundingClientRect()))kopf.scrollIntoView({block:'start',behavior:'instant'});
}
// A user can already be operating the new view before its deferred navigation
// frame runs. Explicit focus can precede the next key/pointer event (including
// assistive focus and the wayfinder's focus/Enter sequence). Preserve it too.
export function scheduleRouteRestore(path:string,focus=true){
 let pending=true;
 const events=['keydown','pointerdown','focusin'];
 const detach=()=>{for(const type of events)window.removeEventListener(type,interact,true);};
 const cancel=()=>{if(!pending)return;pending=false;cancelAnimationFrame(frame);detach();};
 const interact=(event:Event)=>{if(event.isTrusted)cancel();};
 const finish=()=>{if(!pending)return;pending=false;detach();if(read()===path)restoreRouteView(path,focus);};
 // A short viewport's oversized opener can still move during the return
 // layout/scroll anchoring frame. Only that case needs the following frame;
 // fitting controls retain the original schedule. Interaction cancels either.
 let frame=requestAnimationFrame(()=>{
  if(!pending)return;
  const opener=Array.from(document.querySelectorAll<HTMLElement>('[data-route-focus]')).find(el=>el.dataset.routeFocus===history.state?.wunderFocus&&el.getClientRects().length);
  if(opener&&hoeherAlsBereich(opener.getBoundingClientRect()))frame=requestAnimationFrame(finish);else finish();
 });
 for(const type of events)window.addEventListener(type,interact,true);
 return cancel;
}
// So lange wartet scheduleRouteRestoreNachLaden höchstens auf den gemerkten Knopf. Eine Zeit, keine Zahl von Bildern: 120 Bilder
// wären bei 120 Hz nur 1 s (Schlussprüfung „Zurück im Spiel“, B1). tests/browser/spiel-auswahl.mjs wartet länger und prüft,
// dass danach nichts mehr rollt.
export const NACHLADEN_HOECHSTENS_MS=3000;
// Wie scheduleRouteRestore, wartet aber Bild für Bild, bis der gemerkte Knopf (`wunderFocus`) zu sehen ist.
// Nötig, wenn der Bereich erst nachlädt: Nach dem Neuladen auf einer Karte ist das Spiel noch nicht geladen, wenn man mit „Zurück“
// hineinkommt, und der Fokus fiele auf den Lernbereich statt auf „Wissen vertiefen“ (Code-Prüfung „Zurück im Spiel“, W2).
// Kommt der Knopf nicht, tut sie nichts: Nach „Nächste Aufgabe“ gibt es ihn nicht mehr, und die gemerkte Rollstelle gehörte zur
// alten Aufgabe. Früher rollte die Seite nach 2 s doch noch dorthin, der Spieltitel lag dann über dem Bildrand (Schlussprüfung, B1).
// Rollstelle und Ersatz-Fokus stellt bei Zurück und Vor schon useHashRoute sofort her, nach dem Neuladen ebenso, wenn der Eintrag aus
// der App stammt (`wunderRoute`); nur ein Eintrag ohne diese Marke behält beim ersten Laden den Fokus mit Absicht. Nach dem Neuladen
// in einem Spiel stellt useHashRoute nichts her (Kommentar über fokusImFrischenSpiel), dann kommt die gemerkte Stelle nur von hier.
// Jede Eingabe in der Wartezeit gewinnt, auch Mausrad und Wischen: Sie lösen weder keydown noch pointerdown aus (Schlussprüfung, B1).
export function scheduleRouteRestoreNachLaden(path:string){
 const bis=performance.now()+NACHLADEN_HOECHSTENS_MS;
 let frame=0,weiter:(()=>void)|null=null;
 const events=['keydown','pointerdown','wheel','touchmove'];
 const eingabe=(event:Event)=>{if(event.isTrusted)stop();};
 const stop=()=>{cancelAnimationFrame(frame);for(const type of events)window.removeEventListener(type,eingabe,true);};
 const warte=()=>{
  const ziel=Array.from(document.querySelectorAll<HTMLElement>('[data-route-focus]')).find(el=>el.dataset.routeFocus===history.state?.wunderFocus&&el.getClientRects().length);
  if(ziel){stop();weiter=scheduleRouteRestore(path);return;}
  if(performance.now()>=bis){stop();return;}
  frame=requestAnimationFrame(warte);
 };
 for(const type of events)window.addEventListener(type,eingabe,{capture:true,passive:true});
 frame=requestAnimationFrame(warte);
 return()=>{stop();weiter?.();};
}
// Ein frisch geöffnetes Spiel (`games/...` ohne gemerkte Rollstelle) rollt nicht nach oben: Der Spielraum rollt seinen Titel selbst
// ins Bild (game-shell.tsx). Kommt man mit „Zurück“ in ein Spiel, hat der Eintrag eine Rollstelle und wird wie jede Seite hergestellt.
// Ist der Knopf, der das Spiel geöffnet hat, danach verschwunden (Karte, Kachel), geht der Fokus wie vor der eigenen Adresse auf
// den Lernbereich statt auf <body> (Code-Prüfung Spiel-Adresse, H2). Kam das Spiel aus einem Dialog (Suche, Pass), steht der
// Fokus in diesem Takt noch auf dem Knopf im schließenden Dialog und fiele danach ins Leere (Nachprüfung „Zurück im Spiel“, F1).
// Eine Eingabe in der Zwischenzeit gewinnt.
// Nach dem Neuladen in einem Spiel stellt useHashRoute auch eine gemerkte Rollstelle nicht her: Sie gehört zu dem Stand, als man das
// Spiel verließ (oft die Aufgabe davor), und der Spielraum rollt seinen Titel selbst ins Bild, sobald das Spiel nachgeladen ist.
// Liefen beide, gewann je nach Tempo der eine oder der andere; auf langsamen Geräten lag der Titel danach über dem Bildrand
// (Stresslauf zu B1, 08.12.2026). Die gemerkte Stelle kommt dann nur mit dem gemerkten Knopf (scheduleRouteRestoreNachLaden),
// und der steht erst da, wenn der Spielraum schon gerollt hat.
function fokusImFrischenSpiel(path:string){
 const frame=requestAnimationFrame(()=>{const aktiv=document.activeElement as HTMLElement|null;if(read()===path&&(!aktiv||aktiv===document.body||!aktiv.getClientRects().length||aktiv.closest('[role="dialog"],[role="alertdialog"]')))focusLearningMain();});
 return()=>cancelAnimationFrame(frame);
}
export function useHashRoute(restore=true){const first=useRef(true);const path=useSyncExternalStore(subscribe,read,()=> 'home');useEffect(()=>{if(/^news(?:\/|$)/.test(path)){replaceHash('home');return;}const initial=first.current;first.current=false;if(!restore||path==='home'||path==='globe'||path==='updates')return;if(path.startsWith('games/')&&(initial||typeof history.state?.wunderScroll!=='number'))return initial?undefined:fokusImFrischenSpiel(path);return scheduleRouteRestore(path,!initial||!!history.state?.wunderRoute);},[path,restore]);return path;}
