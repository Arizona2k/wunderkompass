import test from 'node:test';
import assert from 'node:assert/strict';
import {worldGameBank} from '../app/world-game-bank.ts';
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

test('jede heutige richtige Antwort steht in der Liste, damit sie beim nächsten Wechsel geschützt ist',()=>{
 // Wer eine richtige Antwort ändert, ergänzt die neue in tests/fixtures/welt-spiel-antworten.json; die alte bleibt dort stehen.
 for(const spiel of Object.keys(gespeichert.spiele)){
  for(const frage of worldGameBank(spiel)){
   const antwort=frage.answers[frage.correct];
   assert.ok(gespeichert.spiele[spiel][frage.id]?.includes(antwort),spiel+': '+frage.id+': „'+antwort+'“ fehlt in der Liste');
  }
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
