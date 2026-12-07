#!/usr/bin/env node
// Sicherungs-Wächter (Stop). Ergänzt den Stop-Haken der Cloud-Umgebung: Der prüft nur den Arbeitsordner und dessen
// Branch. Dieser hier meldet, was sonst beim Chatwechsel oder am Nutzungslimit verloren ginge:
//   - Nebenordner (git worktree, z. B. im Scratchpad) mit ungesicherten oder unbekannten Dateien,
//   - lokale Branches mit Commits, die auf keinem Remote liegen (außer dem Branch des Arbeitsordners),
//   - Commits auf losgelöstem Stand (kein Branch), im Nebenordner und im Arbeitsordner selbst.
// Meldet einmal je Stopp mit Exit 2 (Claude sichert dann), beim zweiten Mal (stop_hook_active) nie.
// Regel: CLAUDE.md, „Laufend sichern“ und „Übergabe beim Chatwechsel“.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, realpathSync } from 'node:fs';

let eingabe = {};
try { eingabe = JSON.parse(readFileSync(0, 'utf8')); } catch { /* ohne Eingabe weiter */ }
if (eingabe.stop_hook_active) process.exit(0);

const ordner = eingabe.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
// Ohne trim beim Status: dort gehört das Leerzeichen am Zeilenanfang zur Spalte („ M datei“).
const gitRoh = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const git = (cwd, ...args) => gitRoh(cwd, ...args).trim();
let oben, aktuell;
try {
  oben = realpathSync(git(ordner, 'rev-parse', '--show-toplevel'));
  aktuell = git(ordner, 'branch', '--show-current');
} catch {
  process.exit(0); // kein Git-Ordner
}

const funde = [];
// Commits auf losgelöstem Stand liegen auf keinem Branch, die Branch-Schleife unten sieht sie nicht (M4b).
const nurLokal = stand => { try { return Number(git(ordner, 'rev-list', '--count', stand, '--not', '--remotes')); } catch { return 0; } };
const losgeloest = (wo, pfad, stand) => {
  const anzahl = nurLokal(stand);
  if (anzahl > 0) funde.push(`${wo} ${pfad}: ${anzahl} Commit(s) auf losgelöstem Stand, nur lokal (erst einen Branch anlegen: git -C ${pfad} switch -c claude/<name>)`);
};
if (!aktuell) losgeloest('Arbeitsordner', oben, 'HEAD');
// Nebenordner
const liste = git(ordner, 'worktree', 'list', '--porcelain').split('\n\n');
for (const block of liste) {
  const pfad = block.match(/^worktree (.+)$/m)?.[1];
  if (!pfad || !existsSync(pfad) || /^prunable/m.test(block)) continue;
  if (realpathSync(pfad) === oben) continue;
  const kopf = block.match(/^HEAD ([0-9a-f]+)$/m)?.[1];
  if (kopf && /^detached$/m.test(block)) losgeloest('Nebenordner', pfad, kopf);
  let status = '';
  try { status = gitRoh(pfad, 'status', '--porcelain').replace(/\n+$/, ''); } catch { continue; }
  if (status) {
    const zeilen = status.split('\n');
    funde.push(`Nebenordner ${pfad}: ${zeilen.length} ungesicherte oder unbekannte Datei(en), z. B. ${zeilen.slice(0, 3).map(z => z.slice(3)).join(', ')}`);
  }
}
// Branches mit Commits, die auf keinem Remote liegen
const branches = git(ordner, 'for-each-ref', 'refs/heads', '--format=%(refname:short)').split('\n').filter(Boolean);
for (const branch of branches) {
  if (branch === aktuell) continue; // den prüft der Stop-Haken der Umgebung
  let anzahl = 0;
  try { anzahl = Number(git(ordner, 'rev-list', '--count', branch, '--not', '--remotes')); } catch { continue; }
  if (anzahl > 0) funde.push(`Branch ${branch}: ${anzahl} Commit(s) nur lokal, noch nicht gepusht`);
}

if (funde.length === 0) process.exit(0);
process.stderr.write(`Sicherungs-Wächter: Noch nicht gesichert (CLAUDE.md, „Laufend sichern“):\n${funde.slice(0, 10).map(f => '  - ' + f).join('\n')}\nBitte committen und pushen (Zwischenstand ehrlich benennen) oder kurz sagen, warum es so bleiben soll.\n`);
process.exit(2);
