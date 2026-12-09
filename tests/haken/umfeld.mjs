// Wegwerf-Umfeld für die Haken-Proben (tests/haken-proben.test.mjs, scripts/haken-vergleich.mjs), nur ausgedachte Daten.
// Ein Repository mit Gegenstelle, Unterordner, Nebenordner (git worktree) und Symlink, dazu ein Ersatz-gh im PATH.
// Branches für den Push-Wächter (von claude/basis aus):
//   claude/fremd   Commit mit fremdem Autor          → anhalten
//   claude/leer    Leerzeichen am Zeilenende, in einem Unterordner → anhalten
//   claude/pass    Pass-Datei mit Umlaut im Namen     → anhalten
//   claude/rot     Unit-Tests rot im Stand des Commits (die Arbeitskopie wäre grün) → anhalten
//   claude/sauber  sauberer Commit, Unit-Tests grün   → durchlassen
// Die Unit-Tests (package.json, pruefe.mjs) prüfen, dass sie im ganzen Stand des Commits laufen: Ein Archiv nur des
// Unterordners oder die Arbeitskopie fiele auf (Schlussprüfung A2, V2; Nachprüfung, N4). `zuruecksetzen` löscht vor
// jedem Fall die Merker grüner Läufe, sonst liefe der Test nur im ersten Umfeld.
// Commits für den Beleg-Wächter (Platzhalter #NNN, verglichen mit der Basis claude/basis):
//   neu      neue Zeile „PR #NNN“ in STATUS.md        → Merge und Auto-Merge anhalten
//   ersetzt  echte Nummer statt #NNN                  → durchlassen
import { execFileSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

export const CLAUDE = { GIT_AUTHOR_NAME: 'Claude', GIT_AUTHOR_EMAIL: 'noreply@anthropic.com', GIT_COMMITTER_NAME: 'Claude', GIT_COMMITTER_EMAIL: 'noreply@anthropic.com' };
const FREMD = { ...CLAUDE, GIT_AUTHOR_NAME: 'Fremd', GIT_AUTHOR_EMAIL: 'fremd@example.org' };
export const REPO = 'repos/Beispiel/projekt';

// Alle Läufe grün, der PR unten ohne Titel: Der Beleg-Wächter prüft dann nur noch den Platzhalter.
const GRUEN = JSON.stringify({ check_runs: [
  { id: 1, name: 'Required quality checks', status: 'completed', conclusion: 'success' },
  { id: 2, name: 'Engine-Schnellprüfung (firefox)', status: 'completed', conclusion: 'success' },
  { id: 3, name: 'Engine-Schnellprüfung (webkit)', status: 'completed', conclusion: 'success' },
] });

export function umfeldAnlegen() {
  const basis = mkdtempSync(path.join(tmpdir(), 'wk-haken-proben-'));
  const arbeit = path.join(basis, 'arbeit');
  const git = (...args) => execFileSync('git', ['-c', 'commit.gpgsign=false', ...args], {
    cwd: arbeit, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...CLAUDE },
  }).trim();
  const commit = (datei, inhalt, wer = CLAUDE, nachricht = `ändert ${datei}`) => {
    mkdirSync(path.dirname(path.join(arbeit, datei)), { recursive: true });
    writeFileSync(path.join(arbeit, datei), inhalt);
    git('add', '--', datei);
    execFileSync('git', ['-c', 'commit.gpgsign=false', 'commit', '-qm', nachricht], { cwd: arbeit, env: { ...process.env, ...wer } });
    return git('rev-parse', 'HEAD');
  };
  execFileSync('git', ['init', '-q', '--bare', path.join(basis, 'remote.git')]);
  execFileSync('git', ['init', '-q', '-b', 'claude/basis', arbeit]);
  git('remote', 'add', 'origin', path.join(basis, 'remote.git'));
  commit('.gitignore', '.qa-output/\nnode_modules/\n');
  commit('package.json', `${JSON.stringify({ name: 'probe', private: true, scripts: { test: 'node pruefe.mjs' } })}\n`);
  commit('pruefe.mjs', "import { existsSync } from 'node:fs';\nprocess.exit(['a.txt', 'package.json', 'unten/tief/da.txt'].every(existsSync) ? 0 : 1);\n");
  commit('unten/tief/da.txt', 'da\n');
  commit('a.txt', 'Anfang\n');
  commit('CHANGELOG.md', '# CHANGELOG\n');
  commit('BACKLOG.md', '# BACKLOG\n');
  const basisSha = commit('STATUS.md', '# Stand\n\nAlt: PR #NNN (schon in der Basis)\n');
  git('push', '-q', 'origin', 'claude/basis');
  const zweig = (name, schritt) => { git('checkout', '-q', '-b', name, 'claude/basis'); return schritt(); };
  zweig('claude/fremd', () => commit('a.txt', 'zwei\n', FREMD));
  zweig('claude/leer', () => commit('unten/tief/c.txt', 'Zeile mit Leerzeichen am Ende \n'));
  zweig('claude/pass', () => commit('daten/päss.json', '{"app":"earth-explorer"}\n'));
  zweig('claude/rot', () => { git('rm', '-q', 'a.txt'); git('commit', '-qm', 'entfernt a.txt'); });
  const neu = zweig('claude/x', () => commit('STATUS.md', '# Stand\n\nAlt: PR #NNN (schon in der Basis)\nNeu: PR #NNN\n'));
  const ersetzt = commit('STATUS.md', '# Stand\n\nAlt: PR #NNN (schon in der Basis)\nNeu: PR #139\n');
  zweig('claude/sauber', () => commit('b.txt', 'sauber\n'));
  mkdirSync(path.join(arbeit, 'node_modules'));
  const neben = path.join(basis, 'neben');
  git('worktree', 'add', '-q', '--detach', neben, 'claude/basis');
  const verweis = path.join(basis, 'verweis');
  symlinkSync(arbeit, verweis);

  const bin = path.join(basis, 'bin');
  mkdirSync(bin);
  writeFileSync(path.join(bin, 'gh'), `#!/bin/sh
case "$2" in
  */check-runs*) printf '%s' "$WK_GH_CHECKS" ;;
  */pulls/*) printf '%s' "$WK_GH_PR" ;;
  *) echo "unbekannter Endpunkt $2" >&2; exit 1 ;;
esac
`);
  chmodSync(path.join(bin, 'gh'), 0o755);
  const pr = kopf => JSON.stringify({ head: { sha: kopf, ref: 'claude/x' }, base: { sha: basisSha, ref: 'test-live' } });
  return {
    basis, arbeit, neben, verweis, neu, ersetzt,
    // Für jeden Fall: Ersatz-gh vorn im PATH, ohne Git-Angaben aus der Umgebung des Testlaufs.
    umgebung: (extra = {}) => ({
      ...Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_'))),
      PATH: `${bin}:${process.env.PATH}`, WK_GH_CHECKS: GRUEN, WK_GH_PR: '{}', WK_PRIVAT: 'erfundenername', ...extra,
    }),
    pr,
    zuruecksetzen: () => rmSync(path.join(arbeit, '.qa-output'), { recursive: true, force: true }),
    weg: () => rmSync(basis, { recursive: true, force: true }),
  };
}
