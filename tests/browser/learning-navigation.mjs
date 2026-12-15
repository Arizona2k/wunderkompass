import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {tasteAuf} from './harness.mjs';

const ready=page=>page.locator('[aria-label="Entdeckerpass öffnen"]:not([disabled])').waitFor();
const save=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('erde-entdecken:save:v3')).progress);
const preserved=progress=>Object.fromEntries(['notes','favorites','settings','chapters','completedChapters','journeys'].map(key=>[key,progress[key]]));
async function activate(page,control,touch){
 await control.scrollIntoViewIfNeeded();
 // A tap must establish its own actual opener: do not pre-focus a touch control.
 if(touch)await control.tap();else await tasteAuf(control);
}
async function activateWithReadingPosition(page,control,touch){
 // Observe the real trusted activation before the application click handler.
 // Preparatory scroll can change during actionability/focus or pending layout;
 // product history must never supply its own expected return position.
 const key='__wkReadingPositionCapture';
 const expected=await control.evaluate((element,key)=>{
  if(Object.hasOwn(window,key))throw Error('Previous reading capture was not cleared');
  const state={hash:location.hash,focusKey:element.dataset.routeFocus??null,preparatoryScroll:scrollY,actual:null};
  const listener=event=>{
   const r=element.getBoundingClientRect(),bodyHeight=document.body.scrollHeight,maximumScroll=document.documentElement.scrollHeight-innerHeight;
   state.actual={hash:location.hash,focusKey:element.dataset.routeFocus??null,scroll:scrollY,bodyHeight,maximumScroll,opener:{top:r.top,bottom:r.bottom,height:r.height},trusted:event.isTrusted,exactOpener:event.currentTarget===element&&element.contains(event.target)};
  };
  state.cleanup=()=>element.removeEventListener('click',listener,true);
  window[key]=state;element.addEventListener('click',listener,{capture:true,once:true});
  return {hash:state.hash,focusKey:state.focusKey};
 },key);
 let observed;
 try{
  await activate(page,control,touch);
  observed=await page.evaluate(key=>{const state=window[key];return state?{preparatoryScroll:state.preparatoryScroll,...state.actual}:null;},key);
 }finally{await page.evaluate(key=>{window[key]?.cleanup();delete window[key];},key);}
 assert(observed?.trusted&&observed.exactOpener,'reading position comes from the actual trusted opener activation');
 assert.equal(observed.hash,expected.hash,'reading position is measured before navigation');assert.equal(observed.focusKey,expected.focusKey);
 assert(Number.isFinite(observed.scroll)&&observed.scroll>=0,'actual activation reading position is finite');
 return observed;
}
// Rückkehr an die Lesestelle heißt: Der Knopf, mit dem das Kind die Seite verließ, steht wieder dort im Fenster, wo er beim
// echten Tippen stand (`departure.opener.top` aus activateWithReadingPosition). Bis PR #160 prüfte dieser Test die Rollhöhe.
// Erscheint nach Zurück über dem Knopf etwas Neues („Weiter entdecken“, 85 bis 139 px), stand der Knopf bei gleicher
// Rollhöhe um so viel tiefer, und der Test war trotzdem grün. Die App gleicht das seither aus (`wunderLage` in
// app/hash-route.ts); gemessen wird, was das Kind sieht. Die Rollhöhe steht weiter im Bericht und in der Fehlermeldung.
async function returned(page,hash,opener,departure){
 const scroll=departure.scroll,top=departure.opener.top;
 await page.waitForFunction(hash=>location.hash===hash,hash);
 await opener.waitFor();
 await page.waitForFunction(element=>document.activeElement===element,await opener.elementHandle());
 const openerVisibility=await opener.evaluate(element=>{const r=element.getBoundingClientRect(),oversized=r.height>innerHeight;return {height:r.height,viewportHeight:innerHeight,oversized,visible:oversized?r.bottom>0&&r.top<innerHeight:r.top>=0&&r.bottom<=innerHeight};});
 // Keep the original complete-visibility predicate for every fitting opener.
 // An oversized card can only intersect the viewport; exact trusted departure
 // scroll and returned focus remain mandatory below, including at native zoom.
 assert(openerVisibility.visible,'actual returned opener is visible');
 const first=await page.evaluate(()=>scrollY),started=performance.now();
 // Focus can precede the asynchronous history/layout scroll completion.
 // Await the reading position (opener within 8 px of its place at departure); a lasting wrong position still fails.
 try{await page.waitForFunction(([element,expected])=>Math.abs(element.getBoundingClientRect().top-expected)<8,[await opener.elementHandle(),top]);}
 catch(error){
  // Preserve the original 20-second/8-pixel predicate. A final screenshot alone
  // cannot reveal the expected position, clipping, saved history or a late
  // layout change. Record these actual values before the caller closes the page.
  error.originalReturnPosition={hash,expectedTop:top,departureScroll:scroll,firstMeasuredScroll:first,completionWaitMs:performance.now()-started,...await page.evaluate(opener=>{
   const r=opener?.getBoundingClientRect();
   return {actualHash:location.hash,actualScroll:scrollY,viewport:{width:innerWidth,height:innerHeight},bodyHeight:document.body.scrollHeight,maximumScroll:document.documentElement.scrollHeight-innerHeight,history:history.state,active:document.activeElement?.outerHTML,opener:r?{top:r.top,bottom:r.bottom,height:r.height,focused:opener===document.activeElement}:null,fontsStatus:document.fonts.status,disclosures:[...document.querySelectorAll('details[data-history-disclosure]')].map(el=>({id:el.dataset.historyDisclosure,open:el.open,height:el.getBoundingClientRect().height})),pendingImages:[...document.images].filter(img=>!img.complete).map(img=>({src:img.getAttribute('src'),width:img.width,height:img.height}))};
  },await opener.elementHandle()).catch(observationError=>({observationFailure:String(observationError)}))};
  // Die Messwerte stehen auch in der Meldung selbst: Der Runner zeigt nur sie, und ohne erwartete und gemessene Lage war
  // der späte Fund aus PR #160 (Rollhöhe statt Lage des Öffners) erst über Proben im Scratchpad zu verstehen.
  const lage=error.originalReturnPosition,meldung=new Error('Rückweg nicht an der Lesestelle: '+JSON.stringify({hash,erwartetOben:top,gemessenOben:lage.opener?.top??null,scrollBeimWeggehen:scroll,scrollJetzt:lage.actualScroll??null,aktiv:String(lage.active??lage.observationFailure??'').slice(0,160)})+' · '+String(error.message).split('\n')[0],{cause:error});
  meldung.originalReturnPosition=lage;
  throw meldung;
 }
 const actual=await opener.evaluate(element=>({top:element.getBoundingClientRect().top,scroll:scrollY,history:history.state,active:document.activeElement?.outerHTML,bodyHeight:document.body.scrollHeight}));assert(Math.abs(actual.top-top)<8,'original reading position is restored: '+JSON.stringify({expectedTop:top,departureScroll:scroll,...actual}));
 assert(await opener.evaluate(element=>document.activeElement===element),'scroll completion preserves exact returned opener focus');
 const returnedFocus=await opener.evaluate(element=>{const s=getComputedStyle(element);return{readingCard:element.dataset.routeFocus?.startsWith('world-topic-')===true,outlineStyle:s.outlineStyle,outlineWidth:parseFloat(s.outlineWidth),outlineColor:s.outlineColor,focusVisible:element.matches(':focus-visible')};});
 if(returnedFocus.readingCard)assert(returnedFocus.outlineStyle!=='none'&&returnedFocus.outlineWidth>=2&&!['transparent','rgba(0, 0, 0, 0)'].includes(returnedFocus.outlineColor),'actual returned reading card has a visible focus indicator');
 return {expectedTop:top,finalMeasuredTop:actual.top,departureScroll:scroll,firstMeasuredScroll:first,finalMeasuredScroll:actual.scroll,completionWaitMs:performance.now()-started,openerVisibility,returnedFocus};
}
export async function chapterLaboratoryReturnPage(page,base,{touch=false,shots=null,engine='chromium'}={}){
 const rows=[];
 for(const item of [
  {chapter:'journeys/water/1',path:'labs/water',label:'Im Forscherlabor ausprobieren · Wasserkreislauf',focus:'water-lab'},
  {chapter:'journeys/nature/1',path:'labs',label:'Alle Forscherlabore ansehen',focus:'nature-lab'}
 ]){
  await page.goto(base+'/#'+item.chapter);await ready(page);await page.locator('.journey-reader').waitFor();
  // Measure the fully loaded reading view. Before task/text readiness, the
  // loading view can still move the opener and the real click saves a different
  // departure position. Two render frames finish the existing scheduled restore.
  await page.locator('[data-chapter-inquiry]').waitFor();
  await page.getByText('Die Erklärung kommt gleich …',{exact:true}).waitFor({state:'hidden'});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const opener=page.locator('[data-route-focus="'+item.focus+'"]');assert.equal(await opener.innerText(),item.label);
  await opener.evaluate(element=>element.scrollIntoView({block:'center',behavior:'instant'}));const preparatoryScroll=await page.evaluate(()=>scrollY),before=preserved(await save(page));
  const departure=await activateWithReadingPosition(page,opener,touch);await page.waitForFunction(hash=>location.hash==='#'+hash,item.path);
  if(item.path==='labs/water'){
   await page.getByRole('heading',{name:'Wasserkreislauf',exact:true,level:1}).waitFor();
   const input=page.locator('#active-research-lab').getByRole('slider').first();
   const initial=Number(await input.getAttribute('aria-valuenow')),maximum=Number(await input.getAttribute('aria-valuemax'));assert(Number.isFinite(initial)&&Number.isFinite(maximum),'actual accessible slider has numeric values');
   await input.focus();await page.keyboard.press(initial>=maximum?'ArrowLeft':'ArrowRight');
   assert.notEqual(Number(await input.getAttribute('aria-valuenow')),initial,'actual laboratory model responds before returning');
  }else await page.locator('.research-grid').waitFor();
  await activate(page,page.getByRole('button',{name:'Zurück zu deinem Ausgangskapitel',exact:true}),touch);
  const firstReturn=await returned(page,'#'+item.chapter,opener,departure);assert.deepEqual(preserved(await save(page)),before,'chapter stamps, saved resume and personal data stay unchanged');
  await page.goForward();await page.waitForFunction(hash=>location.hash==='#'+hash,item.path);await page.reload();await ready(page);
  await activate(page,page.getByRole('button',{name:'Zurück zu deinem Ausgangskapitel',exact:true}),touch);
  const reloadedReturn=await returned(page,'#'+item.chapter,opener,departure);assert.deepEqual(preserved(await save(page)),before);
  if(shots)await page.screenshot({path:path.join(shots,`journey-engine-${engine}-chapter-lab-return-${item.focus}-${page.viewportSize().width}.png`),animations:'disabled'});
  rows.push({chapter:item.chapter,target:item.path,actualBackForwardReloadReturn:true,preparatoryScroll,departure,firstReturn,reloadedReturn,touch,personalDataAndChaptersUnchanged:true});
 }
 await page.goto(base+'/#labs/water');await ready(page);await page.locator('#lab-heading').waitFor();
 assert.equal(await page.getByRole('button',{name:'Zurück zu deinem Ausgangskapitel',exact:true}).count(),0,'a direct laboratory entry has no fabricated chapter origin');
 return rows;
}
async function selectionFields(page){return page.locator('.world-filter').evaluate(root=>({query:root.querySelector('input').value,group:root.querySelector('[aria-label="Tiergruppe"]')?.value,habitat:root.querySelector('[aria-label="Lebensraum"]')?.value}));}
// Rückweg über der Karte (app/kern/karte/rueckweg.tsx): Kam das Kind von seiner Auswahl, heißt der Link „Zurück“
// und trägt den Fokus-Schlüssel der Auswahl; direkt geöffnet heißt er wie die Welt.
const zurAuswahl=page=>page.getByRole('navigation',{name:'Rückweg',exact:true}).getByRole('link',{name:'Zurück',exact:true}).and(page.locator('[data-route-focus="world-return-selection"]'));
export async function worldSelectionReturnPage(page,base,{touch=false,shots=null,engine='chromium',capture=null}={}){
 const catalogue=JSON.parse(await fs.readFile(new URL('../../app/world-index.json',import.meta.url),'utf8')),animalCount=catalogue.filter(topic=>topic.category==='animals').length;
 await page.goto(base+'/#world/animals/page/2');await ready(page);await page.getByText(`${animalCount} passende Entdeckerkarten · Seite 2 von ${Math.ceil(animalCount/12)}`,{exact:true}).waitFor();
 const orca=page.locator('[data-route-focus="world-topic-animal-orca"]');await orca.evaluate(element=>element.scrollIntoView({block:'center',behavior:'instant'}));
 const preparatoryScroll=await page.evaluate(()=>scrollY),before=preserved(await save(page)),initialFields=await selectionFields(page);
 const departure=await activateWithReadingPosition(page,orca,touch);await page.locator('#world-topic-title').waitFor();
 await activate(page,zurAuswahl(page),touch);
 const firstReturn=await returned(page,'#world/animals/page/2',orca,departure);assert.deepEqual(await selectionFields(page),initialFields);assert.deepEqual(preserved(await save(page)),before);
 // Keep the original centered and filtered/reload paths. Add the actual
 // fully-visible-at-the-bottom geometry which previously recentered239px.
 // Two CSS pixels inside makes this a genuine fully-visible positive even
 // when Firefox's trusted touch scroll rounds by a fraction of a pixel.
 // Seit Teilschritt 1 deckt am Handy die feste Leiste den unteren Rand ab; die sichtbare
 // Kante ist ihre Oberkante (scroll-padding-bottom), nicht der Fensterrand.
 await orca.evaluate(element=>{const edge=innerHeight-(parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom)||0);element.scrollIntoView({block:'end',behavior:'instant'});const r=element.getBoundingClientRect();if(r.height<=edge)window.scrollBy({top:r.bottom-edge+2,behavior:'instant'});});
 const edgeDeparture=await activateWithReadingPosition(page,orca,touch),edgeHeight=await page.evaluate(()=>innerHeight-(parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom)||0));
 try{if(edgeDeparture.opener.height<=edgeHeight){assert(edgeDeparture.opener.top>=0&&edgeDeparture.opener.bottom<=edgeHeight,'fitting reading card is fully visible at trusted edge departure');assert(edgeHeight-edgeDeparture.opener.bottom<8,'actual edge lies inside the old eight-pixel recentering reserve, not another centered card');}}
 catch(error){error.actualWorldCardEdgeDeparture={...edgeDeparture,viewportHeight:edgeHeight};throw error;}
 await page.locator('#world-topic-title').waitFor();await activate(page,zurAuswahl(page),touch);
 const edgeReturn=await returned(page,'#world/animals/page/2',orca,edgeDeparture);assert.deepEqual(await selectionFields(page),initialFields);assert.deepEqual(preserved(await save(page)),before);
 if(shots)await page.screenshot({path:path.join(shots,`journey-links-world-card-edge-return-${engine}-${page.viewportSize().width}.png`),animations:'disabled'});
 const search=page.getByRole('textbox',{name:'Entdeckerkarten durchsuchen',exact:true});
 if(touch)await search.tap();else await search.focus();await page.keyboard.type('Orca');
 await page.waitForFunction(()=>location.hash==='#world/animals/page/1');await orca.waitFor();
 await activate(page,page.locator('.world-animal-filters>summary'),touch);
 await page.getByRole('combobox',{name:'Tiergruppe',exact:true}).selectOption('Säugetiere');
 const habitat=catalogue.find(topic=>topic.id==='animal-orca').habitat;
 await page.getByRole('combobox',{name:'Lebensraum',exact:true}).selectOption(habitat);await orca.waitFor();
 const fields=await selectionFields(page);assert.deepEqual(fields,{query:'Orca',group:'Säugetiere',habitat});
 await orca.evaluate(element=>element.scrollIntoView({block:'center',behavior:'instant'}));const filteredPreparatoryScroll=await page.evaluate(()=>scrollY);
 const filteredDeparture=await activateWithReadingPosition(page,orca,touch);await page.locator('#world-topic-title').waitFor();await page.reload();await ready(page);
 await activate(page,zurAuswahl(page),touch);
 const filteredReturn=await returned(page,'#world/animals/page/1',orca,filteredDeparture);assert.deepEqual(await selectionFields(page),fields);assert.deepEqual(preserved(await save(page)),before);
 const actualCapture=capture?await capture():null;
 if(shots&&!capture)await page.screenshot({path:path.join(shots,`journey-engine-${engine}-filtered-world-selection-return-${page.viewportSize().width}.png`),animations:'disabled'});
 await page.goto(base+'/#world/topic/animal-orca');await ready(page);await page.locator('#world-topic-title').waitFor();
 assert.equal(await zurAuswahl(page).count(),0,'direct article entry has an honest general fallback');
 await activate(page,page.getByRole('navigation',{name:'Rückweg',exact:true}).getByRole('link',{name:'Die Tierwelt',exact:true}),touch);await page.locator('#world-results').waitFor();
 assert.deepEqual(await selectionFields(page),{query:'',group:'Alle',habitat:'Alle'});
 return {preparatoryScroll,departure,firstReturn,edgeDeparture,edgeReturn,actualViewportEdgeReadingReturn:true,filteredPreparatoryScroll,filteredDeparture,filteredReturn,actualPage2OrcaSelectionReturn:true,realTypedQueryAndSelectedFiltersRetained:true,actualArticleReloadReturn:true,visibleFocusAndReadingPosition:true,directEntryGeneralFallback:true,touch,personalDataUnchanged:true,...(actualCapture?{actualCapture}:{})};
}

