import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createSave,SAVE_KEY} from '../../app/progress-storage.ts';
import {worldGameBank} from '../../app/world-game-bank.ts';
import legacy from '../fixtures/legacy-habitat-three-actual-questions.json' with {type:'json'};
import {bereichOeffnen,klickNachBild} from './harness.mjs';
// Im Spielebereich lädt die App die Weltkarte (world.json) im Hintergrund, nach jedem Neuladen erneut;
// vor einem gewollten Neuladen wartet Playwright, bis keine Anfrage mehr läuft (scripts/seitenwechsel.mjs).
// Ungültige alte Reihenfolgen ersetzt die App seit Teil B durch Antworten aus der Fallenliste je Tier (rundenAntworten):
// Die falsche Antwort kommt darum aus dem, was die Runde zeigt, nicht aus den festen Antworten der Bank.

const game='world:habitats',pool=worldGameBank('habitats');
const ids=['animal-walrus','animal-orca','animal-blue-whale','animal-koala','animal-lion'];
const state=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)).progress,SAVE_KEY);
async function open(p,key=game){await bereichOeffnen(p,'games',{wennNoetig:true});await p.locator('[data-game-key="'+key+'"]').click();await p.locator('.world-game-room').waitFor();}
async function importPass(p,file,key=game){await p.getByRole('button',{name:'Entdeckerpass öffnen',exact:true}).click();await p.locator('input[type=file]').setInputFiles(file);await p.getByRole('button',{name:'Pass wiederherstellen',exact:true}).click();await p.locator('.passport-dialog').waitFor({state:'hidden'});await open(p,key);}
function unchanged(progress,pass){
 for(const key of ['notes','favorites'])assert.deepEqual(progress[key],pass.progress[key]);
 for(const id of ['memory','journey:water','world:technology'])assert.deepEqual(progress.gameSessions[id],pass.progress.gameSessions[id]);
 assert.deepEqual(progress.gameSessions[game].items,ids);assert.equal(progress.gameSessions[game].unrelated,'preserve');assert.deepEqual(progress.gameSessions[game].orders.futureField,{keep:true});
}

