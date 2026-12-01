// Haken aus .claude/hooks: Befehlszerlegung, Push-Wächter, Wächter für lange Prüfungen, Prozess-Wächter, Sicherungs- und Zeit-Haken.
// Die Fälle stammen aus den Prüfberichten (docs/entwurf/2026-11-30-haken-codepruefung.md, …-haken-schlusspruefung-fable.md).
// Git-Prüfungen laufen in einem Wegwerf-Repository mit ausgedachten Daten. Adressen und Schlüssel werden erst zur
// Laufzeit zusammengesetzt, sonst hielte der Push-Wächter diese Datei selbst an.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync, symlinkSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { befehlTeile } from '../.claude/hooks/befehl-teile.mjs';

const HAKEN = fileURLToPath(new URL('../.claude/hooks/', import.meta.url));
const LEER = mkdtempSync(path.join(tmpdir(), 'wk-haken-leer-'));
const PRIVAT = 'erfundenername';
const fremdeMail = ['jemand', 'firma.de'].join('@');

function haken(name, eingabe, umgebung = {}) {
  const lauf = spawnSync(process.execPath, [path.join(HAKEN, name)], {
    input: JSON.stringify(eingabe), encoding: 'utf8', env: { ...process.env, WK_PRIVAT: PRIVAT, ...umgebung },
  });
  return { exit: lauf.status, text: `${lauf.stdout}${lauf.stderr}` };
}
const push = (command, cwd = LEER) => haken('push-waechter.mjs', { tool_input: { command }, cwd });
const lang = (command, extra = {}) => haken('lange-pruefung.mjs', { tool_input: { command, ...extra }, cwd: LEER });
const prozess = command => haken('prozess-waechter.mjs', { tool_input: { command }, cwd: LEER });

test('Befehlszerlegung: Umleitungen, Klammern, Vorsätze, bash -c, Anführungszeichen und Heredocs', () => {
  assert.deepEqual(befehlTeile('git push -u origin claude/x 2>&1 | tail -2'), [['git', 'push', '-u', 'origin', 'claude/x'], ['tail', '-2']]);
  assert.deepEqual(befehlTeile('(timeout 60 git push origin main) > /tmp/log 2>&1'), [['git', 'push', 'origin', 'main']]);
  assert.deepEqual(befehlTeile('bash -c "env A=1 nice -n 5 pnpm run check"'), [['pnpm', 'run', 'check']]);
  assert.deepEqual(befehlTeile('git push origin "":claude/x'), [['git', 'push', 'origin', ':claude/x']]);
  assert.deepEqual(befehlTeile('git commit -m "Betreff\n\ngit push origin main"'), [['git', 'commit', '-m', 'Betreff\n\ngit push origin main']]);
  assert.deepEqual(befehlTeile("cat > x.md <<'EOF'\ngit push origin main\nEOF\necho fertig"), [['cat'], ['echo', 'fertig']]);
  assert.deepEqual(befehlTeile('V=$(git rev-parse HEAD) && git push origin "$V":refs/heads/vorschau'), [['git', 'rev-parse', 'HEAD'], ['git', 'push', 'origin', '$V:refs/heads/vorschau']]);
  assert.deepEqual(befehlTeile('if true; then pnpm run check; fi'), [['true'], ['pnpm', 'run', 'check'], ['fi']]);
  assert.deepEqual(befehlTeile('setsid stdbuf -o0 ionice -c 3 watch -n 1 git push origin main'), [['git', 'push', 'origin', 'main']]);
  // Programme mit Pfad zählen wie ohne (Nachprüfung Tier-PR, D3 und D4): auch bei Vorsätzen und Shells.
  assert.deepEqual(befehlTeile('/usr/bin/env A=1 /usr/bin/timeout 5 /usr/bin/pkill node'), [['pkill', 'node']]);
  assert.deepEqual(befehlTeile('/bin/bash -c "/usr/bin/git push origin main"'), [['git', 'push', 'origin', 'main']]);
  assert.deepEqual(befehlTeile('./node_modules/.bin/eslint . && A=/tmp/x node y.mjs'), [['eslint', '.'], ['node', 'y.mjs']]);
});

