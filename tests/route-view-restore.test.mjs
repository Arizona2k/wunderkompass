import test from 'node:test';
import assert from 'node:assert/strict';
import {restoreRouteView,scheduleRouteRestore} from '../app/hash-route.ts';

// Rectangles include the actual200%-zoom640x475 failure: a503px opener
// cannot fit completely. Revealing it again moved the reading position14px.
// Sichtbar heißt über der Leiste (app/kern/sichtbar.ts): Die Hilfe liest scroll-padding an <html> und sucht feste Behälter.
// Darum ersetzt jeder Fall auch getComputedStyle, documentElement und body (Rollwege W3, 15.12.2026). `leiste` ist die Höhe
// der Leiste unten (scroll-padding-bottom), `fest` setzt den Knopf in einen Behälter mit position: fixed.
const GLOBALE=['window','document','history','innerHeight','getComputedStyle','requestAnimationFrame','cancelAnimationFrame'];
function mitUmgebung(werte,{leiste=0,fest=new Set()}={},fn){
 const originals=new Map(GLOBALE.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 const html={},body={};
 const stil=el=>({scrollPaddingTop:'0px',scrollPaddingBottom:el===html?leiste+'px':'0px',position:fest.has(el)?'fixed':'static'});
 try{
  for(const[key,value]of Object.entries({getComputedStyle:stil,...werte,document:{documentElement:html,body,...werte.document}}))Object.defineProperty(globalThis,key,{configurable:true,value});
  return fn();
 }finally{for(const[key,descriptor]of originals)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];}
}
function observe(rect,height=475,focusKey='small-control',{leiste=0,fest=false}={}){
 const calls={scroll:[],focus:[],reveal:[]};
 const leistenKasten={parentElement:null};
 const opener={dataset:{routeFocus:focusKey},parentElement:fest?leistenKasten:null,getClientRects:()=>[rect],getBoundingClientRect:()=>rect,focus:options=>calls.focus.push(options),scrollIntoView:options=>calls.reveal.push(options)};
 return mitUmgebung({
  window:{scrollTo:options=>calls.scroll.push(options)},
  document:{querySelectorAll:selector=>selector==='[data-route-focus]'?[opener]:[]},
  history:{state:{wunderScroll:670.5,wunderFocus:opener.dataset.routeFocus,wunderOpen:[]}},
  innerHeight:height,
 },{leiste,fest:new Set(fest?[leistenKasten]:[])},()=>{
  restoreRouteView('world/animals/page/2');
  assert.deepEqual(calls.scroll,[{top:670.5,behavior:'instant'}]);assert.deepEqual(calls.focus,[{preventScroll:true}]);
  return calls.reveal;
 });
}
test('already visible oversized openers keep the saved reading position while an entirely offscreen oversized opener is revealed',()=>{
 assert.deepEqual(observe({top:0.1484375,bottom:503.109375,height:502.9609375}),[],'actual503px card already intersects the475px viewport');
 assert.deepEqual(observe({top:-60,bottom:640,height:700}),[],'a viewport-spanning tall card does not need impossible full fitting');
 assert.deepEqual(observe({top:600,bottom:1100,height:500}),[{block:'center',behavior:'instant'}]);
 assert.deepEqual(observe({top:-700,bottom:-200,height:500}),[{block:'center',behavior:'instant'}]);
});
test('fitting opener visibility and existing eight-pixel safety margin remain unchanged',()=>{
 for(const rect of [{top:-20,bottom:40,height:60},{top:430,bottom:490,height:60},{top:4,bottom:64,height:60}])assert.deepEqual(observe(rect),[{block:'center',behavior:'instant'}]);
 for(const rect of [{top:100,bottom:160,height:60},{top:8,bottom:68,height:60}])assert.deepEqual(observe(rect),[]);
});
test('fully visible world reading cards keep the saved position at viewport edges while clipped cards remain revealed',()=>{
 const card='world-topic-animal-orca';
 assert.deepEqual(observe({top:476.96875,bottom:949.546875,height:472.578125},950,card),[],'actual trusted WebKit182px departure card already fits fully; recentering would move239px');
 for(const rect of[{top:0,bottom:300,height:300},{top:175,bottom:475,height:300}])assert.deepEqual(observe(rect,475,card),[]);
 for(const rect of[{top:-.1,bottom:299.9,height:300},{top:175.1,bottom:475.1,height:300}])assert.deepEqual(observe(rect,475,card),[{block:'center',behavior:'instant'}],'reading card still requires complete visibility when it fits');
});