export async function habitatAnswerSemantics(browser,base,ready,monitor,report,shots){
 report.habitatAnswerSemantics??=[];
 for(const width of [320,1440]){
  const pass=createSave();pass.progress.settings.largeText=width===320;pass.progress.games=['memory'];pass.progress.favorites=['topic:animal-walrus'];pass.progress.notes=[{id:'old-habitat-note',text:'Vorhandene synthetische Notiz.',at:'2026-10-18T00:00:00.000Z'}];pass.progress.gameSessions.memory={open:[0],matched:[]};pass.progress.gameSessions['journey:water']={'chapter:2:note':'Unberührte Wassernotiz.'};pass.progress.gameSessions['world:technology']={items:['invention-paper'],roundAnswer:'Alte Auswahl',orders:{future:{keep:true}}};pass.progress.gameSessions[game]={items:ids,index:0,roundAnswer:'Arktis',roundDone:false,orders:{...Object.fromEntries(legacy.questions.map(q=>[q.id,[...q.answers].reverse()])),futureField:{keep:true}},unrelated:'preserve'};pass.progress.review['world-game:habitats:animal-walrus']={correct:false,seen:2,due:'2026-10-18'};
  const file=shots+'/synthetic-old-habitat-'+width+'.json';await fs.writeFile(file,JSON.stringify(pass,null,2)+'\n');
  let context=await browser.newContext({viewport:{width,height:950},hasTouch:width===320,reducedMotion:'reduce',acceptDownloads:true}),p=await context.newPage();monitor(p);p.setDefaultTimeout(20000);
  try{
   await p.goto(base);await ready(p);await importPass(p,file);const room=p.locator('.world-game-room');
   await room.getByText('Richtig!',{exact:true}).waitFor();await room.getByText(/Deine frühere Antwort „Arktis“ passt fachlich/).waitFor();
   assert.equal(await room.locator('.quiz-answer.is-correct').getAttribute('aria-pressed'),'true');assert.equal(await room.locator('.quiz-answer.is-correct>span:nth-of-type(2)').innerText(),'Arktische Küsten und Meere');assert.equal(await room.locator('.quiz-answer').filter({has:p.getByText('Arktis',{exact:true})}).count(),0);
   let progress=await state(p);unchanged(progress,pass);assert.equal(progress.gameSessions[game].roundAnswer,'Arktis');assert.deepEqual(progress.games,pass.progress.games);assert.deepEqual(progress.review,pass.progress.review,'opening/importing does not fabricate a new correct review or stamp');
   // Neuladen im offenen Spiel zeigt dasselbe Spiel, ohne „Fortsetzen“ (eigene Adresse fürs Spiel, W2).
   await p.reload();await ready(p);await room.getByText('Richtig!',{exact:true}).waitFor();assert.equal((await state(p)).gameSessions[game].roundAnswer,'Arktis');
   await p.getByRole('button',{name:'Entdeckerpass öffnen',exact:true}).click();const downloading=p.waitForEvent('download');await p.getByRole('button',{name:'Entdeckerpass sichern',exact:true}).click();const downloaded=shots+'/actual-habitat-download-'+width+'.json';await(await downloading).saveAs(downloaded);const exported=JSON.parse(await fs.readFile(downloaded,'utf8'));unchanged(exported.progress,pass);assert.equal(exported.progress.gameSessions[game].roundAnswer,'Arktis');assert.deepEqual(exported.progress.games,pass.progress.games);
   await context.close();context=await browser.newContext({viewport:{width,height:950},hasTouch:width===320,reducedMotion:'reduce',acceptDownloads:true});p=await context.newPage();monitor(p);p.setDefaultTimeout(20000);await p.goto(base);await ready(p);await importPass(p,downloaded);const restored=p.locator('.world-game-room');await restored.getByText('Richtig!',{exact:true}).waitFor();await restored.screenshot({path:shots+'/habitat-accepted-old-arctic-'+width+'.png'});
   for(let index=0;index<ids.length;index++){
    const q=pool.find(q=>q.id===ids[index]);await restored.getByRole('heading',{name:q.prompt,exact:true}).waitFor();assert.equal((await state(p)).games.includes(game),false,'no game stamp before all five tasks');
    if(index){const shown=await restored.locator('.quiz-answer>span:nth-of-type(2)').allInnerTexts(),wrong=shown.find(a=>a!==q.answers[q.correct]);assert.equal(shown.length,3,'alte Runde ohne Stufe: Entdecker mit drei Antworten');assert(wrong&&shown.includes(q.answers[q.correct]));await klickNachBild(restored.locator('.quiz-answer').filter({has:p.getByText(wrong,{exact:true})}));await restored.getByText('Noch nicht ganz. Versuch es noch einmal!',{exact:true}).waitFor();assert.equal(await restored.getByRole('button',{name:'Nächste Aufgabe',exact:true}).count(),0);await klickNachBild(restored.locator('.quiz-answer').filter({has:p.getByText(q.answers[q.correct],{exact:true})}));await restored.getByText('Richtig!',{exact:true}).waitFor();}
    await klickNachBild(restored.getByRole('button',{name:index===4?'Spielstempel sammeln':'Nächste Aufgabe',exact:true}));
   }
   await restored.getByRole('heading',{name:'Eine ganze Runde gelöst!',exact:true}).waitFor();progress=await state(p);unchanged(progress,pass);assert(progress.games.includes(game));assert(progress.games.includes('memory'));assert.equal(progress.review['world-game:habitats:animal-walrus'].correct,true);assert.equal(progress.review['world-game:habitats:animal-walrus'].seen,pass.progress.review['world-game:habitats:animal-walrus'].seen+1,'only the actual accepted-old-answer advance records one new review');for(const id of ids.slice(1)){assert.equal(progress.review['world-game:habitats:'+id].seen,1,'wrong/correct/advance is one attempt');assert.equal(progress.review['world-game:habitats:'+id].correct,false,'a first mistake remains visible to voluntary review');}assert.equal(progress.gameSessions[game].roundDone,true);
   await p.reload();await ready(p);await open(p);await p.locator('.world-game-room').getByRole('heading',{name:'Eine ganze Runde gelöst!',exact:true}).waitFor();assert((await state(p)).games.includes(game));
   const blue=structuredClone(pass);blue.progress.gameSessions[game].index=2;blue.progress.gameSessions[game].roundAnswer='Arktis';blue.progress.games=['memory',game];const blueFile=shots+'/synthetic-blue-whale-old-wrong-'+width+'.json';await fs.writeFile(blueFile,JSON.stringify(blue,null,2)+'\n');await importPass(p,blueFile);const negative=p.locator('.world-game-room');await negative.getByText(/Deine frühere Auswahl „Arktis“ gehört nicht mehr/).waitFor();assert.equal(await negative.getByText('Richtig!',{exact:true}).count(),0);assert.equal(await negative.getByRole('button',{name:'Nächste Aufgabe',exact:true}).count(),0);progress=await state(p);assert.equal(progress.gameSessions[game].roundAnswer,'Arktis');assert(progress.games.includes(game),'previously earned stamp survives a factual correction');unchanged(progress,blue);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+2),false);
   report.habitatAnswerSemantics.push({width,large:width===320,realImportReloadDownloadAndFreshImport:true,oldArcticAcceptedForWalrus:true,noAutomaticReviewOrStamp:true,fiveTaskRoundCompleted:true,acceptedOldReviewBefore:pass.progress.review['world-game:habitats:animal-walrus'].seen,acceptedOldReviewAfterCompletion:3,eachCurrentWrongCorrectAdvanceCountsOnce:true,blueWhaleArcticNotAccepted:true,previousEarnedStampAndOtherStatesRetained:true});
  }finally{await context.close();}
 }
 await foodOldAnswer(browser,base,ready,monitor,report,shots);
 report.checks.push('Semantic habitat regression: real old Walrus Arctic import/reload/download/fresh import and five-task completion at320large/1440; blue-whale Arctic stays incorrect; earned progress and unrelated states retained');
}

