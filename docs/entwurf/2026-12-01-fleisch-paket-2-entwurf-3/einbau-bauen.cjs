// Erzeugt einbau.json (Fleisch-Paket 2, Einbau) aus entwurf-3.json und den Entscheidungen 3
// (docs/entwurf/2026-12-01-fleisch-paket-2-entscheidungen-3.md: G3, G6, G7). Nur Daten, keine Logik.
// Angewendet mit anwenden3.cjs und tipp-anwenden3.cjs auf das Repository; G8 (animal-inquiries.json) von Hand.
const fs=require('fs');
const E=JSON.parse(fs.readFileSync(__dirname+'/entwurf-3.json','utf8'));
// G3: Papageitaucher P ohne „Fast nur Krill“ (nicht sicher falsch), drei Fallen; Ausnahme G10 im Test
const p=E.nahrung['animal-atlantic-puffin'].profi;
if(p.pop()!=='Fast nur Krill')throw new Error('G3: Krill stand nicht hinten');
// G6, G7: Tipps ohne Futterwort
E.tipp={
 plant:'Was wächst dort, wo das Tier lebt? Was davon frisst es, und welchen Teil? Lies jede Antwort bis zum Ende.',
 mixed:'Was frisst das Tier alles? Passt jeder Teil einer Antwort zu ihm? Lies jede Antwort bis zum Ende.'
};
fs.writeFileSync(__dirname+'/einbau.json',JSON.stringify(E,null,1)+'\n');
for(const [k,v] of Object.entries(E.tipp))console.log('Tipp',k,v.length,'Zeichen');