function scheduled(observe,{oversized=true,hoehe=oversized?503:60,leiste=0}={}){
 const frames=new Map(),listeners=new Map(),calls=[];let id=0;
 const opener={dataset:{routeFocus:'world-topic-animal-orca'},parentElement:null,getClientRects:()=>[{}],getBoundingClientRect:()=>({height:hoehe})};
 mitUmgebung({window:{location:{hash:'#world/animals/page/2'},scrollTo:value=>calls.push(value),addEventListener:(type,fn)=>listeners.set(type,fn),removeEventListener:(type,fn)=>{if(listeners.get(type)===fn)listeners.delete(type);}},document:{querySelectorAll:()=>[opener]},history:{state:{wunderScroll:560.5,wunderFocus:'world-topic-animal-orca'}},innerHeight:475,requestAnimationFrame:fn=>{frames.set(++id,fn);return id;},cancelAnimationFrame:id=>frames.delete(id)},{leiste},()=>{
  const cancel=scheduleRouteRestore('world/animals/page/2',false),frame=()=>{const pending=[...frames];frames.clear();for(const[,fn]of pending)fn();};
  observe({calls,listeners,frames,frame,cancel});
 });
}
test('deferred return restores after the following layout frame, not the intermediate return layout',()=>scheduled(({calls,frame,frames,listeners})=>{
 assert.equal(calls.length,0);frame();assert.equal(calls.length,0,'the first frame can still have the intermediate return layout');assert.equal(frames.size,1);
 frame();assert.deepEqual(calls,[{top:560.5,behavior:'instant'}]);assert.equal(listeners.size,0);assert.equal(frames.size,0);
}));
test('trusted interaction before either deferred frame cancels return without stealing the new position',()=>{
 for(const type of ['keydown','pointerdown','focusin'])for(const afterFirst of [false,true])scheduled(({calls,frame,listeners})=>{
  if(afterFirst)frame();listeners.get(type)?.({isTrusted:true});frame();frame();assert.deepEqual(calls,[],type+' remains protected between frames');assert.equal(listeners.size,0);
 });
});
test('explicit cancellation and a changed route prevent a delayed old restore',()=>{
 scheduled(({calls,frame,cancel})=>{frame();cancel();frame();assert.deepEqual(calls,[]);});
 scheduled(({calls,frame})=>{frame();window.location.hash='#book';frame();assert.deepEqual(calls,[]);});
});
test('fitting controls retain the original single-frame schedule',()=>scheduled(({calls,frame,frames,listeners})=>{
 frame();assert.deepEqual(calls,[{top:560.5,behavior:'instant'}]);assert.equal(frames.size,0);assert.equal(listeners.size,0);
},{oversized:false}));

