// Sperrmarke für Browser-Läufe (Schlussprüfung Beleg-Wächter, Idee 1, 01.12.2026).
// tests/browser/run.mjs legt für jeden Lauf gegen einen Build-Ordner eine Marke in .qa-output/laeufe/<pid>.json ab und
// räumt sie am Ende weg. `pnpm run build` beginnt mit diesem Skript: Prüft gerade ein lebender Lauf dist/, hält der
// Build an. Sonst baut er dist/ unter dem laufenden Test neu, und der Lauf belegt keinen Commit mehr
// (docs/fehler-nicht-wiederholen.md, Eintrag „grün“ für einen anderen Commit; zweimal passiert,
// ein Satz in der Fehlerliste reichte nicht).
// Marken toter Läufe (Abbruch, Absturz) zählen nicht und werden weggeräumt. Unter Linux zählt eine lebende PID nur,
// wenn ihr Befehl run.mjs enthält: So sperrt eine wiederverwendete PID nicht. Ordner werden mit realpath verglichen,
// ein Symlink auf dist/ (QA_DIST) ist derselbe Ordner (Nachprüfung, N4).
// Bekannte Grenzen (Nachprüfung, N4): Nur eine Richtung, ein Lauf, der während eines Builds startet, hält nicht an.
// Eigene Vorschau-Server ohne run.mjs (Spieltester, Proben der Helfer) setzen keine Marke. `vite build` direkt geht
// an der Sperre vorbei; Anleitungen und Skripte bauen nur mit `pnpm run build`. Ideen dazu im BACKLOG.
// `pnpm run check` fragt die Sperre schon im ersten Schritt (scripts/beleg.mjs --start): Sonst liefen Typen, Lint und
// alle Unit-Tests, bevor der Build anhält, und der Lauf war umsonst (Schluss-Nachprüfung PR #148, Idee 2; PR #158).
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJEKT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const ORDNER = path.join(PROJEKT, '.qa-output', 'laeufe');

// Echter Pfad des Ordners; gibt es ihn (noch) nicht, der aufgelöste Pfad.
function echterPfad(pfad) {
  try {
    return realpathSync(pfad);
  } catch {
    return path.resolve(pfad);
  }
}

function istLauf(pid) {
  try {
    process.kill(pid, 0);
  } catch (fehler) {
    if (fehler.code !== 'EPERM') return false;
  }
  const befehl = `/proc/${pid}/cmdline`;
  if (!existsSync(befehl)) return true;
  try {
    return readFileSync(befehl, 'utf8').includes('run.mjs');
  } catch {
    return true;
  }
}

// Legt die Marke für diesen Lauf an und gibt zurück, was sie wieder wegräumt.
export function markeSetzen(dist, { ordner = ORDNER, pid = process.pid } = {}) {
  mkdirSync(ordner, { recursive: true });
  const datei = path.join(ordner, `${pid}.json`);
  writeFileSync(datei, `${JSON.stringify({ pid, dist: echterPfad(dist), start: new Date().toISOString() })}\n`);
  return () => rmSync(datei, { force: true });
}

// Lebende Läufe, die genau diesen Build-Ordner prüfen. Tote oder kaputte Marken werden dabei weggeräumt.
export function laufendeLaeufe(dist, { ordner = ORDNER } = {}) {
  if (!existsSync(ordner)) return [];
  const ziel = echterPfad(dist);
  const laeufe = [];
  for (const name of readdirSync(ordner)) {
    if (!name.endsWith('.json')) continue;
    const datei = path.join(ordner, name);
    let marke = null;
    try {
      marke = JSON.parse(readFileSync(datei, 'utf8'));
    } catch {
      marke = null;
    }
    if (!Number.isInteger(marke?.pid) || !istLauf(marke.pid)) {
      rmSync(datei, { force: true });
      continue;
    }
    if (typeof marke.dist === 'string' && echterPfad(marke.dist) === ziel) laeufe.push(marke);
  }
  return laeufe;
}

// Meldung, wenn der Build (oder die Prüfkette, die ihn baut: wer) warten muss, sonst null.
export function sperrgrund(dist, { wer = 'Build', ...optionen } = {}) {
  const laeufe = laufendeLaeufe(dist, optionen);
  if (!laeufe.length) return null;
  const name = path.relative(PROJEKT, dist);
  const liste = laeufe.map(lauf => `PID ${lauf.pid}, gestartet ${lauf.start?.replace('T', ' ').replace(/(\.\d+)?Z$/, ' UTC') ?? 'unbekannt'}`).join('; ');
  return `${wer} angehalten: Ein Browser-Lauf prüft gerade ${name && !name.startsWith('..') ? name : dist}/ (${liste}). `
    + 'Ein Neubau jetzt ändert, was der Lauf prüft, und er belegt danach keinen Commit mehr. '
    + `Erst das Ende abwarten oder den Lauf beenden (TaskStop), dann ${wer === 'Build' ? 'neu bauen' : 'neu starten'}.`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const grund = sperrgrund(path.join(PROJEKT, 'dist'));
  if (grund) {
    console.error(grund);
    process.exit(1);
  }
}