export async function equivalentAnimalHabitatsPage(page,base,{touch=false}={}){
 const catalogue=JSON.parse(await fs.readFile(new URL('../../app/world-index.json',import.meta.url),'utf8')),rows=[];
 await page.goto(base+'/#world/animals');await ready(page);const before=preserved(await save(page));await activate(page,page.locator('.world-animal-filters>summary'),touch);
 const select=page.getByRole('combobox',{name:'Lebensraum',exact:true}),options=await select.locator('option').allTextContents();
 for(const[canonical,variants,mustInclude]of[
  ['Wiesen und Gärten',['Wiesen & Gärten','Wiesen und Gärten'],['animal-honey-bee','animal-garden-cross-spider']],
  // Der Axolotl lebt seit 30.11.2026 genauer in „Seen und Kanäle“ (eigene Gruppe); das Schnabeltier bleibt hier (Tier-Fallen Entwurf 2).
  ['Flüsse und Seen',['Flüsse & Seen','Flüsse und Seen'],['animal-platypus']]
 ]){
  assert(options.includes(canonical));assert(!options.includes(variants[0]),'the duplicate wording is not a second choice');await select.selectOption(canonical);
  const expected=catalogue.filter(topic=>topic.category==='animals'&&variants.includes(topic.habitat)).map(topic=>topic.id).sort(),actual=await page.locator('.world-topic-tile').evaluateAll(nodes=>nodes.map(node=>node.dataset.routeFocus.replace('world-topic-','')).sort());assert.deepEqual(actual,expected);for(const id of mustInclude)assert(actual.includes(id),'both previously separated entries appear together');
  for(const id of actual){const tile=page.locator('[data-route-focus="world-topic-'+id+'"]');assert((await tile.locator('.world-tile-meta').innerText()).includes(catalogue.find(topic=>topic.id===id).habitat),'original detailed habitat wording stays');}rows.push({canonical,actualTopics:actual,originalDetailsRetained:true});
 }
 const aliases=['Wiesen & Gärten','Wiesen und Gärten','Flüsse & Seen','Flüsse und Seen'];for(const habitat of new Set(catalogue.filter(topic=>topic.category==='animals'&&!aliases.includes(topic.habitat)).map(topic=>topic.habitat)))assert(options.includes(habitat),'other habitat groups are not merged');
 await activate(page,page.getByRole('button',{name:'Alle Welten',exact:true}),touch);await activate(page,page.locator('[data-route-focus="world-category-inventions"]'),touch);assert.equal(await page.locator('.world-animal-filters').count(),0);await page.getByText(`${catalogue.filter(topic=>topic.category==='inventions').length} passende Entdeckerkarten · Seite 1 von ${Math.ceil(catalogue.filter(topic=>topic.category==='inventions').length/12)}`,{exact:true}).waitFor();assert.deepEqual(preserved(await save(page)),before);
 return {groups:rows,otherGroupsRetained:true,animalFiltersDoNotAffectInventions:true,personalDataUnchanged:true};
}