test('Push-Wächter hält verbotene Pushes an, auch in versteckten Schreibweisen', () => {
  const verboten = [
    'git push origin main', '(git push origin main)', '{ git push origin main; }', 'time git push origin main',
    'timeout 60 git push origin main', 'command git push origin main', 'sudo git push origin main',
    'bash -c "git push origin main"', 'git --no-pager push origin main', 'git --git-dir=.git push origin main',
    'git push origin HEAD:refs/heads/test-live', 'git push origin claude/x main', 'git push origin feature/x',
    'git push origin +claude/x', 'git push --force origin claude/x', 'git push -uf origin claude/x',
    'git push origin claude/x --force-with-lease', 'git push origin :claude/x', 'git push origin "":claude/x',
    "git push origin '':claude/x", 'git push --delete origin claude/x', 'git push --all origin',
    'git push', 'git push origin', 'git push origin HEAD', 'git push upstream claude/x', 'git push origin "claude/$NAME"',
    'git add -A && git commit -qm x && git push origin claude/x', 'git merge y && git push origin claude/x',
    'find . -name x -exec git push origin claude/x \\;', '/usr/bin/git push origin main', '/usr/bin/git push --force origin claude/x',
    '/usr/bin/sudo /usr/bin/git push origin main',
    // Nachprüfung Tier-PR (K1): Pfad hinter find -exec.
    'find . -name x -exec /usr/bin/git push origin main \\;', 'find . -name x -exec /usr/bin/git push --force origin claude/x \\;',
  ];
  for (const befehl of verboten) assert.equal(push(befehl).exit, 2, befehl);
});

test('Push-Wächter lässt erlaubte Formen und bloßen Text durch', () => {
  const erlaubt = [
    'git push -u origin claude/x 2>&1 | tail -2', 'git push origin claude/x > /tmp/log 2>&1', 'git push origin claude/x 2>/dev/null',
    'git diff --check && git push -u origin claude/x', 'git push origin claude/x && git log -1',
    'git push origin refs/heads/claude/x', 'git push origin HEAD:refs/heads/claude/x', 'git push -o ci.skip origin claude/x',
    'git fetch origin vorschau && V=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree \'HEAD^{tree}\' -p origin/vorschau -m "Vorschau: x, Stand $(git rev-parse --short HEAD)" -m \'Zeilen\') && git push origin "$V":refs/heads/vorschau',
    'git commit -m "Betreff\n\ngit push origin main ist verboten"', "cat > x.md <<EOF\ngit push origin main\nEOF",
    'git log --grep push', 'grep -n "git push" CLAUDE.md',
  ];
  for (const befehl of erlaubt) assert.equal(push(befehl).exit, 0, `${befehl}\n${push(befehl).text}`);
});

test('Wächter für lange Prüfungen: lange Läufe nur im Hintergrund mit langer Frist', () => {
  const langeLaeufe = [
    'pnpm run check', 'pnpm check', 'pnpm --silent run check', 'env QA_DIST=x pnpm run check', 'if true; then pnpm run check; fi',
    'bash -c "pnpm run check"', 'pnpm -C /x run check', 'pnpm run test:full -- --browser all', 'pnpm run check 2>&1 | tail -30',
    'nice node tests/browser/run.mjs --suite full core', 'pnpm exec node tests/browser/run.mjs --suite full',
    'node tests/browser/run.mjs --suite ci 2>&1 | tail', 'QA_FRAME_DELAY_MS=150 node tests/browser/run.mjs --suite ci',
  ];
  for (const befehl of langeLaeufe) assert.equal(lang(befehl).exit, 2, befehl);
  const kurz = [
    'pnpm test', 'pnpm run build', 'pnpm run test:browser:webkit', 'node tests/browser/run.mjs --suite smoke',
    'node tests/browser/run.mjs --suite ci kontrast', 'node tests/browser/run.mjs --suite ci --browser firefox kontrast 2>&1 | tail',
    'git commit -m "Betreff\n\npnpm run check grün"', 'grep "suite full" CLAUDE.md', 'echo "node tests/browser/run.mjs --suite full"',
    "gh pr create --body \"$(cat <<'EOF'\n## Prüfung\npnpm run check grün (it's ok)\nEOF\n)\"",
    'node --check tests/browser/run.mjs', 'node -c tests/browser/run.mjs && echo ok',
  ];
  for (const befehl of kurz) assert.equal(lang(befehl).exit, 0, befehl);
  assert.equal(lang('pnpm run check', { run_in_background: true }).exit, 2, 'Hintergrund ohne Frist');
  assert.equal(lang('pnpm run check', { run_in_background: true, timeout: 600000 }).exit, 2, 'zu kurze Frist');
  assert.equal(lang('pnpm run check', { run_in_background: true, timeout: 3600000 }).exit, 0);
  assert.equal(lang('pnpm run check', { run_in_background: true, timeout: 7200000 }).exit, 0);
});

