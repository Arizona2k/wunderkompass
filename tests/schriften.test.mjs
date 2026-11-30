// Textschrift „WunderKompass Text“ (Umbau-Schritt 2, docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md, E1 bis E3).
// Schützt Kinder vor Kästchen oder fremden Buchstaben mitten im Wort und hält die Lizenz ein: Der Zuschnitt aus Andika
// darf nicht „Andika“ oder „SIL“ heißen. Erzeugt werden die Dateien nur mit scripts/schriften/zuschnitt.py.
import assert from 'node:assert/strict';
import test from 'node:test';
import {createHash} from 'node:crypto';
import {readdirSync, readFileSync, statSync} from 'node:fs';
import {extname, join} from 'node:path';

const wurzel = new URL('..', import.meta.url).pathname;
const ordner = join(wurzel, 'app/kern/schriften');
const beschreibung = JSON.parse(readFileSync(join(ordner, 'schriften.json'), 'utf8'));

export function bereichZuZahlen(text) {
  const zahlen = new Set();
  for (const teil of text.split(',')) {
    const [von, bis = von] = teil.trim().toUpperCase().replace(/^U\+/, '').split('-');
    for (let c = parseInt(von, 16); c <= parseInt(bis, 16); c++) zahlen.add(c);
  }
  return zahlen;
}

function texteDerApp() {
  const zeichen = new Map();
  const weiter = dir => {
    for (const e of readdirSync(dir, {withFileTypes: true})) {
      const p = join(dir, e.name);
      if (e.isDirectory()) weiter(p);
      else if (['.json', '.ts', '.tsx', '.mjs', '.css', '.html'].includes(extname(e.name))) {
        for (const ch of readFileSync(p, 'utf8')) { const c = ch.codePointAt(0); if (c >= 0x20 && !(c >= 0x7f && c <= 0x9f) && !zeichen.has(c)) zeichen.set(c, p.slice(wurzel.length)); }
      }
    }
  };
  for (const ort of ['app', 'components', 'lib']) weiter(join(wurzel, ort));
  // Bildnachweise mit Namen zeigt die Seite ebenfalls an (wie TEXTDATEIEN in zuschnitt.py).
  for (const ch of readFileSync(join(wurzel, 'public/world/photo-credits.json'), 'utf8')) { const c = ch.codePointAt(0); if (c > 0xff && !zeichen.has(c)) zeichen.set(c, 'public/world/photo-credits.json'); }
  return zeichen;
}

test('jede Schriftdatei steht mit Prüfsumme in schriften.json, und jede dort genannte Datei gibt es', () => {
  const vorhanden = readdirSync(ordner).filter(n => n.endsWith('.woff2')).sort();
  assert.deepEqual(beschreibung.dateien.map(d => d.datei).sort(), vorhanden);
  for (const d of beschreibung.dateien) {
    const daten = readFileSync(join(ordner, d.datei));
    assert.equal(createHash('sha256').update(daten).digest('hex'), d.sha256, `${d.datei}: Datei passt nicht zu schriften.json, Skript neu laufen lassen`);
    assert.equal(statSync(join(ordner, d.datei)).size, d.bytes);
  }
});

test('der Zuschnitt heißt nicht „Andika“ oder „SIL“ (geschützte Schriftnamen der Lizenz)', () => {
  for (const d of beschreibung.dateien) {
    // 16 (Familie) gibt es nur bei Stärken, die nicht Regular oder Bold heißen, hier bei 500.
    for (const id of ['1', '4', '6', ...(d.namen['16'] ? ['16'] : [])]) assert.ok(d.namen[id]?.includes('WunderKompass'), `${d.datei}: Namenseintrag ${id} fehlt oder ist falsch`);
    for (const [id, wert] of Object.entries(d.namen)) assert.doesNotMatch(wert, /andika|\bsil\b/i, `${d.datei}: Namenseintrag ${id}`);
  }
  const lizenz = readFileSync(join(wurzel, beschreibung.quelle.lizenzdatei), 'utf8');
  assert.match(lizenz, /Reserved Font Names "Andika" and "SIL"/, 'Lizenzdatei ohne den Satz zu den geschützten Namen');
  assert.match(lizenz, /SIL OPEN FONT LICENSE Version 1\.1/);
});

test('jeder lateinische Buchstabe aus den Texten der App steht in der Schrift', () => {
  const app = texteDerApp();
  for (const gewicht of [500, 700]) for (const [teil, bereich] of Object.entries(beschreibung.bereiche)) {
    const datei = beschreibung.dateien.find(d => d.teil === teil && d.gewicht === gewicht);
    assert.ok(datei, `keine Datei für ${teil} ${gewicht}`);
    const abgedeckt = bereichZuZahlen(datei.zeichen);
    const fehlt = [...bereichZuZahlen(bereich)].filter(c => app.has(c) && !abgedeckt.has(c));
    assert.deepEqual(fehlt.map(c => `${String.fromCodePoint(c)} (U+${c.toString(16).toUpperCase().padStart(4, '0')}, ${app.get(c)})`), [],
      `${teil} ${gewicht}: Zeichen fehlen in der Schrift; Bereich in scripts/schriften/zuschnitt.py erweitern und neu erzeugen`);
  }
});

// Zeichen außerhalb beider Bereiche kommen aus der Systemschrift. Das ist nur für diese bewusst gewählten Zeichen in Ordnung:
// Griechisch (Δ π), sechs kyrillische Buchstaben und drei chinesische Zeichen in Namen und Bildnachweisen, ✓ und 🌍.
const AUS_DER_SYSTEMSCHRIFT = new Set([...'Δπ', ...'Аавдеш', ...'景淵黃', '✓', '🌍'].map(z => z.codePointAt(0)));

test('jedes andere Zeichen über U+00FF liegt in einem Bereich der Schrift oder steht bewusst auf der Liste für die Systemschrift', () => {
  const bereiche = new Set(Object.values(beschreibung.bereiche).flatMap(b => [...bereichZuZahlen(b)]));
  const fremd = [...texteDerApp()].filter(([c]) => c > 0xff && !bereiche.has(c) && !AUS_DER_SYSTEMSCHRIFT.has(c));
  assert.deepEqual(fremd.map(([c, ort]) => `${String.fromCodePoint(c)} (U+${c.toString(16).toUpperCase().padStart(4, '0')}, ${ort})`), [],
    'Neues Zeichen ohne Schrift: Bereich in scripts/schriften/zuschnitt.py erweitern und neu erzeugen, oder bewusst in AUS_DER_SYSTEMSCHRIFT aufnehmen');
});