export async function volcanoChapterDestinationsPage(page,base,{touch=false}={}){
 const rows=[];for(let index=0;index<5;index++){
  const route='journeys/volcanoes/'+(index+1),target=index===3?'labs/plates':'labs/volcano';await page.goto(base+'/#'+route);await ready(page);await page.locator('[data-chapter-inquiry="volcanoes:'+index+'"]').waitFor();
  const link=page.locator('.journey-chapter-link a');assert.equal(await link.getAttribute('href'),'#'+target,'existing canonical related destination is a relevant model, not an empty book query');await link.evaluate(element=>element.scrollIntoView({block:'center',behavior:'instant'}));const preparatoryScroll=await page.evaluate(()=>scrollY),before=preserved(await save(page));
  const departure=await activateWithReadingPosition(page,link,touch);await page.waitForFunction(hash=>location.hash===hash,'#'+target);await page.locator('#lab-heading').waitFor();await page.locator('#active-research-lab').waitFor();await activate(page,page.getByRole('button',{name:'Zurück zu deinem Ausgangskapitel',exact:true}),touch);const returnedView=await returned(page,'#'+route,link,departure);assert.deepEqual(preserved(await save(page)),before);rows.push({route,target,actualBodyLinkAndExplicitChapterReturn:true,preparatoryScroll,departure,returnedView});
 }return rows;
}