test('Prozess-Wächter: Beenden nur mit fester PID (Spieltest Tier-PR, 30.11.2026)', () => {
  const gefaehrlich = [
    'pkill -f server.mjs', 'pkill node', 'killall node', 'sleep 1; pkill -f preview-server', 'bash -c "pkill -f vite"',
    'kill $(pgrep -f preview-server)', 'kill `lsof -t -i:4173`', 'pgrep -f server.mjs | xargs kill', 'pgrep -f x | xargs -r kill -9',
    'kill', 'kill -9', 'fuser -k 4173/tcp', 'kill "$(cat server.pid)"',
    // Nach der Schlussprüfung (N1 bis N3): Umschreibungen über Variable, Pfad, Port, Prozessgruppe und Vorsätze.
    'P=$(pgrep -f server.mjs); kill $P', 'P=`lsof -t -i:4173`; kill -9 $P', 'for p in $(pgrep -f server.mjs); do kill $p; done',
    'pgrep -f server.mjs | while read p; do kill $p; done', 'P=$(pidof node) && kill ${P}', '/usr/bin/pkill -f server.mjs', '/bin/kill $(pgrep node)',
    'npx kill-port 4173', 'pnpm dlx kill-port 4173', 'kill 0', 'kill -9 0', 'kill 1', 'kill -- -1', 'setsid pkill node', 'stdbuf -o0 pkill node',
    'ionice -c 3 pkill node', 'busybox pkill node', 'watch -n 1 pkill node', 'find . -maxdepth 0 -exec pkill node \\;', 'killall5 -9',
    '/usr/bin/env pkill node', '/usr/bin/sudo pkill node', '/usr/bin/timeout 5 pkill node', '/usr/bin/nohup killall node', 'kill -- -1 4387',
    // Nachprüfung Tier-PR (K2): Nach dem ersten Signal ist -1 oder -PID ein Ziel (alle Prozesse, Prozessgruppe).
    'kill -9 -1 4387', 'kill -TERM -1 4387', 'kill -s TERM -1 4387', 'kill -KILL -4387 4388', 'kill 4387 -9',
  ];
  for (const befehl of gefaehrlich) assert.equal(prozess(befehl).exit, 2, befehl);
  const erlaubt = [
    'kill 4387', 'kill -9 4387', 'kill -TERM 4387 4388', 'kill -s TERM 4387', 'kill %1', 'kill -l', 'node treiber.mjs & P=$!; sleep 1; kill $P', 'kill ${P}', 'pgrep -f server.mjs',
    'grep -n "pkill" docs/fehler-nicht-wiederholen.md', 'echo "kill $(pgrep node)"', 'git commit -m "pkill verboten"', 'ls skill',
    'kill $!', 'node s.mjs & sleep 2; kill $!', 'kill %+', 'kill %-', 'kill %treiber', 'kill -0 $P', "trap 'kill $P' EXIT",
    'kill -0 4387 && echo lebt', 'grep -rn kill-port .claude', 'timeout -s KILL 60 node x.mjs', 'pgrep -f preview-server; kill 4387',
    'kill %%', 'kill -9 -- 4387', 'pgrep -f server.mjs; kill -0 $P', 'P=$(pgrep -f x); kill -s 0 $P',
  ];
  for (const befehl of erlaubt) assert.equal(prozess(befehl).exit, 0, befehl);
  assert.match(prozess('pkill -f server.mjs').text, /kill <PID>/);
});