// Futter-Fall (B1 aus der Schlussprüfung zu Fleisch-Paket 1, eingebaut mit Paket 2): Eine gespeicherte Runde mit der alten
// Löwen-Antwort „Fleisch“ bleibt nach Import und Neuladen richtig, „Nächste Aufgabe“ geht weiter, der Stempel kommt erst nach
// allen fünf Aufgaben, die angenommene alte Antwort zählt einmal als Wiederholung, und die alte Reihenfolge ohne heutige
// Antwort wird ersetzt (Code-Prüfung beim Einbau, K1). Dazu die alte Giraffen-Antwort „Pflanzen“ (seit Paket 2 „Akazienblätter“). Nur 320 px mit großer Schrift:
// Der Weg ist derselbe wie beim Lebensraum, die Breiten prüft der Fall oben.
async function foodOldAnswer(browser,base,ready,monitor,report,shots){
 const food='world:food',foodPool=worldGameBank('food'),foodIds=['animal-lion','animal-giraffe','animal-koala','animal-polar-bear','animal-cheetah'],width=320;
 const pass=createSave();pass.progress.settings.largeText=true;pass.progress.games=['memory'];pass.progress.notes=[{id:'old-food-note',text:'Vorhandene synthetische Notiz.',at:'2026-11-29T00:00:00.000Z'}];pass.progress.gameSessions.memory={open:[0],matched:[]};pass.progress.gameSessions[food]={items:foodIds,index:0,roundAnswer:'Fleisch',roundDone:false,orders:{'animal-lion':['Pflanzen','Fleisch','Bambus'],'animal-giraffe':['Krill','Pflanzen','Zebras und Gnus']}};
 const file=shots+'/synthetic-old-food-lion-'+width+'.json';await fs.writeFile(file,JSON.stringify(pass,null,2)+'\n');
 const context=await browser.newContext({viewport:{width,height:950},hasTouch:true,reducedMotion:'reduce'}),p=await context.newPage();monitor(p);p.setDefaultTimeout(20000);
 const richtig=id=>{const q=foodPool.find(q=>q.id===id);return q.answers[q.correct];};
 try{
  await p.goto(base);await ready(p);await importPass(p,file,food);const room=p.locator('.world-game-room');
  await room.getByText('Richtig!',{exact:true}).waitFor();await room.getByText(/Deine frühere Antwort „Fleisch“ passt fachlich/).waitFor();
  assert.equal(await room.locator('.quiz-answer.is-correct>span:nth-of-type(2)').innerText(),richtig('animal-lion'));assert.equal(richtig('animal-lion'),'Zebras und Gnus');assert.equal(await room.locator('.quiz-answer').filter({has:p.getByText('Fleisch',{exact:true})}).count(),0);assert.equal(await room.locator('.quiz-answer').count(),3,'die alte Reihenfolge ohne heutige Antwort wird ersetzt');
  let progress=await state(p);assert.equal(progress.gameSessions[food].roundAnswer,'Fleisch');assert.deepEqual(progress.games,['memory'],'Import vergibt keinen Stempel');assert.deepEqual(progress.notes,pass.progress.notes);
  await p.reload();await ready(p);await room.getByText('Richtig!',{exact:true}).waitFor();assert.equal((await state(p)).gameSessions[food].roundAnswer,'Fleisch');
  for(let index=0;index<foodIds.length;index++){
   const q=foodPool.find(q=>q.id===foodIds[index]);await room.getByRole('heading',{name:q.prompt,exact:true}).waitFor();assert.equal((await state(p)).games.includes(food),false,'kein Stempel vor der fünften Aufgabe');
   if(index){await klickNachBild(room.locator('.quiz-answer').filter({has:p.getByText(richtig(q.id),{exact:true})}));await room.getByText('Richtig!',{exact:true}).waitFor();}
   await klickNachBild(room.getByRole('button',{name:index===4?'Spielstempel sammeln':'Nächste Aufgabe',exact:true}));
  }
  await room.getByRole('heading',{name:'Eine ganze Runde gelöst!',exact:true}).waitFor();progress=await state(p);assert(progress.games.includes(food));assert(progress.games.includes('memory'));assert.deepEqual(progress.notes,pass.progress.notes);assert.equal(progress.review['world-game:food:animal-lion']?.seen,1,'die angenommene alte Antwort zählt beim Weitergehen genau einmal');assert.equal(progress.review['world-game:food:animal-lion'].correct,true);assert.deepEqual(progress.gameSessions.memory,pass.progress.gameSessions.memory);
  const giraffe=structuredClone(pass);giraffe.progress.gameSessions[food].index=1;giraffe.progress.gameSessions[food].roundAnswer='Pflanzen';const giraffeFile=shots+'/synthetic-old-food-giraffe-'+width+'.json';await fs.writeFile(giraffeFile,JSON.stringify(giraffe,null,2)+'\n');
  await importPass(p,giraffeFile,food);await room.getByRole('heading',{name:foodPool.find(q=>q.id==='animal-giraffe').prompt,exact:true}).waitFor();await room.getByText('Richtig!',{exact:true}).waitFor();await room.getByText(/Deine frühere Antwort „Pflanzen“ passt fachlich/).waitFor();
  assert.equal(await room.locator('.quiz-answer.is-correct>span:nth-of-type(2)').innerText(),'Akazienblätter');assert.equal(await room.locator('.quiz-answer').count(),3);assert.equal((await state(p)).gameSessions[food].roundAnswer,'Pflanzen');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+2),false);
  await room.screenshot({path:shots+'/food-accepted-old-giraffe-'+width+'.png'});
  report.habitatAnswerSemantics.push({width,large:true,food:true,oldLionMeatAcceptedAfterImportAndReload:true,noStampBeforeFifthTask:true,fiveTaskRoundCompleted:true,oldGiraffePlantsAccepted:true,oldOrdersReplaced:true,acceptedOldReviewOnce:true});
 }finally{await context.close();}
}