// Rollwege, 15.12.2026: Am Handy liegt unten die Leiste (64 px). Ein Knopf dahinter ist nicht sichtbar und kommt ins Bild;
// ohne Leiste steht derselbe Knopf im Bild. Ein Knopf in einem festen Behälter (der Leiste selbst) rollt nie.
test('a control hidden behind the bottom bar is revealed, one in a fixed container is not',()=>{
 const rect={top:400,bottom:460,height:60};
 assert.deepEqual(observe(rect,475,'small-control',{leiste:64}),[{block:'center',behavior:'instant'}]);
 assert.deepEqual(observe(rect,475,'small-control'),[]);
 assert.deepEqual(observe({top:430,bottom:490,height:60},475,'small-control',{leiste:64,fest:true}),[]);
});
test('with the bar, a card taller than the area above it keeps the reading position while it intersects',()=>{
 assert.deepEqual(observe({top:0,bottom:430,height:430},475,'world-topic-animal-orca',{leiste:64}),[],'430 px is taller than the 411 px above the bar');
 assert.deepEqual(observe({top:420,bottom:850,height:430},475,'world-topic-animal-orca',{leiste:64}),[{block:'center',behavior:'instant'}],'starts below the bar: revealed');
});
test('an opener taller than the area above the bar waits one more frame, as on a short screen',()=>scheduled(({calls,frame,frames})=>{
 frame();assert.equal(calls.length,0);assert.equal(frames.size,1);frame();assert.deepEqual(calls,[{top:560.5,behavior:'instant'}]);
},{hoehe:430,leiste:64}));

// Karte ohne gemerkten Knopf. W1: Zurück auf eine gemerkte Lesestelle rollt nicht mehr zum Titel; der Titel bekommt den
// Fokus nur, wenn er im Bild steht. Ankunft ohne Lesestelle: Muss gerollt werden, kommt der Kopf der Karte oben ins Bild,
// auf einer Lernroute die Zeile „Station …“ davor (kartenTitelZeigen). `nachStation`: Lage des Titels, nachdem die Zeile
// oben steht; ohne sie bleibt der Titel, wo er war.
function karte(state,titelRect,{leiste=0,route=false,nachStation}={}){
 const calls={focus:[],reveal:[],scroll:[]};
 let rect=titelRect;
 const kopf={scrollIntoView:options=>calls.reveal.push(['kopf',options])};
 const station={classList:{contains:name=>name==='route-progress-note'},scrollIntoView:options=>{calls.reveal.push(['station',options]);if(nachStation)rect=nachStation;}};
 const wissenskarte={previousElementSibling:route?station:{classList:{contains:()=>false}}};
 const titel={id:'world-topic-title',parentElement:null,getBoundingClientRect:()=>rect,focus:()=>calls.focus.push('titel'),scrollIntoView:options=>calls.reveal.push(['titel',options]),closest:sel=>({'.wissenskarte-kopf':kopf,'.wissenskarte':wissenskarte})[sel]??null};
 const main={focus:()=>calls.focus.push('main')};
 mitUmgebung({
  window:{scrollTo:options=>calls.scroll.push(options)},
  document:{querySelectorAll:()=>[],getElementById:id=>({'world-topic-title':titel,'learning-main':main})[id]??null},
  history:{state},innerHeight:475,
 },{leiste},()=>restoreRouteView('world/topic/history-un'));
 return calls;
}
test('W1: returning to a saved reading position without its opener keeps the position',()=>{
 const weg=karte({wunderScroll:900,wunderFocus:'world-article-link-history-un-topic-gone'},{top:-400,bottom:-360,height:40});
 assert.deepEqual(weg,{focus:['main'],reveal:[],scroll:[{top:900,behavior:'instant'}]},'title out of view: focus the learning area, do not move');
 const sichtbar=karte({wunderScroll:0,wunderFocus:'gone'},{top:100,bottom:140,height:40});
 assert.deepEqual(sichtbar.focus,['titel']);assert.deepEqual(sichtbar.reveal,[]);
});
test('arrival on a card brings the head of the card to the top only when the title is not in view',()=>{
 assert.deepEqual(karte(null,{top:100,bottom:140,height:40}).reveal,[],'title already in view: nothing moves');
 const unten=karte(null,{top:440,bottom:480,height:40},{leiste:64});
 assert.deepEqual(unten.focus,['titel']);
 // Der Kopf, nicht die Titelzeile: Ab 900 px reicht das Bild neben dem Titel höher hinauf (Code-Prüfung PR #160, V1).
 assert.deepEqual(unten.reveal,[['kopf',{block:'start',behavior:'instant'}]],'title behind the bar: the head of the card comes to the top');
});
test('on a learning route the line „Station …“ comes to the top above the card, the head only if the title still does not fit',()=>{
 const route=karte(null,{top:440,bottom:480,height:40},{leiste:64,route:true,nachStation:{top:120,bottom:160,height:40}});
 assert.deepEqual(route.focus,['titel']);
 assert.deepEqual(route.reveal,[['station',{block:'start',behavior:'instant'}]],'the station line is on top, the title below it in view');
 const kurz=karte(null,{top:440,bottom:480,height:40},{leiste:64,route:true});
 assert.deepEqual(kurz.reveal,[['station',{block:'start',behavior:'instant'}],['kopf',{block:'start',behavior:'instant'}]],'very short window: the head comes up');
 assert.deepEqual(karte(null,{top:100,bottom:140,height:40},{route:true}).reveal,[],'title in view: nothing moves');
});