test('Push-Wächter prüft die Commits der Quelle im Wegwerf-Repository', t => {
  const basis = mkdtempSync(path.join(tmpdir(), 'wk-haken-git-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  const arbeit = path.join(basis, 'arbeit');
  const git = (...args) => execFileSync('git', ['-c', 'commit.gpgsign=false', ...args], { cwd: arbeit, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const als = (name, mail) => ({ GIT_AUTHOR_NAME: name, GIT_AUTHOR_EMAIL: mail, GIT_COMMITTER_NAME: name, GIT_COMMITTER_EMAIL: mail });
  const commit = (datei, inhalt, nachricht = 'Probe', wer = als('Claude', 'noreply@anthropic.com')) => {
    mkdirSync(path.dirname(path.join(arbeit, datei)), { recursive: true });
    writeFileSync(path.join(arbeit, datei), inhalt);
    git('add', datei);
    execFileSync('git', ['-c', 'commit.gpgsign=false', 'commit', '-qm', nachricht], { cwd: arbeit, env: { ...process.env, ...wer } });
  };
  execFileSync('git', ['init', '-q', '--bare', path.join(basis, 'remote.git')]);
  execFileSync('git', ['init', '-q', '-b', 'claude/basis', arbeit]);
  git('remote', 'add', 'origin', path.join(basis, 'remote.git'));
  commit('a.txt', 'Anfang\n');
  git('push', '-q', 'origin', 'claude/basis');
  const zweig = (name, ...schritte) => { git('checkout', '-q', '-b', name, 'claude/basis'); for (const s of schritte) s(); };

  zweig('claude/fremd', () => commit('a.txt', 'zwei\n', 'Probe', als('Fremd', 'fremd@example.org')));
  const fremd = push('git push origin claude/fremd', arbeit);
  assert.equal(fremd.exit, 2);
  assert.match(fremd.text, /claude\/fremd/);
  zweig('claude/sauber', () => commit('b.txt', 'sauber\n'));
  assert.equal(push('git push -u origin claude/sauber', arbeit).exit, 0, 'ein fremder Commit auf einem anderen Branch hält nicht an');
  assert.equal(push(`git -C ${arbeit} push origin claude/fremd`).exit, 2, 'mit -C aus einem Ordner ohne Git');

  zweig('claude/leer', () => commit('c.txt', 'Zeile mit Leerzeichen am Ende \n'));
  assert.equal(push('git push origin claude/leer', arbeit).exit, 2);
  zweig('claude/mail', () => commit('d.txt', `Kontakt ${fremdeMail}\n`));
  assert.equal(push('git push origin claude/mail', arbeit).exit, 2);
  zweig('claude/nachricht', () => commit('e.txt', 'x\n', `Betreff\n\nGemeldet von ${fremdeMail}`));
  assert.equal(push('git push origin claude/nachricht', arbeit).exit, 2, 'Adresse in der Commit-Nachricht');
  zweig('claude/privat', () => commit('f.txt', `Gruß an ${PRIVAT}\n`));
  assert.equal(push('git push origin claude/privat', arbeit).exit, 2, 'Muster aus WK_PRIVAT');
  zweig('claude/pass', () => commit('wunderkompass-pass.json', '{"app":"earth-explorer"}\n'));
  assert.equal(push('git push origin claude/pass', arbeit).exit, 2);
  zweig('claude/pass-umlaut', () => commit('daten/päss.json', '{"app":"earth-explorer"}\n'));
  assert.equal(push('git push origin claude/pass-umlaut', arbeit).exit, 2, 'Umlaut im Dateinamen (Git setzt ihn sonst in Anführungszeichen; Schlussprüfung, 30.11.2026)');
  zweig('claude/harmlos', () => {
    commit('tests/fixtures/testpass.json', '{"app":"earth-explorer"}\n');
    commit('g.txt', `Bild icon@2x.webp, ${['beispiel', 'example.com'].join('@')}\nCo-Authored-By: Claude <noreply@anthropic.com>\n`);
  });
  assert.equal(push('git push origin claude/harmlos', arbeit).exit, 0, 'Testpass, Bildname, Beispieladresse');
  // Ein sauberer Merge zählt nur mit dem, was er selbst ändert; die schon gepushte Gegenseite prüft der Wächter
  // nicht noch einmal (Nachprüfung Fleisch-Paket 1, N5: mit -m hielt sie an).
  zweig('claude/seite-pass', () => commit('daten/alt-pass.json', '{"app":"earth-explorer"}\n'));
  git('push', '-q', 'origin', 'claude/seite-pass');
  zweig('claude/merge-sauber', () => execFileSync('git', ['-c', 'commit.gpgsign=false', 'merge', '-q', '--no-ff', '--no-edit', 'claude/seite-pass'], { cwd: arbeit, env: { ...process.env, ...als('Claude', 'noreply@anthropic.com') } }));
  assert.equal(push('git push origin claude/merge-sauber', arbeit).exit, 0, 'sauberer Merge einer gepushten Gegenseite');

  git('checkout', '-q', '--detach', 'claude/fremd');
  assert.equal(push('git push origin HEAD:refs/heads/claude/neu', arbeit).exit, 2, 'losgelöster HEAD mit fremdem Commit');
  git('checkout', '-q', 'claude/sauber');
  assert.equal(push('V=$(git commit-tree "HEAD^{tree}" -p HEAD -m x) && git push origin "$V":refs/heads/vorschau', arbeit).exit, 0);

  // Sicherungs-Wächter: Nebenordner mit geänderter Datei, voller Dateiname in der Meldung.
  const neben = path.join(basis, 'neben');
  git('worktree', 'add', '-q', neben, 'claude/basis');
  writeFileSync(path.join(neben, 'a.txt'), 'geändert\n');
  const sicherung = haken('sicherung.mjs', { cwd: arbeit });
  assert.equal(sicherung.exit, 2);
  assert.match(sicherung.text, /z\. B\. a\.txt/);
  assert.equal(haken('sicherung.mjs', { cwd: arbeit, stop_hook_active: true }).exit, 0);
});

test('Push-Wächter: Lint für geänderte Skripte im Stand des Commits (zweimal vergessen, 30.11.2026)', t => {
  const basis = mkdtempSync(path.join(tmpdir(), 'wk-haken-lint-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  const arbeit = path.join(basis, 'arbeit');
  const git = (...args) => execFileSync('git', ['-c', 'commit.gpgsign=false', '-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', ...args], { cwd: arbeit, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const commit = (datei, inhalt) => { writeFileSync(path.join(arbeit, datei), inhalt); git('add', datei); git('commit', '-qm', 'Probe'); };
  execFileSync('git', ['init', '-q', '--bare', path.join(basis, 'remote.git')]);
  execFileSync('git', ['init', '-q', '-b', 'claude/basis', arbeit]);
  git('remote', 'add', 'origin', path.join(basis, 'remote.git'));
  commit('eslint.config.mjs', "export default [{ rules: { 'no-unused-vars': 'warn' } }];\n");
  git('push', '-q', 'origin', 'claude/basis');
  const zweig = (name, ...schritte) => { git('checkout', '-q', '-b', name, 'claude/basis'); for (const s of schritte) s(); };

  zweig('claude/lint-warnung', () => commit('messen.cjs', 'const unbenutzt = 1;\n'));
  assert.equal(push('git push origin claude/lint-warnung', arbeit).exit, 0, 'ohne node_modules entfällt nur der Lint');
  symlinkSync(path.join(HAKEN, '..', '..', 'node_modules'), path.join(arbeit, 'node_modules'));
  writeFileSync(path.join(arbeit, '.git', 'info', 'exclude'), 'node_modules\n');
  const warnung = push('git push origin claude/lint-warnung', arbeit);
  assert.equal(warnung.exit, 2, 'auch eine Warnung hält an (--max-warnings 0)');
  assert.match(warnung.text, /messen\.cjs:1 Warnung no-unused-vars/);
  // Geprüft wird der Stand des Commits, nicht die Arbeitskopie; ein anderer Branch zählt nicht.
  zweig('claude/lint-sauber', () => commit('gut.mjs', 'export const genutzt = 1;\n'));
  writeFileSync(path.join(arbeit, 'gut.mjs'), 'const kaputt = 1;\n');
  assert.equal(push('git push origin claude/lint-sauber', arbeit).exit, 0, 'nicht committete Änderung zählt nicht');
  git('checkout', '-q', '--', 'gut.mjs');
  assert.equal(push('git push origin claude/lint-warnung', arbeit).exit, 2, 'Quelle ist ein anderer Branch als HEAD');
  zweig('claude/lint-geloescht', () => { commit('weg.js', 'const weg = 1;\n'); git('rm', '-q', 'weg.js'); git('commit', '-qm', 'weg'); });
  assert.equal(push('git push origin claude/lint-geloescht', arbeit).exit, 0, 'später gelöschte Datei');
  zweig('claude/lint-text', () => commit('notiz.txt', 'const x = 1;\n'));
  assert.equal(push('git push origin claude/lint-text', arbeit).exit, 0, 'nur Skriptdateien');
  // Dateinamen aus Git: Umbenennung, Umlaut, nur im Merge geändert, Symlink (Schlussprüfung Fleisch-Paket 1, 30.11.2026).
  const langerText = 'module.exports = {\n  eins: 1,\n  zwei: 2,\n  drei: 3,\n  vier: 4,\n  fuenf: 5,\n};\n';
  zweig('claude/lint-alt', () => commit('alt.cjs', langerText));
  git('push', '-q', 'origin', 'claude/lint-alt');
  git('checkout', '-q', '-b', 'claude/lint-umbenannt', 'claude/lint-alt');
  git('mv', 'alt.cjs', 'neu.cjs');
  commit('neu.cjs', langerText + 'const unbenutzt = 1;\n');
  const umbenannt = push('git push origin claude/lint-umbenannt', arbeit);
  assert.equal(umbenannt.exit, 2, 'umbenannt und geändert');
  assert.match(umbenannt.text, /neu\.cjs:8 Warnung/);
  zweig('claude/lint-neu-umbenannt', () => { commit('a.cjs', 'const unbenutzt = 1;\n'); git('mv', 'a.cjs', 'b.cjs'); git('commit', '-qm', 'umbenannt'); });
  assert.match(push('git push origin claude/lint-neu-umbenannt', arbeit).text, /b\.cjs:1 Warnung/, 'neu und im nächsten Commit umbenannt');
  zweig('claude/lint-umlaut', () => commit('größe-messen.cjs', 'const unbenutzt = 1;\n'));
  assert.match(push('git push origin claude/lint-umlaut', arbeit).text, /größe-messen\.cjs:1 Warnung/, 'Umlaut im Dateinamen');
  zweig('claude/lint-seite', () => commit('seite.txt', 'x\n'));
  git('push', '-q', 'origin', 'claude/lint-seite');
  zweig('claude/lint-merge', () => commit('eigen.txt', 'y\n'));
  git('push', '-q', 'origin', 'claude/lint-merge');
  git('merge', '-q', '--no-commit', 'claude/lint-seite');
  commit('nur-im-merge.cjs', 'const unbenutzt = 1;\n');
  assert.match(push('git push origin claude/lint-merge', arbeit).text, /nur-im-merge\.cjs:1 Warnung/, 'nur im Merge-Commit geändert');
  // „./ziel.mjs“ ist als Code ein Parse-Fehler: Ohne die Symlink-Zeile im Wächter wäre der Fall rot (Nachprüfung, N1).
  zweig('claude/lint-symlink', () => { commit('ziel.mjs', 'export const genutzt = 1;\n'); symlinkSync('./ziel.mjs', path.join(arbeit, 'link.mjs')); git('add', 'link.mjs'); git('commit', '-qm', 'Symlink'); });
  assert.equal(push('git push origin claude/lint-symlink', arbeit).exit, 0, 'Symlink: kein Fehlalarm');
  zweig('claude/lint-rand', () => commit(' rand.cjs', 'const unbenutzt = 1;\n'));
  assert.match(push('git push origin claude/lint-rand', arbeit).text, / rand\.cjs:1 Warnung/, 'Leerzeichen am Anfang des Namens (Nachprüfung, N4)');
  zweig('claude/lint-seite-warnung', () => commit('seite-warnung.cjs', 'const unbenutzt = 1;\n'));
  git('push', '-q', 'origin', 'claude/lint-seite-warnung');
  zweig('claude/lint-merge-sauber', () => git('merge', '-q', '--no-ff', '--no-edit', 'claude/lint-seite-warnung'));
  assert.equal(push('git push origin claude/lint-merge-sauber', arbeit).exit, 0, 'sauberer Merge: gepushte Gegenseite zählt nicht (Nachprüfung, N5)');
});

test('Zeit- und Limit-Haken: deutsche Zeit immer, Hinweis auf /sichern bei hoher Prozentzahl', () => {
  const kontext = prompt => JSON.parse(haken('zeit-und-limit.mjs', { prompt }).text).hookSpecificOutput.additionalContext;
  assert.match(kontext('Hallo'), /^Deutsche Zeit: /);
  assert.doesNotMatch(kontext('Hallo, go'), /sichern/);
  for (const prompt of ['bin bei 90 %', '87,5 Prozent', 'Nutzungslimit fast erreicht', 'bei 99%, go']) assert.match(kontext(prompt), /\/sichern/, prompt);
  // Fehlalarm vom 30.11.2026: Berichte von Helfern kommen als eigene Runde an und enthalten oft Prozentzahlen
  // („P kürzeste 24,4 %“, „Quote 89 %“). Sie stammen nicht vom Nutzer und nennen nie seinen Limit-Stand.
  for (const prompt of [
    'Another Claude session sent a message:\n<agent-message from="a2b5">\n[Subagent hand-back] Quote in der Kopie: 89 %. Nutzungslimit nicht betroffen.\n</agent-message>',
    '<task-notification>\n<status>completed</status>\n<summary>Paket A, 100 % fertig</summary>\n</task-notification>',
    '<system-reminder>\nAnother Claude session sent a message while you were working:\n<agent-message from="x">\n[Subagent hand-back] 90 % richtig\n</agent-message>\n</system-reminder>\n[SYSTEM NOTIFICATION - NOT USER INPUT]\n<task-notification>\n<status>completed</status>\n</task-notification>',
  ]) {
    assert.match(kontext(prompt), /^Deutsche Zeit: /);
    assert.doesNotMatch(kontext(prompt), /sichern/, prompt.slice(0, 40));
  }
  // Schreibt der Nutzer selbst und zitiert dabei nur den Anfang eines Helferberichts, gilt der Hinweis weiter.
  assert.match(kontext('Ich bin bei 92 %. Der Helfer schrieb: [Subagent hand-back] fertig'), /\/sichern/);
});

test('Einstellungen: gültig, jeder Haken am richtigen Ereignis, Fenster 300000 (Nutzer, 01.12.2026)', () => {
  // Kaputtes JSON in .claude/settings.json lädt die ganze Datei nicht, alle Haken wären aus.
  const einstellungen = JSON.parse(readFileSync(new URL('../.claude/settings.json', import.meta.url), 'utf8'));
  assert.equal(einstellungen.autoCompactWindow, 300000, 'Fenster für das automatische Zusammenfassen (CLAUDE.md, „Neuer Chat“)');
  assert.equal(einstellungen.modelSettings, undefined, 'ein Wert je Modell ginge der allgemeinen Schwelle vor');
  // Name allein reicht nicht (Schlussprüfung PR #129): falsches Ereignis, falscher Matcher oder Tippfehler im Typ
  // lassen einen eingetragenen Haken wirkungslos.
  const SOLL = {
    'session-start.sh': 'SessionStart', 'zeit-und-limit.mjs': 'UserPromptSubmit',
    'push-waechter.mjs': 'PreToolUse:Bash', 'lange-pruefung.mjs': 'PreToolUse:Bash', 'prozess-waechter.mjs': 'PreToolUse:Bash',
    'sicherung.mjs': 'Stop',
  };
  const ist = {};
  for (const [ereignis, gruppen] of Object.entries(einstellungen.hooks ?? {})) {
    for (const gruppe of gruppen) {
      for (const h of gruppe.hooks) {
        assert.equal(h.type, 'command', `${ereignis}: nur Befehls-Haken`);
        const name = h.command?.match(/^(?:node )?"\$CLAUDE_PROJECT_DIR"\/\.claude\/hooks\/([\w.-]+)$/)?.[1];
        assert.ok(name, `${ereignis}: Haken liegt nicht in .claude/hooks/ (${h.command})`);
        ist[name] = gruppe.matcher ? `${ereignis}:${gruppe.matcher}` : ereignis;
      }
    }
  }
  assert.deepEqual(ist, SOLL);
  assert.deepEqual(readdirSync(HAKEN).filter(n => n !== 'befehl-teile.mjs').sort(), Object.keys(SOLL).sort(),
    'Dateien in .claude/hooks/ und Einträge in .claude/settings.json decken sich');
});

test.after(() => rmSync(LEER, { recursive: true, force: true }));
