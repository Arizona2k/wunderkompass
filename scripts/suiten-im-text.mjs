// Findet Aufrufe der Browser-Suiten in Texten (PR-Texte, Kommentare, Unterlagen) und prüft die Namen mit dem
// Runner selbst (`node tests/browser/run.mjs --suite <satz> --liste <namen>`, Exit 2 bei einem unbekannten Namen).
// Gelesen wird nur Code: Inline-Code in Backticks und Codeblöcke. Ein Aufruf ist `--suite <satz>` mit smoke, ci oder
// full, danach Schalter von run.mjs und Namen bis zum ersten Wort, das kein Name ist (Platzhalter wie <name>, …,
// $VAR, |, &&, Umleitungen). Namen gelten je Satz. Anlass: dreimal Suiten in Plänen, die es nicht gibt
// (docs/fehler-nicht-wiederholen.md, „Plan stützt sich auf eine Prüfung, die es nicht gibt“; Werkzeug-PR A3).
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

export const SAETZE = new Set(['smoke', 'ci', 'full']);
// Höchstens ein Lauf je Satz: zusammen bleibt das unter der Frist des Text-Wächters in .claude/settings.json (60 s), sonst
// ließe Claude Code ihn still durch (Code-Prüfung A2, K2; tests/haken.test.mjs rechnet nach).
export const FRIST_JE_SATZ_MS = 15_000;
const MIT_WERT = new Set(['--browser', '--jobs', '--base', '--shard']);
const OHNE_WERT = new Set(['--liste', '--']);
const NAME = /^[a-z0-9][a-z0-9._-]*$/i;

export function codeStuecke(text) {
  const stuecke = [];
  const ohneBloecke = String(text).replace(/^([ \t]*)(`{3,}|~{3,})[^\n]*\n([\s\S]*?)^\1?\2[ \t]*$/gm, (_, _einzug, _zaun, inhalt) => {
    stuecke.push(inhalt);
    return '\n';
  });
  for (const treffer of ohneBloecke.matchAll(/(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/g)) stuecke.push(treffer[2]);
  return stuecke;
}

export function suitenAufrufe(text) {
  const aufrufe = [];
  for (const stueck of codeStuecke(text)) {
    for (const zeile of stueck.split('\n')) {
      const woerter = zeile.trim().split(/\s+/).map(wort => wort.replace(/^["']|["']$/g, ''));
      for (let i = 0; i < woerter.length; i++) {
        let satz = null;
        if (woerter[i] === '--suite') satz = woerter[i + 1];
        else if (woerter[i].startsWith('--suite=')) satz = woerter[i].slice(8);
        else continue;
        if (!SAETZE.has(satz)) continue;
        const namen = [];
        for (let j = woerter[i] === '--suite' ? i + 2 : i + 1; j < woerter.length; j++) {
          const wort = woerter[j];
          if (MIT_WERT.has(wort)) { j += 1; continue; }
          if (OHNE_WERT.has(wort)) continue;
          if (!NAME.test(wort)) break;
          namen.push(wort);
        }
        if (namen.length) aufrufe.push({ satz, namen, zeile: zeile.trim() });
      }
    }
  }
  return aufrufe;
}

// Prüft alle Aufrufe mit dem Runner; liefert die Meldungen zu unbekannten Namen (leer, wenn alles passt).
export function suitenPruefen(aufrufe, wurzel, zeit_ms = FRIST_JE_SATZ_MS) {
  const jeSatz = new Map();
  for (const { satz, namen } of aufrufe) jeSatz.set(satz, new Set([...(jeSatz.get(satz) ?? []), ...namen]));
  const meldungen = [];
  for (const [satz, namen] of jeSatz) {
    try {
      execFileSync(process.execPath, [join(wurzel, 'tests', 'browser', 'run.mjs'), '--suite', satz, '--liste', ...namen], {
        cwd: wurzel, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: zeit_ms,
      });
    } catch (fehler) {
      if (fehler?.status === 2) meldungen.push(String(fehler.stderr || fehler.stdout || '').trim().split('\n').filter(Boolean).slice(0, 5).join('\n'));
      else throw new Error(`run.mjs --liste für ${satz} lief nicht (${fehler?.code ?? fehler?.status ?? fehler?.message})`);
    }
  }
  return meldungen;
}
