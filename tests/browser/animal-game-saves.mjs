import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createSave,SAVE_KEY} from '../../app/progress-storage.ts';
import {worldGameBank} from '../../app/world-game-bank.ts';
import retained from '../fixtures/retained-animal-game-before-expansion.json' with {type:'json'};
import {bereichOeffnen,klickNachBild} from './harness.mjs';
// Im Spielebereich lädt die App die Weltkarte (world.json) im Hintergrund, nach jedem Neuladen erneut;
// vor einem gewollten Neuladen wartet Playwright, bis keine Anfrage mehr läuft (scripts/seitenwechsel.mjs).

const pool=worldGameBank('animal-detective');
const affected=retained.animalDetective.filter(old=>!old.answers.every(a=>pool.find(q=>q.id===old.id).answers.includes(a)));
assert.equal(affected.length,9);
const groups=[affected.slice(0,5),[...affected.slice(5),retained.animalDetective[0]]];
const game='world:animal-detective';
const state=p=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)).progress,SAVE_KEY);
// Öffnet das Spiel über „Spielen“ und die Kachel. Hängt das, nennt die Meldung, was die Seite zeigt: Ein roter Firefox-Lauf der
// Engine-Schnellprüfung (PR #142) fand nach dem Neuladen im Spiel die Kachel unsichtbar; in über 30 gebremsten Läufen lokal kam das
// nicht wieder (BACKLOG und Verlauf der Ideen-Sammlung, „Spielen gleich nach dem Neuladen“). Mitschreiben schon vorher verschob den Takt, darum nur beim Fehler.
const zustand=p=>p.evaluate(key=>{const k=document.querySelector('[data-game-key="'+key+'"]'),r=document.querySelector('.world-game-room'),versteckt=[];for(let e=k;e;e=e.parentElement)if(e.hidden)versteckt.push(e.tagName+'.'+e.className);return JSON.stringify({hash:location.hash,verlauf:history.state,kachelSichtbar:!!k?.getClientRects().length,versteckt,raumSichtbar:!!r?.getClientRects().length});},game).catch(()=>'unbekannt (Seite weg)');
const open=async p=>{try{await bereichOeffnen(p,'games');await p.locator('[data-game-key="'+game+'"]').click();await p.locator('.world-game-room').waitFor();}catch(fehler){throw new Error('open: Das Spiel ging nicht auf, die Seite zeigt '+await zustand(p),{cause:fehler});}};
async function exactRound(p,old,orders,{wrong=false}={}){
 const current=pool.find(q=>q.id===old.id),room=p.locator('.world-game-room');
 await room.getByRole('heading',{name:current.prompt,exact:true}).waitFor();
 assert.deepEqual(await room.locator('.quiz-answer>span:nth-of-type(2)').allTextContents(),orders[old.id]);
 if(wrong){
  await room.getByText('Noch nicht ganz. Versuch es noch einmal!',{exact:true}).waitFor();
  assert.equal(await room.locator('.quiz-answer.is-incorrect>span:nth-of-type(2)').innerText(),old.answers[2]);
  assert.equal(await room.getByRole('button',{name:'Nächste Aufgabe',exact:true}).count(),0);
 }
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+2),false);
}