// W1 (Code-Prüfung PR #160): Nach Zurück erschien über der Karte „Weiter entdecken“, der Knopf stand 163 px tiefer als beim
// Weggehen, obwohl scrollY gleich war. Mit der gemerkten Lage (`wunderLage`) rollt die Seite um den Unterschied nach.
// `fest`: Der Knopf steht in der festen Leiste (z. B. „Reisen“ unten am Handy); er wird nie ausgeglichen (Schlussprüfung, V1).
function zurueckMitLage(state,oben,{fest=false}={}){
 const calls={scroll:[],by:[],reveal:[]};
 const leistenKasten={parentElement:null};
 const opener={dataset:{routeFocus:'world-article-link-a'},parentElement:fest?leistenKasten:null,getClientRects:()=>[{}],getBoundingClientRect:()=>({top:oben,bottom:oben+56,height:56}),focus:()=>{},scrollIntoView:options=>calls.reveal.push(options)};
 mitUmgebung({
  window:{scrollTo:options=>calls.scroll.push(options),scrollBy:options=>calls.by.push(options)},
  document:{querySelectorAll:selector=>selector==='[data-route-focus]'?[opener]:[]},
  history:{state},innerHeight:664,
 },{leiste:64,fest:new Set(fest?[leistenKasten]:[])},()=>restoreRouteView('world/topic/animal-a'));
 return calls;
}
test('W1: an opener that moved since leaving is scrolled back to where it stood',()=>{
 const lage={merker:'world-article-link-a',oben:274};
 assert.deepEqual(zurueckMitLage({wunderScroll:3559,wunderFocus:'world-article-link-a',wunderLage:lage},437).by,[{top:163,behavior:'instant'}]);
 assert.deepEqual(zurueckMitLage({wunderScroll:3559,wunderFocus:'world-article-link-a',wunderLage:lage},274.4).by,[],'less than a pixel: nothing moves');
 assert.deepEqual(zurueckMitLage({wunderScroll:3559,wunderFocus:'world-article-link-a',wunderLage:{merker:'other',oben:274}},437).by,[],'the saved place belongs to another control');
 assert.deepEqual(zurueckMitLage({wunderFocus:'world-article-link-a',wunderLage:lage},437).by,[],'no saved reading position: nothing to correct');
});
test('V1: an opener in the fixed bar is never corrected, even when the window height changed',()=>{
 const lage={merker:'world-article-link-a',oben:780};
 assert.deepEqual(zurueckMitLage({wunderScroll:1500,wunderFocus:'world-article-link-a',wunderLage:lage},861,{fest:true}).by,[],'fixed bar: the page stays at the saved reading position');
 assert.deepEqual(zurueckMitLage({wunderScroll:1500,wunderFocus:'world-article-link-a',wunderLage:lage},861).by,[{top:81,behavior:'instant'}],'same place in the page content: corrected');
});
