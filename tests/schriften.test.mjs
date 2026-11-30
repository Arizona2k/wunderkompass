// Textschrift „WunderKompass Text“ (Umbau-Schritt 2, docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md, E1 bis E3).
// Schützt Kinder vor Kästchen oder fremden Buchstaben mitten im Wort und hält die Lizenz ein: Der Zuschnitt aus Andika
// darf nicht „Andika“ oder „SIL“ heißen. Erzeugt werden die Dateien nur mit scripts/schriften/zuschnitt.py.
import assert from 'node:assert/strict';
import test from 'node:test';
import {createHash} from 'node:crypto';
import {existsSync, readdirSync, readFileSync, statSync} from 'node:fs';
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

// Einbau in app/kern/kern.css (Bauplan E4, E5, E7). Ein Fehler hier fällt im Browser nicht auf: Vite meldet ein falsches
// url() nur als Warnung, und eine falsche unicode-range oder Reihenfolge zeigt still die Ersatzschrift oder lädt zu viel.
const kernCss = readFileSync(join(wurzel, 'app/kern/kern.css'), 'utf8');
const schriftRegeln = [...kernCss.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(([, inhalt], stelle) => {
  const wert = name => inhalt.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1].trim();
  return {stelle, familie: wert('font-family')?.replace(/['"]/g, ''), gewicht: wert('font-weight'), quelle: wert('src'), bereich: wert('unicode-range')};
});
// Volle Namen der fetten Datei (Chromium, Firefox), am Ende die Familien (WebKit unter Linux sucht nur den Familiennamen).
const FETTE_NAMEN = ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold', 'Arimo Bold', 'Arimo-Bold', 'Arial', 'Liberation Sans', 'Arimo'];
const localNamen = quelle => [...quelle.matchAll(/local\("([^"]+)"\)/g)].map(m => m[1]);

test('die unicode-range der Textschrift in kern.css ist gleich den Bereichen in schriften.json, je Datei und Stärke', () => {
  const regeln = schriftRegeln.filter(r => r.familie === 'WunderKompass Text');
  assert.equal(regeln.length, beschreibung.dateien.length, 'je Schriftdatei genau eine @font-face');
  for (const r of regeln) {
    const [, teil, gewicht] = r.quelle.match(/wk-text-(latin(?:-ext)?)-(\d+)\.woff2/) ?? [];
    assert.ok(teil, `unbekannte Quelle ${r.quelle}`);
    assert.equal(r.gewicht, gewicht, `${teil} ${gewicht}: font-weight passt nicht zur Datei`);
    assert.deepEqual([...bereichZuZahlen(r.bereich)].sort((a, b) => a - b), [...bereichZuZahlen(beschreibung.bereiche[teil])].sort((a, b) => a - b), `${teil} ${gewicht}: unicode-range weicht von schriften.json ab`);
  }
});

test('jede url() einer Schrift in kern.css zeigt auf eine vorhandene Datei', () => {
  const urls = schriftRegeln.flatMap(r => [...(r.quelle ?? '').matchAll(/url\('([^']+)'\)/g)].map(m => m[1]));
  assert.equal(urls.length, 6, 'sechs Schriftdateien (Textschrift vier, Bricolage zwei)');
  for (const url of urls) {
    assert.match(url, /^@\//, `${url}: Pfad mit @/ schreiben, wie die anderen`);
    assert.ok(existsSync(join(wurzel, url.slice(2))), `${url}: Datei fehlt`);
  }
});

test('je Schrift steht latin-ext vor latin, damit überschneidende Zeichen die Startdatei laden', () => {
  for (const [familie, gewicht] of [['WunderKompass Text', '500'], ['WunderKompass Text', '700'], ['Bricolage Grotesque Variable', '200 800']]) {
    const regeln = schriftRegeln.filter(r => r.familie === familie && r.gewicht === gewicht);
    const ext = regeln.find(r => /latin-ext/.test(r.quelle)), latin = regeln.find(r => /latin-(?!ext)/.test(r.quelle));
    assert.ok(ext && latin, `${familie} ${gewicht}: latin und latin-ext fehlen`);
    assert.ok(ext.stelle < latin.stelle, `${familie} ${gewicht}: latin-ext muss vor latin stehen`);
  }
});

test('die Ersatzschriften nennen je Stärke die Namen der einzelnen Datei, Bricolage Ersatz nur für latin', () => {
  const ersatz = (familie, gewicht) => schriftRegeln.find(r => r.familie === familie && r.gewicht === gewicht);
  assert.deepEqual(localNamen(ersatz('WunderKompass Text Ersatz', '500').quelle), ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans', 'Arimo']);
  assert.deepEqual(localNamen(ersatz('WunderKompass Text Ersatz', '700').quelle), FETTE_NAMEN);
  const bricolage = ersatz('Bricolage Ersatz', '700');
  assert.deepEqual(localNamen(bricolage.quelle), FETTE_NAMEN);
  const bricolageLatin = schriftRegeln.find(r => r.familie === 'Bricolage Grotesque Variable' && /latin-(?!ext)/.test(r.quelle));
  assert.equal(bricolage.bereich, bricolageLatin.bereich, 'Bricolage Ersatz braucht die unicode-range von Bricolage latin, damit Ṭ und ạ aus der Textschrift kommen');
});

test('die Schriftlisten: Text beginnt mit der Textschrift, Überschriften nehmen sie gleich nach Bricolage Ersatz', () => {
  const liste = name => kernCss.match(new RegExp(`--${name}:\\s*([^;]+);`))[1].split(',').map(s => s.trim().replace(/"/g, ''));
  assert.deepEqual(liste('kern-schrift-text').slice(0, 2), ['WunderKompass Text', 'WunderKompass Text Ersatz']);
  const kopf = liste('kern-schrift-kopf');
  assert.equal(kopf[0], 'Bricolage Grotesque Variable');
  assert.equal(kopf.indexOf('WunderKompass Text'), kopf.indexOf('Bricolage Ersatz') + 1);
});

test('jeder Lizenz-Link in der App zeigt auf eine Datei in public/licenses', () => {
  const links = [];
  const weiter = dir => {
    for (const e of readdirSync(dir, {withFileTypes: true})) {
      const p = join(dir, e.name);
      if (e.isDirectory()) weiter(p);
      else if (['.ts', '.tsx', '.mjs'].includes(extname(e.name))) for (const m of readFileSync(p, 'utf8').matchAll(/href=["']\/licenses\/([^"']+)["']/g)) links.push([m[1], p.slice(wurzel.length)]);
    }
  };
  for (const ort of ['app', 'components', 'lib']) weiter(join(wurzel, ort));
  assert.ok(links.length >= 3, 'Software-Lizenzen und zwei Schrift-Lizenzen erwartet');
  for (const [datei, ort] of links) assert.ok(existsSync(join(wurzel, 'public/licenses', datei)), `${ort}: /licenses/${datei} gibt es nicht`);
});