export async function retainedAnimalRounds(browser,base,ready,monitor,report,shots){
 report.retainedAnimalRounds??=[];
 for(const width of [320,1440])for(const [round,old] of groups.entries()){
  const options={viewport:{width,height:950},hasTouch:width===320,reducedMotion:'reduce',acceptDownloads:true};
  const context=await browser.newContext(options),pass=createSave(),orders=Object.fromEntries(retained.animalDetective.map(q=>[q.id,[...q.answers].reverse()]));
  pass.progress.settings.largeText=width===320;
  pass.progress.notes=[{id:'old-animal-note',text:'Synthetische alte Notiz.',at:'2026-10-18T00:00:00.000Z'}];
  pass.progress.favorites=['topic:animal-koala'];
  pass.progress.gameSessions.memory={open:[0],matched:[]};
  pass.progress.gameSessions['journey:seasons']={'chapter:2:note':'Synthetischer alter Merkzettel.'};
  pass.progress.gameSessions[game]={items:old.map(q=>q.id),index:0,orders,roundAnswer:old[0].answers[2],roundDone:false};
  await context.addInitScript(({key,save})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(save));},{key:SAVE_KEY,save:pass});
  const p=await context.newPage();monitor(p);p.setDefaultTimeout(20000);
  let imported;
  try{
   await p.goto(base);await ready(p);await open(p);await exactRound(p,old[0],orders,{wrong:true});
   // Neuladen im offenen Spiel zeigt dasselbe Spiel, ohne „Fortsetzen“ (eigene Adresse fürs Spiel, Spieltest Fleisch-Paket 2, W2).
   await p.reload();await ready(p);await exactRound(p,old[0],orders,{wrong:true});
   await p.screenshot({path:shots+'/animal-retained-wrong-'+round+'-'+width+'.png',fullPage:true});
   await p.getByRole('button',{name:'Entdeckerpass öffnen',exact:true}).click();
   const download=p.waitForEvent('download');await p.getByRole('button',{name:'Entdeckerpass sichern',exact:true}).click();
   const file=shots+'/synthetic-retained-animal-'+round+'-'+width+'.json';await(await download).saveAs(file);
   const exported=JSON.parse(await fs.readFile(file,'utf8'));assert.equal(exported.schemaVersion,3);
   for(const [id,order]of Object.entries(orders))assert.deepEqual(exported.progress.gameSessions[game].orders[id],order);
   imported=await browser.newContext(options);const restore=await imported.newPage();monitor(restore);restore.setDefaultTimeout(20000);
   await restore.goto(base);await ready(restore);await restore.getByRole('button',{name:'Entdeckerpass öffnen',exact:true}).click();
   await restore.locator('input[type=file]').setInputFiles(file);await restore.getByRole('button',{name:'Pass wiederherstellen',exact:true}).click();await restore.locator('.passport-dialog').waitFor({state:'hidden'});
   await restore.getByRole('button',{name:'Fortsetzen',exact:true}).click();await exactRound(restore,old[0],orders,{wrong:true});
   const room=restore.locator('.world-game-room');
   for(let index=0;index<old.length;index++){
    const q=old[index];await exactRound(restore,q,orders);
    if(index){await klickNachBild(room.locator('.quiz-answer').filter({has:restore.getByText(q.answers[2],{exact:true})}));await room.getByText('Noch nicht ganz. Versuch es noch einmal!',{exact:true}).waitFor();}
    assert.equal((await state(restore)).games.includes(game),false,'no stamp before completing all five tasks');
    await klickNachBild(room.locator('.quiz-answer').filter({has:restore.getByText(q.answers[q.correct],{exact:true})}));await room.getByText('Richtig!',{exact:true}).waitFor();
    await klickNachBild(room.getByRole('button',{name:index===4?'Spielstempel sammeln':'Nächste Aufgabe',exact:true}));
   }
   await room.getByRole('heading',{name:'Eine ganze Runde gelöst!',exact:true}).waitFor();
   const after=await state(restore);assert.equal(after.gameSessions[game].roundDone,true);assert.ok(after.games.includes(game));
   assert.deepEqual(after.gameSessions[game].items,old.map(q=>q.id));
   for(const [id,order]of Object.entries(orders))assert.deepEqual(after.gameSessions[game].orders[id],order);
   assert.deepEqual(after.notes,pass.progress.notes);assert.deepEqual(after.favorites,pass.progress.favorites);
   for(const id of ['memory','journey:seasons'])assert.deepEqual(after.gameSessions[id],pass.progress.gameSessions[id]);
   await restore.reload();await ready(restore);await open(restore);await room.getByRole('heading',{name:'Eine ganze Runde gelöst!',exact:true}).waitFor();
   report.retainedAnimalRounds.push({width,large:width===320,round,ids:old.map(q=>q.id),oldChoices:true,actualReload:true,actualDownloadAndFreshImport:true,wrongAndCorrect:true,allOldOrdersAndOtherProgressPreserved:true,stampAfterFiveOnly:true});
  }finally{await imported?.close();await context.close();}
 }
 report.checks.push('All nine changed pre-expansion animal choices retained in genuine five-task rounds at320large/1440; real reload, download/fresh import, wrong/right feedback and earned stamp; unrelated progress retained');
}