export async function chapterImageSingleRequestPage(page,base){
 // Hold the actual chapter photo through mount. Reassigning the same src on
 // attachment used to abort Firefox's first request before any route change.
 const url=base+'/photos/volcano.jpg',body=await fs.readFile(path.resolve(process.env.QA_DIST??'dist','photos/volcano.jpg'));
 const requests=[],failures=[],responses=[],deliveries=[];let mountAssignments=[];
 const observeChapterPhotoMount=()=>{
  window.__wkChapterPhotoMountObserver?.disconnect();
  window.__wkChapterPhotoMount=[];
  const observer=new MutationObserver(rows=>{for(const row of rows)if(row.target.matches('figure.chapter-photo img'))window.__wkChapterPhotoMount.push({old:row.oldValue,src:row.target.getAttribute('src'),connected:row.target.isConnected});});
  window.__wkChapterPhotoMountObserver=observer;
  observer.observe(document,{subtree:true,attributes:true,attributeOldValue:true,attributeFilter:['src']});
 };
 // Hash navigation can keep the current document. Observe it as well as any
 // later new document; never rely on a future init script having already run.
 await page.addInitScript(observeChapterPhotoMount);
 await page.evaluate(observeChapterPhotoMount);
 const request=value=>{if(value.url()===url)requests.push(value);};
 const failed=value=>{if(value.url()===url)failures.push(value.failure()?.errorText);};
 const response=value=>{if(value.url()===url)responses.push(value);};
 const held=route=>{const delivery=(async()=>{await new Promise(resolve=>setTimeout(resolve,3000));await route.fulfill({status:200,contentType:'image/jpeg',body});})();deliveries.push(delivery);return delivery;};
 page.on('request',request);page.on('requestfailed',failed);page.on('response',response);await page.route(url,held);
 try{
  await page.goto(base+'/#journeys/volcanoes/1');await ready(page);await page.locator('[data-chapter-inquiry="volcanoes:0"]').waitFor();
  const image=page.locator('.chapter-photo img');await image.waitFor();
  const decoded=await image.evaluate(async node=>{await node.decode();return{complete:node.complete,width:node.naturalWidth,height:node.naturalHeight,src:node.getAttribute('src')};});
  await Promise.all(deliveries);assert(decoded.complete&&decoded.width>0&&decoded.height>0);assert.equal(decoded.src,'/photos/volcano.jpg');
  mountAssignments=await page.evaluate(()=>window.__wkChapterPhotoMount);assert.equal(mountAssignments.length,1);assert(mountAssignments.every(row=>row.connected&&row.old===null&&row.src==='/photos/volcano.jpg'),'chapter photo source is assigned once after attachment, without a same-source restart');
  assert.equal(deliveries.length,1,'the actual chapter JPEG passes through the controlled held delivery');assert.equal(requests.length,1,'a chapter photo has one uninterrupted request through attachment');assert.deepEqual(failures,[]);assert.equal(responses.length,1);assert.equal(responses[0].status(),200);assert.match(responses[0].headers()['content-type'],/^image\/jpeg/);
  const actual=await responses[0].body();assert(actual.equals(body),'whole actual chapter JPEG, not a placeholder');
  return{route:'journeys/volcanoes/1',requests:requests.length,actualControlledDeliveries:deliveries.length,mountAssignments,controlledDelayMS:3000,decoded,bytes:actual.length,sha256:createHash('sha256').update(actual).digest('hex'),uninterrupted:true};
 }catch(error){error.originalChapterPhotoMount={requests:requests.length,failures,mountAssignments};throw error;
 }finally{await Promise.allSettled(deliveries);await page.unroute(url,held);page.off('request',request);page.off('requestfailed',failed);page.off('response',response);}
}
