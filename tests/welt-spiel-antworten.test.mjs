import test from 'node:test';
import assert from 'node:assert/strict';
import {worldGameBank,validWorldGameOrder,restoreWorldGameOrders} from '../app/world-game-bank.ts';
import {worldGameAnswerCorrect} from '../app/world-game-habitats.mjs';
import gespeichert from './fixtures/welt-spiel-antworten.json' with {type:'json'};

// Gegenstück zu gespeicherte-antworten*.json für die Welt-Spiele (Idee des code-pruefer, Tier-PR 30.11.2026):
// Eine gewählte Antwort bleibt im Pass stehen (gameSessions[...].roundAnswer). Ändert ein PR eine richtige Antwort,
// muss die alte über compatibleLegacy richtig bleiben, sonst sähe ein Kind „Noch nicht ganz“ bei einer früher richtigen Wahl.

test('jede früher richtige Antwort eines Welt-Spiels bleibt im eigenen Spiel richtig',()=>{
 for(const[spiel,eintraege]of Object.entries(gespeichert.spiele)){
  const pool=worldGameBank(spiel);
  for(const[id,antworten]of Object.entries(eintraege)){
   const frage=pool.find(q=>q.id===id);
   assert.ok(frage,spiel+': '+id+' fehlt im Spiel (IDs werden nie entfernt)');
   for(const antwort of antworten)assert.ok(worldGameAnswerCorrect(spiel,frage,antwort),spiel+': '+id+': „'+antwort+'“ gilt nicht mehr als richtig; Alias in compatibleLegacy nötig');
  }
 }
});

test('eine gespeicherte Runde mit alter Antwort zeigt nach dem Laden die heutige richtige Antwort',()=>{
 // Idee des code-pruefer (Fleisch-Paket 1, 30.11.2026): Bisher prüfte das nur das Walross. Eine alte Runde hat die alte
 // Antwort als roundAnswer und eine alte Reihenfolge ohne die heutige richtige Antwort. Beim Laden muss die Reihenfolge
 // ersetzt werden (sonst fehlte die richtige Antwort), und die alte Wahl bleibt richtig.
 let geprueft=0;
 for(const[spiel,eintraege]of Object.entries(gespeichert.spiele)){
  const pool=worldGameBank(spiel),ersatz=Object.fromEntries(pool.map(q=>[q.id,q.answers]));
  for(const[id,antworten]of Object.entries(eintraege)){
   const frage=pool.find(q=>q.id===id),heute=frage.answers[frage.correct];
   for(const alt of antworten.filter(a=>a!==heute)){
    const alteReihenfolge=[alt,...frage.answers.filter(a=>a!==heute)];
    assert.ok(!validWorldGameOrder(alteReihenfolge,frage,pool,spiel),spiel+': '+id+': alte Reihenfolge ohne „'+heute+'“ darf nicht gültig sein');
    const neu=restoreWorldGameOrders({[id]:alteReihenfolge},ersatz,pool,spiel)[id];
    assert.ok(Array.isArray(neu)&&neu.includes(heute),spiel+': '+id+': nach dem Laden fehlt die heutige richtige Antwort');
    assert.ok(worldGameAnswerCorrect(spiel,frage,alt),spiel+': '+id+': die gespeicherte Wahl „'+alt+'“ bleibt richtig');
    geprueft++;
   }
  }
 }
 assert.ok(geprueft>=19,'zu wenige alte Antworten geprüft: '+geprueft); // Stand 01.12.2026: 7 Lebensraum, 12 Futter
});

test('jede heutige richtige Antwort steht in der Liste, damit sie beim nächsten Wechsel geschützt ist',()=>{
 // Wer eine richtige Antwort ändert, ergänzt die neue in tests/fixtures/welt-spiel-antworten.json; die alte bleibt dort stehen.
 for(const spiel of Object.keys(gespeichert.spiele)){
  for(const frage of worldGameBank(spiel)){
   const antwort=frage.answers[frage.correct];
   assert.ok(gespeichert.spiele[spiel][frage.id]?.includes(antwort),spiel+': '+frage.id+': „'+antwort+'“ fehlt in der Liste (ergänzen, die alte Antwort nicht ersetzen)');
  }
 }
});

test('die Liste wächst nur: keine Antwort und kein Spiel fällt heraus',()=>{
 // Stand 01.12.2026 (Fleisch-Paket 2). Wer eine Antwort ersetzt statt ergänzt, fällt hier auf (Schlussprüfung Tier-PR, K1).
 // Die Zahlen dürfen nur steigen: Kommt eine Antwort dazu, hier die neue Zahl eintragen.
 const mindestens={'animal-detective':48,food:60,habitats:55,people:36,records:5,technology:24,'then-now':24};
 for(const[spiel,zahl]of Object.entries(mindestens)){
  const eintraege=gespeichert.spiele[spiel];
  assert.ok(eintraege,spiel+' fehlt in der Liste');
  const n=Object.values(eintraege).reduce((s,a)=>s+a.length,0);
  assert.ok(n>=zahl,spiel+': nur '+n+' Antworten, mindestens '+zahl+' (ergänzen, nicht ersetzen)');
 }
});

test('Gegenprobe: ein fehlender Alias wird erkannt',()=>{
 const frage=worldGameBank('food').find(q=>q.id==='animal-hedgehog');
 assert.ok(gespeichert.spiele.food['animal-hedgehog'].includes('Kleine wirbellose Tiere'));
 assert.ok(worldGameAnswerCorrect('food',frage,'Kleine wirbellose Tiere'));
 assert.ok(!worldGameAnswerCorrect('food',{...frage,id:'animal-ohne-alias'},'Kleine wirbellose Tiere'),'ohne Eintrag in compatibleLegacy wäre die alte Antwort falsch');
});

test('Gegenprobe: eine alte Antwort gilt nur im Spiel, in dem sie richtig war',()=>{
 const walross=worldGameBank('habitats').find(q=>q.id==='animal-walrus');
 assert.ok(walross);
 assert.ok(!worldGameAnswerCorrect('habitats',walross,'Vor allem wirbellose Bodentiere'),'die alte Futter-Antwort zählt nicht im Lebensraum-Spiel');
 assert.ok(worldGameAnswerCorrect('habitats',walross,'Arktis'));
});
