// Haken aus .claude/hooks: Befehlszerlegung, Push-Wächter, Wächter für lange Prüfungen, Prozess-Wächter, Beleg-Wächter
// (mit scripts/beleg.mjs), Sicherungs- und Zeit-Haken.
// Die Fälle stammen aus den Prüfberichten (docs/entwurf/2026-11-30-haken-codepruefung.md, …-haken-schlusspruefung-fable.md).
// Git-Prüfungen laufen in einem Wegwerf-Repository mit ausgedachten Daten. Adressen und Schlüssel werden erst zur
// Laufzeit zusammengesetzt, sonst hielte der Push-Wächter diese Datei selbst an.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { chmodSync, cpSync, existsSync, mkdtempSync, writeFileSync, mkdirSync, realpathSync, rmSync, symlinkSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { befehlLesen, befehlTeile, gitOrt, hakenPruefen, pfadLesen } from '../.claude/hooks/befehl-teile.mjs';
import { haken as belegHaken, fristBis, gesamtfrist } from '../.claude/hooks/beleg-waechter.mjs';
import { haken as langHaken } from '../.claude/hooks/lange-pruefung.mjs';
import { haken as prozessHaken } from '../.claude/hooks/prozess-waechter.mjs';
import { haken as pushHaken } from '../.claude/hooks/push-waechter.mjs';
import { haken as textHaken } from '../.claude/hooks/text-waechter.mjs';
import { FRIST_JE_SATZ_MS, SAETZE } from '../scripts/suiten-im-text.mjs';
import { uebertragbar } from '../scripts/beleg.mjs';
import { SHARDS, shardsOf } from './browser/shards.mjs';

// Wie auf dem Runner der CI: keine globalen Git-Einstellungen, also weder Name noch Mail. Der Container hat beides global;
// ein Wegwerf-Repository ohne eigene Identität fiel darum erst im Pflicht-Check auf (PR #140, Fehlerliste). In `pnpm test`
// erledigt das schon scripts/test-runtime.mjs; die Zeile bleibt für `node --test tests/haken.test.mjs` ohne sie.
process.env.GIT_CONFIG_GLOBAL = '/dev/null';

const HAKEN = fileURLToPath(new URL('../.claude/hooks/', import.meta.url));
const LEER = mkdtempSync(path.join(tmpdir(), 'wk-haken-leer-'));
const PRIVAT = 'erfundenername';
const fremdeMail = ['jemand', 'firma.de'].join('@');

// Mit Zeitgrenze: Ein hängender Haken (z. B. in einer Gegenprobe ohne eigene Frist) macht den Fall rot statt den Lauf endlos.
function haken(name, eingabe, umgebung = {}, programm = process.execPath) {
  const lauf = spawnSync(programm, [path.join(HAKEN, name)], {
    input: JSON.stringify(eingabe), encoding: 'utf8', env: { ...process.env, WK_PRIVAT: PRIVAT, ...umgebung }, timeout: 60000,
  });
  return { exit: lauf.status, text: `${lauf.stdout}${lauf.stderr}` };
}
// Die Bash-Wächter laufen in den meisten Fällen im selben Prozess (Werkzeug-PR E, Idee 2: ohne neuen Node je Fall),
// mit derselben Fehlerbehandlung wie als Haken (hakenPruefen). Asynchrone Wächter (Push, Beleg) liefern ein Promise.
// Als eigenes Programm laufen die Rauchprobe je Wächter, die Frist mit hängendem Test und der Lauf mit anderem Node.
const ergebnis = ({ exit = 0, stdout = '', stderr = '' }) => ({ exit, text: `${stdout}${stderr}` });
function imProzess(waechter, eingabe, umgebung = {}) {
  const lauf = hakenPruefen(waechter, eingabe, { ...process.env, WK_PRIVAT: PRIVAT, ...umgebung });
  return typeof lauf?.then === 'function' ? lauf.then(ergebnis) : ergebnis(lauf);
}
const push = (command, cwd = LEER, umgebung = {}) => imProzess(pushHaken, { tool_input: { command }, cwd }, umgebung);
const lang = (command, extra = {}) => imProzess(langHaken, { tool_input: { command, ...extra }, cwd: LEER });
const prozess = command => imProzess(prozessHaken, { tool_input: { command }, cwd: LEER });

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
  // find -exec: der find-Teil bleibt, jeder Befehl dahinter kommt einzeln dazu (Werkzeug-PR E, Schritt 3).
  assert.deepEqual(befehlTeile("find . -name '*.log' -exec rm {} + -execdir /usr/bin/gh pr merge 5 ';' -ok bash -c 'pkill node' \\; -print"), [
    ['find', '.', '-name', '*.log', '-exec', 'rm', '{}', '+', '-execdir', '/usr/bin/gh', 'pr', 'merge', '5', ';', '-ok', 'bash', '-c', 'pkill node', ';', '-print'],
    ['rm', '{}'], ['gh', 'pr', 'merge', '5'], ['pkill', 'node'],
  ]);
  assert.deepEqual(befehlTeile('find . -exec echo a + b {} +'), [['find', '.', '-exec', 'echo', 'a', '+', 'b', '{}', '+'], ['echo', 'a', '+', 'b', '{}']]);
  // Programm erst von der Shell eingesetzt (Werkzeug-PR E, Schritt 3): which, command -v und Variablen mit festem Wert
  // werden aufgelöst, auch über bash -c hinweg; command -v selbst führt nichts aus; Offenes behält sein $.
  assert.deepEqual(befehlTeile('$(which git) push origin main'), [['which', 'git'], ['git', 'push', 'origin', 'main']]);
  assert.deepEqual(befehlTeile('G="sudo /usr/bin/git"; ${G} push && export K=pkill; bash -c \'"$K" node\''), [['git', 'push'], ['export', 'K=pkill'], ['pkill', 'node']]);
  assert.deepEqual(befehlTeile('P=$(type -P git) && `command -v true` && $P status'), [['type', '-P', 'git'], ['command', '-v', 'true'], ['true'], ['git', 'status']]);
  assert.deepEqual(befehlTeile('echo "$(which git)"; command -pv pkill; G=$G; $G push; $(echo git) push'),
    [['which', 'git'], ['echo', '$(→git)'], ['command', '-pv', 'pkill'], ['$G', 'push'], ['echo', 'git'], ['$(…)', 'push']]);
  assert.deepEqual(befehlTeile('/bin/bash -c "/usr/bin/git push origin main"'), [['git', 'push', 'origin', 'main']]);
  assert.deepEqual(befehlTeile('./node_modules/.bin/eslint . && A=/tmp/x node y.mjs'), [['eslint', '.'], ['node', 'y.mjs']]);
});

test('Befehlszerlegung: Shell-Eingaben, alias und Skripte anderer Sprachen (Werkzeug-PR E, Schritt 3c)', () => {
  const p = 'git push origin main';
  // Die Shell liest ihre Befehle von der Standardeingabe: Heredoc, Here-String, Pipe von echo, printf, cat und tee;
  // dazu alias, bash -o … -c und $(…) im Körper eines Heredocs ohne zitierte Marke (das setzt die äußere Shell ein).
  for (const befehl of [
    `bash <<'EOF'\n${p}\nEOF`, `sh -s <<EOF\n${p}\nEOF`, `bash <<< '${p}'`, `source /dev/stdin <<< "${p}"`, `bash - <<< "${p}"`,
    `echo '${p}' | bash`, `printf '%s\\n' '${p}' | sh`, `cat <<'EOF' | bash\n${p}\nEOF`, `echo '${p}' | tee | bash`,
    `bash -o pipefail <<'EOF'\n${p}\nEOF`, `bash -o pipefail -c '${p}'`, `alias p='${p}'\np`, `C="${p}"; echo "$C" | bash`,
    `cat <<EOF\n$(${p})\nEOF`, `bash -s eins zwei <<< '${p}'`, `C='push origin main'; echo "git $C" | bash`,
  ]) assert.deepEqual(befehlTeile(befehl).at(-1), p.split(' '), befehl);
  // Kein Shell-Text: zitierte Marke, Skriptdatei; Pipe von einem anderen Programm (Inhalt unbekannt: text null).
  assert.deepEqual(befehlTeile(`cat <<'EOF'\n$(${p})\nEOF`), [['cat']]);
  assert.deepEqual(befehlTeile(`bash x.sh <<< '${p}'`), [['bash', 'x.sh']]);
  assert.deepEqual(befehlLesen('git log | bash').teile, [['git', 'log'], ['bash']]);
  assert.deepEqual(befehlLesen('git log | bash').skripte, [{ programm: 'bash', text: null }]);
  assert.deepEqual(befehlLesen('curl -s x | python3').skripte, [{ programm: 'python3', text: null }]);
  // Prozess-Ersetzung: Die Shell liest die Ausgabe eines anderen Befehls; ihr Text ist unbekannt (Code-Prüfung E, Paket A, V2).
  assert.deepEqual(befehlLesen("sh <(echo 'git push')").skripte, [{ programm: 'sh', text: null }]);
  assert.deepEqual(befehlLesen("bash < <(echo 'git push')").skripte, [{ programm: 'bash', text: null }]);
  assert.deepEqual(befehlLesen("source <(echo 'git push')").skripte, [{ programm: 'source', text: null }]);
  // Endpunkte wie GitHub sie liest: doppelte Schrägstriche, „.“ und Port fallen weg, „..“ ist nicht lesbar (Paket B, B3).
  assert.equal(pfadLesen('repos/o/r//' + 'branches/x'), 'repos/o/r/' + 'branches/x');
  assert.equal(pfadLesen('https://api.github.com:443/repos/o/r'), 'repos/o/r');
  assert.equal(pfadLesen('repos/o/r/./git/refs'), 'repos/o/r/git/refs');
  assert.equal(pfadLesen('/repos/o/r/'), 'repos/o/r');
  assert.equal(pfadLesen('repos/o/r%2Fx'), 'repos/o/r/x');
  assert.equal(pfadLesen('repos/o/r/../x'), null);
  // Skripte anderer Sprachen: der Code als Text, Variablen mit festem Wert eingesetzt; Module und Dateien ohne Text.
  const skripte = befehl => befehlLesen(befehl).skripte;
  assert.deepEqual(skripte("python3 -W ignore -c 'print(2)'"), [{ programm: 'python3', text: 'print(2)' }]);
  assert.deepEqual(skripte("python3 - <<'EOF'\nprint(1)\nEOF"), [{ programm: 'python3', text: 'print(1)\n' }]);
  assert.deepEqual(skripte('echo hallo | python3'), [{ programm: 'python3', text: 'hallo\n' }]);
  assert.deepEqual(skripte("node -e 'process.kill(1)'"), [{ programm: 'node', text: 'process.kill(1)' }]);
  assert.deepEqual(skripte("node --print '1+1'"), [{ programm: 'node', text: '1+1' }]);
  assert.deepEqual(skripte("perl -ne 'print' x"), [{ programm: 'perl', text: 'print' }]);
  assert.deepEqual(skripte("ruby -e 'puts 1'"), [{ programm: 'ruby', text: 'puts 1' }]);
  assert.deepEqual(skripte("php -r 'echo 1;'"), [{ programm: 'php', text: 'echo 1;' }]);
  assert.deepEqual(skripte("deno eval 'x'"), [{ programm: 'deno', text: 'x' }]);
  assert.deepEqual(skripte("bun -e 'x' && tsx -e 'y'"), [{ programm: 'bun', text: 'x' }, { programm: 'tsx', text: 'y' }]);
  assert.deepEqual(skripte("awk '{print $1}' x"), [{ programm: 'awk', text: '{print $1}' }]);
  assert.deepEqual(skripte('A=pkill; python3 -c "print(\'$A\')"'), [{ programm: 'python3', text: "print('pkill')" }]);
  for (const befehl of ['python3 -m json.tool x.json', 'python3 x.py', 'node x.mjs', 'node --test tests/haken.test.mjs', 'awk -f prog.awk x', 'bun run x']) {
    assert.deepEqual(skripte(befehl), [], befehl);
  }
});

test('Befehlszerlegung: Vorsätze mit Wert, Ordnerwechsel und einfacher Aufbau (Werkzeug-PR E, Schritt 3d)', () => {
  // Schalter mit Wert bei sudo und env: Der Wert ist nicht das Programm (sudo -u root pkill node ging am Prozess-Wächter
  // vorbei, sudo -u root pnpm run check am Wächter für lange Prüfungen). env -S teilt seinen Wert in Wörter; gebündelte
  // und abgekürzte Schalter wie getopt.
  for (const befehl of [
    'sudo -u root pkill node', 'sudo -g x -u y pkill node', 'sudo --user root pkill node', 'sudo --user=root pkill node',
    'sudo -uroot pkill node', 'sudo -E -u root pkill node', 'sudo -nu root pkill node', 'sudo -hhost pkill node',
    'sudo --us root pkill node', 'sudo -D /tmp pkill node', 'sudo --chdir=/tmp pkill node', 'sudo -R /x -i pkill node',
    "env -S 'pkill node'", 'env -S"pkill node"', "env -vS 'pkill node'", "env --split-string 'pkill node'",
    "env --split-string='pkill node'", "env --spl='pkill node'", 'env -iC /tmp pkill node', 'env -C/tmp pkill node',
    'env --chdir /tmp pkill node', "env -S '-u X A=1 pkill node'", "env -S 'pkill \"node\"'", 'env -- A=1 pkill node',
    'env - pkill node', 'env -i A=1 B=2 pkill node', 'sudo -h pkill node', `env -S "'pkill' node"`,
  ]) assert.deepEqual(befehlTeile(befehl).at(-1), ['pkill', 'node'], befehl);
  // Ordnerwechsel für einen einzelnen Befehl (env -C, sudo -D, sudo -R, sudo -i): Der Push-Wächter hält dann an.
  const wechsel = befehl => befehlLesen(befehl).ordnerwechsel;
  for (const befehl of [
    'env -C /x git push', 'env -iC/x git push', 'env --chdir=/x git push', 'env --ch /x git push', "env -S '-C /x git push'",
    'sudo -D /x git push', 'sudo --chdir /x git push', 'sudo -R /x git push', 'sudo -i git push', 'sudo --login git push',
    'echo $(env -C /x git status)',
  ]) assert.equal(wechsel(befehl).length, 1, befehl);
  for (const befehl of ['env -u C git push', 'sudo -u D git push', 'cd /x && git push', 'env A=1 git push']) assert.deepEqual(wechsel(befehl), [], befehl);
  // env -S wie GNU env 9.4: \_ trennt Wörter außerhalb von "…", in "…" ist es ein Leerzeichen (Code-Prüfung E3d, V3:
  // env -S 'pkill\_node' ging am Prozess-Wächter vorbei, env -S 'git\_push\_origin\_main' am Push-Wächter).
  for (const [befehl, soll] of [
    ["env -S 'pkill\\_node'", ['pkill', 'node']], ["env -S 'pkill\\_\\_node'", ['pkill', 'node']], ['env -S pkill\\\\_node', ['pkill', 'node']],
    [`env -S '"a\\_b" c'`, ['a b', 'c']], ["env -S 'a\\\\b'", ['a\\b']], [`env -S 'a\\"b'`, ['a"b']],
  ]) assert.deepEqual(befehlTeile(befehl).at(-1), soll, befehl);
  // Einfacher Aufbau: nur Aufrufe nacheinander (&&, ;, Zeilenumbruch), jeder Aufruf steht so da, wie ihn die Shell
  // ausführt. Dann weiß der Push-Wächter, in welchem Ordner nach cd, pushd und popd ein Push läuft.
  // Nach && geht die Kette über Zeilenumbrüche, Leerzeilen und Kommentare weiter (Code-Prüfung E3d, V1).
  const ketten = befehl => befehlLesen(befehl).ketten;
  assert.deepEqual(ketten('a && b; c\nd'), [0, 0, 1, 2]);
  assert.deepEqual(ketten('a &&\nb'), [0, 0]);
  assert.deepEqual(ketten('a && # x\n\nb\nc'), [0, 0, 1]);
  assert.deepEqual(ketten('a;\nb'), [0, 2]);
  const einfach = befehl => befehlLesen(befehl).einfach;
  for (const befehl of [
    'cd x && git push origin claude/x', 'cd x; git push origin claude/x', 'cd x\ngit push origin claude/x',
    'git diff --check && cd x && git push -u origin claude/x 2>&1', 'pushd x >/dev/null && popd && git push origin claude/x',
    "cat > a.md <<'EOF'\ncd x | y\nEOF\ngit push origin claude/x", 'sudo git push origin claude/x', 'export A=1 && cd x',
    // Eine Pipe bleibt einfach; ein cd darin hält der Push-Wächter über `pipes` an (Code-Prüfung E3d, S3).
    'cd x | git push origin claude/x', 'cd x |& cat; git push origin claude/x', 'cd x && git push origin claude/x 2>&1 | tail -3',
  ]) assert.equal(einfach(befehl), true, befehl);
  for (const befehl of [
    '(cd x && git push origin claude/x)', 'cd x || true; git push origin claude/x',
    'cd x & git push origin claude/x', 'echo $(cd x); git push origin claude/x',
    'echo `cd x`; git push origin claude/x', "bash -c 'cd x && git push origin claude/x'", 'if true; then cd x; fi; git push',
    'for d in x; do cd $d; done; git push', 'D=x; cd x && git push', "alias c='cd x'\nc && git push", 'f() { cd x; }; f; git push',
    'G=git; cd x && $G push', "bash <<'EOF'\ncd x\nEOF\ngit push", 'find . -exec cd {} \\; ; git push', 'cat <<EOF\n$(cd x)\nEOF\ngit push',
    'case x in x) cd x;; esac; git push', 'while false; do cd x; done; git push', '! cd x; git push', 'select d in x; do cd x; done',
    'if false; then true; cd x; fi; git push', 'cd x && $G push', 'command cd x && git push', 'CDPATH=y cd x && git push',
    '{ cd x; } && git push',
  ]) assert.equal(einfach(befehl), false, befehl);
  // Grund, Pipes und Umleitungen je Teil (Code-Prüfung E3d, S1 und S3).
  const grund = befehl => befehlLesen(befehl).grund;
  assert.equal(grund('cd x && git push'), null);
  assert.equal(grund('(cd x) && git push'), 'Klammern ( … )');
  assert.equal(grund('cd x || true; git push'), '„||“');
  assert.equal(grund('cd x & git push'), '„&“');
  assert.equal(grund('echo $(cd x); git push'), '$( … ) oder Backticks');
  assert.equal(grund('{ cd x; } && git push'), 'geschweifte Klammern { … }');
  assert.equal(grund('if true; then cd x; fi; git push'), 'das Steuerwort „if“');
  assert.equal(grund('cd x && $G push'), 'ein Programm aus einer Variablen („$G“)');
  assert.equal(grund('command cd x && git push'), 'ein Vorsatz vor cd („command cd x“)');
  assert.match(grund("alias c='cd x'\nc && git push"), /^„c“ läuft anders, als es dasteht \(alias/);
  assert.match(grund('D=x; cd x && git push'), /Zuweisung allein, alias/);
  assert.deepEqual(befehlLesen('cd x && git push 2>&1 | tail -3').pipes, [false, true, true]);
  assert.deepEqual(befehlLesen('cd x |& cat; git push').pipes, [true, true, false]);
  assert.deepEqual(befehlLesen('(cd x) | git push').pipes, null, 'nur wenn einfach');
  assert.deepEqual(befehlLesen('cd x >/dev/null 2>&1 </dev/null && git push 2> f.log').umleitungen, [
    [{ op: '>', ziel: '/dev/null' }, { op: '2>&1', ziel: '' }, { op: '<', ziel: '/dev/null' }], [{ op: '2>', ziel: 'f.log' }],
  ]);
  assert.deepEqual(befehlLesen('>"/gibt/es/nicht" cd x &>> y; cd z >&7 <<<w 3>| v <<EOF\nEOF').umleitungen, [
    [{ op: '>', ziel: '/gibt/es/nicht' }, { op: '&>>', ziel: 'y' }], [{ op: '>&7', ziel: '' }, { op: '3>|', ziel: 'v' }],
  ]);
});

test('Befehlszerlegung: Vorsätze nach Tabellen wie getopt, Code in su, script, flock, watch und trap (Werkzeug-PR E, Schritt 3f)', () => {
  // Jeder Vorsatz liest seine Schalter nach der getopt-Zeichenkette des echten Programms (tests/haken-schalter.test.mjs
  // vergleicht sie mit den installierten Programmen). Vorher sprang der Leser bei exec, xargs, ionice, stdbuf und
  // timeout nur über bekannte Kurzformen: Lange Schalter mit Wert (xargs --max-args 1) und der Wert von exec -a galten
  // als Programm (Code-Prüfung E3d, S2). unbuffer, chrt, taskset, flock, doas, strace, su, runuser, script und nsenter
  // kannte er gar nicht (Verlauf der Ideen-Sammlung, „Prozess-Wächter, selten“).
  for (const befehl of [
    'exec -a x pkill node', 'exec -cl pkill node', 'xargs --max-args 1 pkill node', 'xargs --delimiter , pkill node', 'xargs -0 -n1 pkill node',
    'xargs -I{} pkill node', 'xargs --replace pkill node', 'ionice --class 3 pkill node', 'ionice -c3 -n7 pkill node', 'stdbuf --output L pkill node',
    'stdbuf -oL -eL pkill node', 'timeout --signal KILL 5 pkill node', 'timeout --kill-a 3 5 pkill node', 'timeout -k3 5 pkill node',
    'chrt -o 0 pkill node', 'chrt --rr 5 pkill node', 'chrt -T 1 -P 2 -D 3 -d 0 pkill node', 'taskset 0x1 pkill node', 'taskset -c 0 pkill node',
    'flock /tmp/l pkill node', 'flock -w 1 /tmp/l pkill node', "flock -w 1 /tmp/l -c 'pkill node'", "flock /tmp/l --command 'pkill node'",
    "script -qc 'pkill node' /dev/null", "script -q /dev/null -c 'pkill node'", "script --command 'pkill node'", "su -c 'pkill node'",
    "su root -c 'pkill node'", "su -c 'pkill node' root", "su - root -c 'pkill node'", "su --session-command='pkill node'",
    "su -s /bin/sh -c 'pkill node'", 'runuser -u root pkill node', 'runuser -u root -- pkill node', "runuser -l root -c 'pkill node'",
    'nsenter -t 1 pkill node', 'nsenter -t 1 -m -u pkill node', 'nsenter --target=1 --mount pkill node', 'nsenter -S 0 -t 1 pkill node',
    'strace -o x pkill node', 'strace -f -e trace=all pkill node', 'unbuffer pkill node', 'unbuffer -p pkill node', 'doas -u root pkill node',
    'doas -n pkill node', "watch 'pkill node'", 'watch -n 1 pkill node', 'watch -x pkill node', 'watch -n1 -x pkill node', 'watch -d pkill node',
    'nice -5 pkill node', 'nice --5 pkill node', 'nice -n 5 -2 pkill node', 'setsid -f pkill node', 'sudo --no-update pkill node',
    'sudo --preserve-env=PATH pkill node', 'env --default-signal pkill node', 'env --default-signal=INT pkill node', 'time -p pkill node',
    'command -p pkill node', 'builtin pkill node', "trap 'pkill node' EXIT", "trap -- 'pkill node' EXIT INT", 'coproc pkill node',
    'coproc X { pkill node; }',
  ]) assert.ok(befehlTeile(befehl).some(teil => teil.join(' ') === 'pkill node'), `${befehl}: ${JSON.stringify(befehlTeile(befehl))}`);
  // Ohne Befehl: taskset -p, chrt -p und ionice -p ändern nur einen laufenden Prozess, chrt -m und doas -L zeigen nur
  // etwas an, flock 9 sperrt nur eine geöffnete Datei.
  for (const befehl of ['taskset -p 1', 'taskset -p 0x1 4387', 'chrt -p 4387', 'chrt -m', 'ionice -p 4387', 'ionice -c 3 -p 4387', 'flock 9', 'doas -L']) {
    assert.deepEqual(befehlTeile(befehl), [], befehl);
  }
  // trap mit weniger als zwei Angaben, mit - oder -p führt nichts aus.
  for (const befehl of ['trap - EXIT', 'trap -p', 'trap EXIT', "trap '' INT"]) assert.equal(befehlTeile(befehl).length, 1, befehl);
  // Kennt die Tabelle einen Schalter nicht, bräche das echte Programm ab; eine Lücke in der Tabelle (oder ein neueres
  // Programm) darf aber nichts durchlassen. Dann steht „$(programm)“ vorn, und befehlLesen meldet ein Skript mit
  // unbekanntem Inhalt: Jeder Wächter sucht seine Stichwörter im ganzen Befehl. parallel baut seinen Befehl aus den
  // Eingaben und ist immer unklar.
  for (const [befehl, programm] of [
    ['sudo -X pkill node', 'sudo'], ['strace --quiet pkill node', 'strace'], ['xargs --unbekannt pkill node', 'xargs'], ['timeout --ver 5 pkill node', 'timeout'],
    ['env --argv0 x pkill node', 'env'], ['parallel pkill ::: node', 'parallel'], ['nice -q pkill node', 'nice'], ['chrt -o x pkill node', 'chrt'],
    ['su -s /usr/bin/fish -c x', 'su'],
  ]) {
    const { teile, skripte } = befehlLesen(befehl);
    assert.equal(teile.at(-1)[0], `$(${programm})`, befehl);
    assert.ok(skripte.some(skript => skript.programm === programm && skript.text === null), befehl);
  }
  // python als Shell von su: Der Code ist ein python-Skript.
  assert.deepEqual(befehlLesen("su -s /usr/bin/python3 -c 'print(1)'").skripte, [{ programm: 'python3', text: 'print(1)' }]);
  // Ordnerwechsel: su - und su -l starten eine Login-Shell im Heimatordner, nsenter wechselt Namensraum und Ordner.
  const wechsel = befehl => befehlLesen(befehl).ordnerwechsel;
  for (const befehl of ["su - root -c 'git push'", "su -l -c 'git push'", "su --login -c 'git push'", "runuser -l root -c 'git push'", 'nsenter -t 1 git push', 'nsenter -w/x git push']) {
    assert.equal(wechsel(befehl).length, 1, befehl);
  }
  for (const befehl of ["su -c 'git push'", 'runuser -u x git push', "su -m root -c 'git push'", "su root - -c 'git push'"]) assert.deepEqual(wechsel(befehl), [], befehl);
  // Code in Anführungszeichen: watch ohne -x gibt seine Wörter mit Leerzeichen an sh -c, wie das echte watch.
  assert.deepEqual(befehlTeile('watch git commit -m "a b"'), [['git', 'commit', '-m', 'a', 'b']]);
  assert.deepEqual(befehlTeile('watch -x git commit -m "a b"'), [['git', 'commit', '-m', 'a b']]);
});

test('Push-Wächter hält verbotene Pushes an, auch in versteckten Schreibweisen', async () => {
  const verboten = [
    'git push origin main', '(git push origin main)', '{ git push origin main; }', 'time git push origin main',
    // Schlussprüfung E, V2: Das Muster vor ) in case läuft nie, der Befehl dahinter schon.
    'case x in *) git push origin main;; esac',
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
    // Werkzeug-PR E, Schritt 3: Programm erst von der Shell eingesetzt (in find und mitten im Aufruf streng, offen streng).
    'P=git; find . -execdir $P push -u origin claude/x \\;', 'meinprogramm $(which git) push -u origin claude/x', '"$GIT" push -u origin claude/x',
    // Code-Prüfung E2, S1: GIT_*-Angaben, deren Name Anführungszeichen oder Backslashes zerteilen.
    'export GI""T_DIR=arbeit/.git; git push -u origin claude/x', `env "GI""T_DIR=arbeit/.git" git push -u origin claude/x`,
    "GIT_OBJECT_DIRECTOR''Y=objs git push -u origin claude/x", 'GI\\T_INDEX_FILE=idx git push -u origin claude/x',
    // Werkzeug-PR E, Schritt 3c: Shell-Eingaben, $(…) im Heredoc ohne zitierte Marke, alias; Skripte streng.
    "bash <<'EOF'\ngit push origin main\nEOF", 'cat <<EOF\n$(git push origin main)\nEOF', "alias p='git push origin main'\np",
    'python3 -c \'import os; os.system("git push -u origin claude/x")\'', 'node -e \'require("child_process").execSync("git push -u origin claude/x")\'',
    "python3 <<'EOF'\nimport subprocess\nsubprocess.run(['git', 'push', '-u', 'origin', 'claude/x'])\nEOF",
    // Werkzeug-PR E, Schritt 3f: Anführungszeichen oder Backslash im Wort (Vorfilter), Vorsätze nach Tabelle, trap,
    // coproc, Unterbefehl erst zur Laufzeit und Git-Aliase.
    'git pu""sh origin main', "git pu''sh origin main", 'git p\\ush origin main', "trap 'git push origin main' EXIT",
    'coproc git push origin main', "su -c 'git push origin main'", "watch 'git push origin main'", 'strace -o x git push origin main',
    "su - root -c 'git push -u origin claude/x'", 'nsenter -t 1 git push -u origin claude/x', 'P=push; git $P -u origin claude/x',
    'git $(echo push) -u origin claude/x', "git -c alias.p='!git push origin main' p", 'git -c alias.p=push p origin main',
    'git -c Alias.p=push p origin main', 'git --config-env=alias.p=X p -u origin claude/x', 'git config alias.p push && git p origin main',
    // Gegenprobe e3f-push-alias: Ein Alias nur anlegen (benutzt ihn erst ein späterer Befehl) hält allein die Alias-Prüfung an.
    'git config alias.p push', "git config --global alias.p '!git push origin main'",
    'strace --quiet git push -u origin claude/x', 'P=pu; git ${P}sh -u origin claude/x',
    // Code-Prüfung E, Pakete A und B: Programm zur Laufzeit (V1), Muster im Programmnamen (V2), neuer Stand oder fremder
    // Autor im selben Aufruf (V3), abgekürzte Schalter (V4), Alias aus der Umgebung oder unbekannter Unterbefehl (B1),
    // zitierte Tilde (B4), dazu Einstellungen, die das Ziel umlenken (remote.origin.push, eigener Fund).
    `$(echo 'git push origin test-live')`, "`echo 'git push origin test-live'`", `eval "$(echo 'git push origin test-live')"`,
    `bash -c "$(echo 'git push origin test-live')"`, `read -r C <<< 'git push origin test-live'; $C`, "sh <(echo 'git push origin test-live')",
    "source <(echo 'git push origin test-live')", "bash < <(echo 'git push origin test-live')",
    "find /usr/bin -name 'gi[t]' -exec {} push -u origin claude/x ';'", 'echo git | xargs -I{} {} push origin main', '/usr/bin/gi? push origin main',
    '/usr/bin/g[i]t push origin main', '{git,} push origin main',
    `V=$(git -c user.name=Fremd -c user.email=f@example.org commit-tree 'HEAD^{tree}' -p HEAD -m x) && git push origin "$V":refs/heads/claude/neu`,
    `V=$(git commit-tree 'HEAD^{tree}' -p origin/test-live -m x) && git push origin "$V":refs/heads/vorschau`,
    `V=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree 'HEAD^{tree}' -p claude/fremd -m x) && git push origin "$V":refs/heads/vorschau`,
    `V=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree 'HEAD^{tree}' -p origin/test-live -m "Vorschau mit Opus") && git push origin "$V":refs/heads/vorschau`,
    'git update-ref refs/heads/claude/sauber HEAD~1 && git push origin claude/sauber', 'git reset --hard HEAD~1 && git push origin claude/x',
    'git branch -f claude/sauber HEAD~1 && git push origin claude/sauber', 'git checkout -B claude/x origin/test-live && git push origin claude/x',
    'git fetch origin test-live:claude/x && git push origin claude/x', 'git fetch ../fremd x && git push origin FETCH_HEAD:refs/heads/claude/x',
    'git tag t HEAD && git push origin t:refs/heads/claude/x',
    'git config remote.origin.push refs/heads/claude/x:refs/heads/main && git push origin claude/x',
    'git remote set-url origin ../fremd && git push origin claude/x', 'echo abc > .git/refs/heads/claude/x && git push origin claude/x',
    'git -c remote.origin.push=refs/heads/claude/x:refs/heads/main push origin claude/x',
    'git --config-env=remote.origin.push=X push origin claude/x', 'git push --force-w origin claude/x', 'git push --force-wi origin claude/x',
    'git push --delet origin claude/x', 'git push --del origin claude/x', 'git push --mi origin', 'git push --ta origin',
    'git push --re=x origin claude/x', "GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=alias.p GIT_CONFIG_VALUE_0='push origin main' git p",
    'git -c include.path=/tmp/x p', 'git p', 'git psuh origin main', 'cd ~""; git push origin claude/x', `cd ~\\/; git push origin claude/x`,
    'git push origin "$(git rev-parse HEAD)":refs/heads/claude/x', 'git stash && git push origin stash@{0}:refs/heads/claude/x',
  ];
  for (const befehl of verboten) assert.equal((await push(befehl)).exit, 2, befehl);
});

test('Push-Wächter lässt erlaubte Formen und bloßen Text durch', async () => {
  const erlaubt = [
    'git push -u origin claude/x 2>&1 | tail -2', 'git push origin claude/x > /tmp/log 2>&1', 'git push origin claude/x 2>/dev/null',
    'git diff --check && git push -u origin claude/x', 'git push origin claude/x && git log -1',
    'git push origin refs/heads/claude/x', 'git push origin HEAD:refs/heads/claude/x', 'git push -o ci.skip origin claude/x',
    'git fetch origin vorschau && V=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree \'HEAD^{tree}\' -p origin/vorschau -m "Vorschau: x, Stand $(git rev-parse --short HEAD)" -m \'Zeilen\') && git push origin "$V":refs/heads/vorschau',
    'git commit -m "Betreff\n\ngit push origin main ist verboten"', "cat > x.md <<EOF\ngit push origin main\nEOF",
    'git log --grep push', 'grep -n "git push" CLAUDE.md', 'P=git; $P push -u origin claude/x',
    // Werkzeug-PR E, Schritt 3c: awk hinter dem Push, zitierter Heredoc in eine Datei, .push( in JavaScript, Dateiname.
    "git push -u origin claude/x 2>&1 | awk '{print $1}'", "cat > x.md <<'EOF'\ngit push origin main\nEOF",
    "bash <<'EOF'\ngit push -u origin claude/x\nEOF", "node -e 'const git = []; git.push(1)'",
    'python3 -c \'print(open(".claude/hooks/push-waechter.mjs").read().count("git"))\'',
    // Werkzeug-PR E, Schritt 3f: Vorsätze, die der Leser jetzt kennt, sind keine versteckten Pushes mehr.
    'strace -o /dev/null git push -u origin claude/x', 'git pu""sh -u origin claude/x', "trap 'git push -u origin claude/x' EXIT",
    'git config --get alias.p', 'git -C "$D" status', 'git log -n 1 --format=%H "$REF"',
    // Code-Prüfung E: Was die neuen Regeln nicht treffen dürfen (Vorschau-Rezept mit Namensnennung, lesende Git-Befehle).
    `git fetch origin vorschau && V=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree 'HEAD^{tree}' -p origin/vorschau -m "Vorschau: x, Stand $(git rev-parse --short HEAD)" -m 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>') && git push origin "$V":refs/heads/vorschau`,
    'git status --short && git log --oneline -3', 'git fetch origin test-live && git log --oneline origin/test-live..HEAD', 'git config user.name',
    'git -C /tmp status', 'git branch --show-current && git push -u origin claude/x',
    'git remote -v && git push -u origin claude/x', 'git tag -l && git push -u origin claude/x',
    'git push --follow-tags --dry-run --porcelain --progress --atomic origin claude/x',
    'cd ~ && git status',
    'git rev-parse --short HEAD && git push -u origin claude/x', 'git worktree list', `git push -u origin claude/x 2>&1 | awk '{print $1}'`,
    // Schlussprüfung E, V2 und Idee 1: Shell-Grundformen bleiben frei (case-Muster wie *) sind kein Programm).
    'case "$(git branch --show-current)" in claude/*) echo ok;; *) echo nein;; esac', 'case "$1" in a) git status;; *) git log -1;; esac',
    'if git diff --quiet; then echo sauber; elif true; then git status --short; fi', 'for f in a b; do git log -1 -- "$f"; done',
    'git ls-files | while read f; do echo "$f"; done', '[[ -n "$(git status --short)" ]] && echo offen',
  ];
  for (const befehl of erlaubt) assert.equal((await push(befehl)).exit, 0, `${befehl}\n${(await push(befehl)).text}`);
});

test('Wächter für lange Prüfungen: lange Läufe nur im Hintergrund mit langer Frist', () => {
  const langeLaeufe = [
    'pnpm run check', 'pnpm check', 'pnpm --silent run check', 'env QA_DIST=x pnpm run check', 'if true; then pnpm run check; fi',
    'bash -c "pnpm run check"', 'pnpm -C /x run check', 'pnpm run test:full -- --browser all', 'pnpm run check 2>&1 | tail -30',
    'nice node tests/browser/run.mjs --suite full core', 'pnpm exec node tests/browser/run.mjs --suite full',
    'case x in *) pnpm run check;; esac', // Schlussprüfung E, V2
    'node tests/browser/run.mjs --suite ci 2>&1 | tail', 'QA_FRAME_DELAY_MS=150 node tests/browser/run.mjs --suite ci',
    // Werkzeug-PR E, Schritt 3c: in einer Shell-Eingabe und in Skripten anderer Sprachen.
    "bash <<'EOF'\npnpm run check\nEOF", 'echo "pnpm run test:full" | sh',
    'python3 -c "import subprocess; subprocess.run([\'pnpm\', \'run\', \'check\'])"',
    'node -e "require(\'child_process\').execSync(\'node tests/browser/run.mjs --suite full core\')"',
    // Werkzeug-PR E, Schritt 3d: Schalter mit Wert bei sudo und env, env -S.
    'sudo -u root pnpm run check', "env -S 'pnpm run check'", 'sudo --user=root -E node tests/browser/run.mjs --suite full',
    // Werkzeug-PR E, Schritt 3e: Ordner gewechselt, Node-Schalter mit Wert, corepack, node --run, Schalter hinter run.
    'cd tests/browser && node run.mjs --suite full core', 'cd tests && node browser/run.mjs --suite ci',
    'node --import ./scripts/test-runtime.mjs tests/browser/run.mjs --suite full core', 'node -r a.cjs -r b.cjs tests/browser/run.mjs --suite full',
    'node --unbekannt wert tests/browser/run.mjs --suite full', 'node -- tests/browser/run.mjs --suite full',
    'corepack pnpm run check', "env -S 'A=1\\_pnpm\\_run\\_check'", 'corepack pnpm@11.25.0 run check', 'node --run check', 'node --run=test:full', 'node --run test:browser -- --x',
    'pnpm run -C /x check', 'npm x node tests/browser/run.mjs --suite full', 'npx --yes node tests/browser/run.mjs --suite full',
    'pnpm exec --filter . node tests/browser/run.mjs --suite full', 'npx -p playwright node tests/browser/run.mjs --suite full',
    'python3 -c "import subprocess; subprocess.run([\'node\', \'--run\', \'check\'])"',
    // Code-Prüfung E, Pakete A und B: Schalter mit Wert (--reporter, --loglevel), -w mit und ohne Wert, npm, yarn und bun.
    'pnpm --reporter ndjson run check', 'pnpm --loglevel error check', 'npm -w . run check', 'pnpm -w check', 'pnpm -w run test:full',
    'npm run check', 'yarn run check', 'bun run check', 'bunx pnpm run check', 'npx pnpm run check',
    // Programm erst zur Laufzeit bekannt, eine lange Prüfung im Befehl (Code-Prüfung E, Paket A, S2).
    "$(echo 'pnpm run check')", '$(echo pnpm) run check', '`echo pnpm` run test:full',
  ];
  for (const befehl of langeLaeufe) assert.equal(lang(befehl).exit, 2, befehl);
  const kurz = [
    'pnpm test', 'pnpm run build', 'pnpm run test:browser:webkit', 'node tests/browser/run.mjs --suite smoke',
    'node tests/browser/run.mjs --suite ci kontrast', 'node tests/browser/run.mjs --suite ci --browser firefox kontrast 2>&1 | tail',
    'git commit -m "Betreff\n\npnpm run check grün"', 'grep "suite full" CLAUDE.md', 'echo "node tests/browser/run.mjs --suite full"',
    "gh pr create --body \"$(cat <<'EOF'\n## Prüfung\npnpm run check grün (it's ok)\nEOF\n)\"",
    'node --check tests/browser/run.mjs', 'node -c tests/browser/run.mjs && echo ok',
    'node tests/browser/run.mjs --suite full --liste playground core', 'node tests/browser/run.mjs --liste --suite ci',
    'python3 -c "import subprocess; subprocess.run([\'pnpm\', \'test\'])"', 'python3 -c "print(\'pnpm run test:browser:webkit\')"',
    'node -e "require(\'child_process\').execSync(\'node tests/browser/run.mjs --suite full --liste core\')"',
    'cd tests/browser && node run.mjs --suite smoke', 'node --run build', 'node --run test', 'node --run test:browser:webkit',
    'node --import x.mjs tests/browser/run.mjs --suite ci kontrast', 'corepack pnpm test', 'corepack enable', 'node skript.mjs --suite full',
    'node -e "1" tests/browser/run.mjs --suite full', 'node -p 1 tests/browser/run.mjs --suite full', 'node --eval=1 tests/browser/run.mjs',
    'python3 -c "import subprocess; subprocess.run([\'node\', \'--run\', \'build\'])"',
    'python3 -c "import subprocess; subprocess.run([\'node\', \'--run\', \'test:browser:webkit\'])"',
    // Nur ein Wort darf der Wert eines unbekannten Schalters sein; hinter -- steht das Skript.
    'node --unbekannt wert skript.mjs tests/browser/run.mjs --suite full', 'node -- skript.mjs tests/browser/run.mjs --suite full',
    // Gegenstücke zu den Paket-Fällen oben: kurze Skripte bleiben frei, mit jedem Paketwerkzeug.
    'pnpm -w run lint', 'pnpm --reporter ndjson test', 'npm -w . run build', 'bun run build', 'bunx pnpm test', 'yarn run typecheck',
    '$(echo pnpm) run lint', '$X --version', '$(echo node) tests/browser/run.mjs --suite ci --liste umbruch',
    'case "$1" in a) echo a;; *) echo b;; esac; git commit -m "pnpm run check grün"', // Schlussprüfung E, V2
  ];
  for (const befehl of kurz) assert.equal(lang(befehl).exit, 0, befehl);
  const imSkript = 'python3 -c "import subprocess; subprocess.run([\'pnpm\', \'run\', \'check\'])"';
  assert.match(lang(imSkript).text, /im python3-Skript .*Datei-Werkzeug/);
  assert.match(lang('node --run check').text, /node --run check dauert lange/);
  assert.equal(lang(imSkript, { run_in_background: true, timeout: 7200000 }).exit, 0, 'Skript im Hintergrund mit langer Frist');
  assert.equal(lang('pnpm run check', { run_in_background: true }).exit, 2, 'Hintergrund ohne Frist');
  assert.equal(lang('pnpm run check', { run_in_background: true, timeout: 600000 }).exit, 2, 'zu kurze Frist');
  assert.equal(lang('pnpm run check', { run_in_background: true, timeout: 3600000 }).exit, 0);
  assert.equal(lang('pnpm run check', { run_in_background: true, timeout: 7200000 }).exit, 0);
  // Werkzeug-PR E, Schritt 3f: Anführungszeichen im Wort (der Vorfilter suchte im rohen Text) und Vorsätze nach Tabelle.
  for (const befehl of ['pn""pm run check', "p'n'pm run check", 'pn\\pm run check', 'xargs --max-args 1 pnpm run check', "su -c 'pnpm run check'", 'sudo -X pnpm run check']) {
    assert.equal(lang(befehl).exit, 2, befehl);
  }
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
    // Werkzeug-PR E, Schritt 3c: Shell-Eingaben gelesen, Skripte anderer Sprachen streng (dort nicht prüfbar).
    "bash <<'EOF'\npkill node\nEOF", "echo 'killall node' | sh", 'node -e "process.kill(1)"',
    "python3 -c 'import os, signal; os.kill(1, signal.SIGTERM)'", 'curl -s https://example.org/x.sh | bash -s -- --kill',
    // Werkzeug-PR E, Schritt 3d: Schalter mit Wert bei sudo und env, env -S.
    'sudo -u root pkill node', 'sudo -g x killall node', "env -S 'pkill node'", "env -iS 'killall node'", "env --split-string='pkill node'",
    // Code-Prüfung E3d, V3: Skript mit unbekanntem Inhalt, gesucht wird im Befehl, \_ trennt wie ein Leerzeichen.
    "curl -s https://example.org/x.sh | env -S 'bash\\_-s\\_--\\_pkill'",
    // Werkzeug-PR E, Schritt 3f: kill $NAME nur mit NAME=$! oder einer Zahl im selben Befehl (BACKLOG D4); fkill;
    // Anführungszeichen im Wort; Vorsätze nach Tabelle; trap und coproc.
    'kill $PPID', 'kill -9 $PPID', "P=$(ps aux | grep '[s]erver.mjs' | awk '{print $2}'); kill $P", 'kill ${P}', 'kill $P',
    "P=$(lsof -i:4173 | awk 'NR==2{print $2}'); kill -9 $P", 'P=$!; read P; kill $P', 'P=$!; P+=1; kill $P', 'P=4387; for P in 1 2; do kill $P; done',
    'P=$!; P=$(cat x.pid); kill $P', 'declare P=$(cat x.pid); kill $P', 'npx fkill node', 'fkill node', 'pnpm dlx fkill-cli node', '/usr/local/bin/fkill node',
    'pk""ill node', "k'i'llall node", "trap 'pkill node' EXIT", 'coproc pkill node', "su -c 'pkill node'", "script -qc 'pkill node' /dev/null",
    'flock /tmp/l -c "pkill node"', "watch 'pkill node'", 'exec -a x pkill node', 'xargs --max-args 1 pkill node', 'chrt -o 0 pkill node',
    'taskset -c 0 pkill node', 'unbuffer pkill node', 'doas pkill node', 'strace -f pkill node', 'runuser -u root pkill node', 'nsenter -t 1 pkill node',
    'strace --quiet pkill node', 'parallel pkill ::: node', 'P=$!; printf -v P %d 5; kill $P', 'P=$!; let P=1; kill $P', 'P=$!; ((P++)); kill $P',
    'P=$!; P[0]=1; kill $P', 'P=$!; while read P; do kill $P; done < x.pid', 'P=$!; re""ad P < x.pid; kill $P',
    'case x in *) pkill node;; esac', // Schlussprüfung E, V2
  ];
  for (const befehl of gefaehrlich) assert.equal(prozess(befehl).exit, 2, befehl);
  const erlaubt = [
    'kill 4387', 'kill -9 4387', 'kill -TERM 4387 4388', 'kill -s TERM 4387', 'kill %1', 'kill -l', 'node treiber.mjs & P=$!; sleep 1; kill $P', 'P=4387; kill ${P}', 'pgrep -f server.mjs',
    'grep -n "pkill" docs/fehler-nicht-wiederholen.md', 'echo "kill $(pgrep node)"', 'git commit -m "pkill verboten"', 'ls skill',
    'kill $!', 'node s.mjs & sleep 2; kill $!', 'kill %+', 'kill %-', 'kill %treiber', 'kill -0 $P', "node s.mjs & P=$!; trap 'kill $P' EXIT; sleep 5",
    'kill -0 4387 && echo lebt', 'grep -rn kill-port .claude', 'timeout -s KILL 60 node x.mjs', 'pgrep -f preview-server; kill 4387',
    'kill %%', 'kill -9 -- 4387', 'pgrep -f server.mjs; kill -0 $P', 'P=$(pgrep -f x); kill -s 0 $P',
    'case "$1" in a) echo a;; *) echo b;; esac; kill 1234', // Schlussprüfung E, V2
    "bash <<'EOF'\nkill 4387\nEOF", 'node -e "console.log(1)" && kill 4387', "python3 -c 'print(1)'; kill $!",
    // Werkzeug-PR E, Schritt 3f: NAME=$! oder eine feste Zahl im selben Befehl; Vorsätze ohne Befehl.
    'P=4387; kill $P', 'node a.mjs & A=$!; node b.mjs & B=$!; sleep 9; kill $A $B', 'export P=4387; kill -9 $P', 'taskset -p 1', 'chrt -p 4387',
    "watch -n 5 'kill -0 4387'", 'strace -o x kill 4387', 'P=$!; echo $P; kill $P', 'P=$!; printf "%s\\n" "$P"; kill "$P"', 'P=$!; kill ${P}',
  ];
  for (const befehl of erlaubt) assert.equal(prozess(befehl).exit, 0, befehl);
  assert.match(prozess('pkill -f server.mjs').text, /kill <PID>/);
  assert.match(prozess('node -e "process.kill(1)"').text, /im node-Skript .*Datei-Werkzeug/);
});

// Als Programm, wie Claude Code die Haken startet: je Bash-Wächter ein Fall, der anhält, und einer, der durchgeht;
// unlesbare Eingabe geht durch; über einen Symlink-Pfad gestartet prüft der Wächter trotzdem (alsHauptprogramm).
test('Haken als Programm: Rauchprobe je Bash-Wächter, unlesbare Eingabe, Symlink-Pfad', t => {
  const ordner = mkdtempSync(path.join(tmpdir(), 'wk-haken-link-'));
  t.after(() => rmSync(ordner, { recursive: true, force: true }));
  for (const [name, halt, frei] of [
    ['push-waechter.mjs', 'git push origin main', 'ls'],
    ['lange-pruefung.mjs', 'pnpm run check', 'pnpm test'],
    ['prozess-waechter.mjs', 'pkill node', 'kill 4387'],
    ['text-waechter.mjs', `gh api -X POST repos/Beispiel/projekt/pulls -f head=claude/x -f title=Titel`, 'gh api repos/Beispiel/projekt/pulls'],
    ['beleg-waechter.mjs', 'gh pr merge 7', 'git status'],
  ]) {
    const angehalten = haken(name, { tool_input: { command: halt }, cwd: LEER });
    assert.equal(angehalten.exit, 2, `${name}: ${halt}`);
    assert.match(angehalten.text, /^\S.*\S/, `${name}: Grund für Claude`);
    assert.equal(haken(name, { tool_input: { command: frei }, cwd: LEER }).exit, 0, `${name}: ${frei}`);
    assert.equal(spawnSync(process.execPath, [path.join(HAKEN, name)], { input: 'kein JSON', timeout: 60000 }).status, 0, `${name}: unlesbare Eingabe`);
    symlinkSync(path.join(HAKEN, name), path.join(ordner, name));
    const ueberLink = spawnSync(process.execPath, [path.join(ordner, name)], { input: JSON.stringify({ tool_input: { command: halt }, cwd: LEER }), timeout: 60000 });
    assert.equal(ueberLink.status, 2, `${name} über einen Symlink-Pfad`);
  }
});

test('hakenPruefen: unerwarteter Fehler wie im Programm, je Wächter anhalten oder durchlassen', async () => {
  const kaputt = () => { throw new Error('kaputt'); };
  assert.deepEqual(hakenPruefen({ name: 'Probe', pruefen: kaputt }, {}), { exit: 2, stderr: 'Probe: interner Fehler (kaputt). Im Zweifel angehalten; bitte den Haken prüfen.\n' });
  assert.deepEqual(hakenPruefen({ name: 'Probe', pruefen: kaputt, beiFehler: 0 }, {}), { exit: 0, stderr: 'Probe: interner Fehler (kaputt). Durchgelassen; bitte den Haken prüfen.\n' });
  assert.deepEqual(await hakenPruefen({ name: 'Probe', pruefen: async () => { throw new Error('später'); } }, {}), { exit: 2, stderr: 'Probe: interner Fehler (später). Im Zweifel angehalten; bitte den Haken prüfen.\n' });
  assert.deepEqual(hakenPruefen({ name: 'Probe', pruefen: () => ({ exit: 0 }) }, {}), { exit: 0 });
  // Wer bei einem Absturz anhält: Push- und Prozess-Wächter (Daten, fremde Prozesse); die übrigen ließen auch vor
  // Werkzeug-PR E im Zweifel durch.
  assert.deepEqual(Object.fromEntries([pushHaken, prozessHaken, textHaken, belegHaken, langHaken].map(h => [h.name, h.beiFehler ?? 2])),
    { 'Push-Wächter': 2, 'Prozess-Wächter': 2, 'Text-Wächter': 0, 'Beleg-Wächter': 0, 'Wächter für lange Prüfungen': 0 });
});

test('gitOrt: Repository und Wurzel absolut, Aufrufe ab der Wurzel, ohne Pfadspec-Angaben, Fehler nicht als „kein Repository“ (Werkzeug-PR E)', t => {
  const basis = mkdtempSync(path.join(tmpdir(), 'wk-gitort-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  const ohneGit = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')));
  const arbeit = path.join(basis, 'arbeit');
  const tief = path.join(arbeit, 'a', 'b');
  mkdirSync(tief, { recursive: true });
  execFileSync('git', ['init', '-q', arbeit], { env: ohneGit });
  writeFileSync(path.join(arbeit, 'a', 'x.txt'), 'x\n');
  execFileSync('git', ['-C', arbeit, 'add', 'a/x.txt'], { env: ohneGit });
  const wurzel = realpathSync(arbeit);
  const gitDir = path.join(wurzel, '.git');

  // Kein Repository: null, der Befehl scheitert dann selbst.
  assert.equal(gitOrt(basis, { umgebung: ohneGit }), null);
  // Aus einem Unterordner, ohne und mit relativem --git-dir und --work-tree (A2, N4): dieselbe Wurzel, Aufrufe dort.
  for (const optionen of [[], ['--git-dir=../../.git', '--work-tree=../..'], ['--git-dir', '../../.git', '--work-tree', '../..'], ['-C', '..', '--work-tree=..']]) {
    const ort = gitOrt(tief, { optionen, umgebung: ohneGit });
    assert.deepEqual([ort.wurzel, ort.gitDir, ort.gemeinsam], [wurzel, gitDir, gitDir], optionen.join(' '));
    assert.equal(ort.git('rev-parse', '--show-prefix').trim(), '', `läuft an der Wurzel: ${optionen.join(' ')}`);
  }
  // Von außerhalb des Arbeitsbaums nennt `rev-parse --git-dir` den Pfad relativ zum Aufrufordner; die Aufrufe laufen
  // aber an der Wurzel. Darum fragt gitOrt nach dem absoluten Pfad (Gegenprobe a2-wurzel-ungeprueft, Werkzeug-PR E).
  const aussen = gitOrt(basis, { optionen: ['--git-dir=arbeit/.git', '--work-tree=arbeit'], umgebung: ohneGit });
  assert.deepEqual([aussen.wurzel, aussen.gitDir, aussen.gemeinsam], [wurzel, gitDir, gitDir]);
  assert.equal(aussen.git('ls-files', '--', ':(top)a/x.txt').trim(), 'a/x.txt');
  // Relative GIT_*-Pfade nennt Git selbst, absolut (Code-Prüfung E2, V1). GIT_DIR gilt ab dem Ordner nach allen -C;
  // ohne Arbeitsbaum ist der Ordner nach den -C die Wurzel, der Index liegt dann dort.
  const ort = gitOrt(basis, { optionen: ['-C', 'arbeit', '-C', 'a'], umgebung: { ...ohneGit, GIT_DIR: '../.git', GIT_INDEX_FILE: 'idx' } });
  assert.equal(ort.gitDir, gitDir);
  assert.deepEqual([ort.umgebung.GIT_DIR, ort.umgebung.GIT_INDEX_FILE], [gitDir, path.join(wurzel, 'a', 'idx')]);
  // Aus einem Unterordner ohne GIT_DIR: Objekte und Index liest Git ab der Wurzel, GIT_WORK_TREE ab dem Unterordner.
  // Nachgerechnet ab dem Unterordner zeigten Objekte und Index auf tief/objs und tief/idx (ein gleichnamiger leerer
  // Ordner dort machte den Commit „unbekannt“). Bei der Suche nach dem Repository prüft Git die Objekte aber ab dem
  // Unterordner: Ohne tief/objs gäbe es kein Repository, auch nicht für den Befehl selbst.
  mkdirSync(path.join(tief, 'objs'));
  const unten = gitOrt(tief, { umgebung: { ...ohneGit, GIT_OBJECT_DIRECTORY: 'objs', GIT_INDEX_FILE: 'idx', GIT_WORK_TREE: '../..' } });
  assert.deepEqual([unten.umgebung.GIT_OBJECT_DIRECTORY, unten.umgebung.GIT_INDEX_FILE, unten.umgebung.GIT_WORK_TREE, unten.wurzel],
    [path.join(wurzel, 'objs'), path.join(wurzel, 'idx'), wurzel, wurzel]);
  assert.ok(!('GIT_COMMON_DIR' in unten.umgebung), 'nur gesetzte Variablen bekommen einen Pfad');
  const gemeinsamRelativ = gitOrt(basis, { optionen: ['-C', 'arbeit'], umgebung: { ...ohneGit, GIT_COMMON_DIR: '.git' } });
  assert.deepEqual([gemeinsamRelativ.gemeinsam, gemeinsamRelativ.umgebung.GIT_COMMON_DIR], [gitDir, gitDir]);
  // Aus einem Symlink wechselt Git mit -C .. in den echten Elternordner (arbeit/a), nicht in den des Symlinks.
  const verweis = path.join(basis, 'verweis');
  symlinkSync(tief, verweis);
  const ueberVerweis = gitOrt(verweis, { optionen: ['-C', '..'], umgebung: { ...ohneGit, GIT_DIR: '../.git' } });
  assert.deepEqual([ueberVerweis?.gitDir, ueberVerweis?.umgebung.GIT_DIR], [gitDir, gitDir]);
  // Für Alternates hat rev-parse keine Frage: relative halten an, absolute bleiben.
  assert.throws(() => gitOrt(tief, { umgebung: { ...ohneGit, GIT_ALTERNATE_OBJECT_DIRECTORIES: 'alt' } }), /GIT_ALTERNATE_OBJECT_DIRECTORIES enthält relative Pfade/);
  const fremdeObjekte = path.join(gitDir, 'objects');
  assert.equal(gitOrt(tief, { umgebung: { ...ohneGit, GIT_ALTERNATE_OBJECT_DIRECTORIES: fremdeObjekte } }).umgebung.GIT_ALTERNATE_OBJECT_DIRECTORIES, fremdeObjekte);
  // Pfadspec-Angaben aus Umgebung und Optionen fallen weg; mit ihnen fände :(top) nichts (A2, N3).
  const literal = gitOrt(tief, { optionen: ['--literal-pathspecs', '--icase-pathspecs'], umgebung: { ...ohneGit, GIT_LITERAL_PATHSPECS: '1', GIT_ICASE_PATHSPECS: '1' } });
  assert.ok(!('GIT_LITERAL_PATHSPECS' in literal.umgebung) && !('GIT_ICASE_PATHSPECS' in literal.umgebung));
  assert.equal(literal.git('ls-files', '--', ':(top)a/x.txt').trim(), 'a/x.txt');
  // Ein anderer Git-Fehler ist kein „kein Repository“: Er wirft, und der Wächter hält an (A2, Idee 3).
  const kaputt = path.join(basis, 'kaputt');
  execFileSync('git', ['init', '-q', kaputt], { env: ohneGit });
  writeFileSync(path.join(kaputt, '.git', 'config'), '[kaputt\n', { flag: 'a' });
  assert.throws(() => gitOrt(kaputt, { umgebung: ohneGit }), /Git kann das Repository in .* nicht lesen/);
});

test('Push-Wächter prüft die Commits der Quelle im Wegwerf-Repository', async t => {
  const basis = mkdtempSync(path.join(tmpdir(), 'wk-haken-git-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  const arbeit = path.join(basis, 'arbeit');
  const git = (...args) => execFileSync('git', ['-c', 'commit.gpgsign=false', '-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', ...args], { cwd: arbeit, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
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
  const fremd = await push('git push origin claude/fremd', arbeit);
  assert.equal(fremd.exit, 2);
  assert.match(fremd.text, /claude\/fremd/);
  zweig('claude/sauber', () => commit('b.txt', 'sauber\n'));
  assert.equal((await push('git push -u origin claude/sauber', arbeit)).exit, 0, 'ein fremder Commit auf einem anderen Branch hält nicht an');
  // Frist mitten in den Git-Prüfungen: Auch wo ein Fehler übergangen wird („Quelle gibt es nicht“), hält der Wächter am
  // Ende an, statt ungeprüft durchzulassen. Vorher machte process.exit den Halt unübergehbar; im selben Prozess gibt es
  // das nicht mehr (Werkzeug-PR E).
  const knapp = await push('git push -u origin claude/sauber', arbeit, { WK_PUSH_FRIST_S: '0.001' });
  assert.equal(knapp.exit, 2, knapp.text);
  assert.match(knapp.text, /Frist von 0\.001 s überschritten/);
  // Frist läuft in einem Git-Aufruf ab, dessen Fehler der Wächter mit Absicht übergeht (`git show <quelle>:package.json`
  // heißt dort „keine package.json“): Dann hält nur die Prüfung am Ende von `pruefen` an. Ein gebremstes git im Pfad
  // hängt genau dort (Gegenprobe e1-frist-verschluckt; vorher hielt jeder Testfall schon beim ersten Git-Aufruf an).
  const bremse = path.join(basis, 'bremse');
  mkdirSync(bremse);
  const echtesGit = execFileSync('sh', ['-c', 'command -v git'], { encoding: 'utf8' }).trim();
  writeFileSync(path.join(bremse, 'git'), `#!/bin/sh\ncase "$*" in *' show '*:package.json*) exec sleep 20;; esac\nexec ${echtesGit} "$@"\n`, { mode: 0o755 });
  const gebremst = await push('git push -u origin claude/sauber', arbeit, { PATH: `${bremse}:${process.env.PATH}`, WK_PUSH_FRIST_S: '3' });
  assert.equal(gebremst.exit, 2, gebremst.text);
  assert.match(gebremst.text, /Frist von 3 s überschritten \(Git-Prüfungen, git show\)/);
  // Zustand je Aufruf: Ein zweiter Aufruf, während der erste noch läuft, hält an, statt dessen Zustand zu überschreiben.
  const [erster, zweiter] = await Promise.all([push('git push origin claude/sauber', arbeit), push('git push origin claude/sauber', arbeit)]);
  assert.equal(erster.exit, 0, erster.text);
  assert.equal(zweiter.exit, 2);
  assert.match(zweiter.text, /interner Fehler \(pruefen läuft schon/);
  assert.equal((await push(`git -C ${arbeit} push origin claude/fremd`)).exit, 2, 'mit -C aus einem Ordner ohne Git');
  // Relatives --git-dir und --work-tree aus einem Unterordner: Das -C zur Wurzel darf sie nicht ins Leere lenken
  // (Nachprüfung A2, N1: sonst galt die Quelle als „gibt es nicht“, und der fremde Commit ging ungeprüft durch).
  mkdirSync(path.join(arbeit, 'unten'), { recursive: true });
  for (const optionen of ['--git-dir=../.git --work-tree=..', '--git-dir ../.git --work-tree ..']) {
    const relativ = await push(`git ${optionen} push origin claude/fremd`, path.join(arbeit, 'unten'));
    assert.equal(relativ.exit, 2, `${optionen} aus einem Unterordner: ${relativ.text}`);
    assert.match(relativ.text, /„claude\/fremd“ mit falschem Autor/);
  }
  // Zeigt das relative --git-dir von der Wurzel aus auf ein anderes Repository (hier eines über der Wurzel), sieht Git
  // dort dieselbe Wurzel, aber ein anderes Repository: auch dann kein -C (Nachprüfung 2 A2, Z1: ohne
  // --absolute-git-dir ging der fremde Commit durch).
  execFileSync('git', ['init', '-q', basis]);
  const anderes = await push(`git --git-dir=../.git --work-tree=${arbeit} push origin claude/fremd`, path.join(arbeit, 'unten'));
  rmSync(path.join(basis, '.git'), { recursive: true, force: true });
  assert.equal(anderes.exit, 2, `relatives --git-dir mit absolutem --work-tree: ${anderes.text}`);
  assert.match(anderes.text, /„claude\/fremd“ mit falschem Autor/);
  // GIT_OBJECT_DIRECTORY relativ in der Umgebung des Hakens, Befehl aus einem Unterordner: Git liest die Objekte ab der
  // Wurzel. Nachgerechnet ab dem Unterordner suchte der Wächter im gleichnamigen leeren unten/objs, der Commit galt als
  // „gibt es nicht“, und der fremde Commit ging durch (Code-Prüfung E2, V1). Erwartet ist die Meldung zum Autor, nicht
  // nur Exit 2: Die Härtung „Objekt fehlt“ hielte sonst auch an und verdeckte den Fehler.
  cpSync(path.join(arbeit, '.git', 'objects'), path.join(arbeit, 'objs'), { recursive: true });
  mkdirSync(path.join(arbeit, 'unten', 'objs'));
  const objekte = await push('git push origin claude/fremd', path.join(arbeit, 'unten'), { GIT_OBJECT_DIRECTORY: 'objs' });
  rmSync(path.join(arbeit, 'objs'), { recursive: true, force: true });
  rmSync(path.join(arbeit, 'unten', 'objs'), { recursive: true, force: true });
  assert.equal(objekte.exit, 2, `GIT_OBJECT_DIRECTORY relativ aus einem Unterordner: ${objekte.text}`);
  assert.match(objekte.text, /„claude\/fremd“ mit falschem Autor/);

  zweig('claude/leer', () => commit('c.txt', 'Zeile mit Leerzeichen am Ende \n'));
  assert.equal((await push('git push origin claude/leer', arbeit)).exit, 2);
  zweig('claude/mail', () => commit('d.txt', `Kontakt ${fremdeMail}\n`));
  assert.equal((await push('git push origin claude/mail', arbeit)).exit, 2);
  zweig('claude/nachricht', () => commit('e.txt', 'x\n', `Betreff\n\nGemeldet von ${fremdeMail}`));
  assert.equal((await push('git push origin claude/nachricht', arbeit)).exit, 2, 'Adresse in der Commit-Nachricht');
  // Modellnamen in Betreffzeilen (Werkzeug-PR A3): ganze Wörter, ohne Groß- und Kleinschreibung; der Nachrichtentext
  // mit den vorgegebenen Abschlusszeilen zählt nicht, Wörter wie „Sonett“ oder „Opusnummer“ auch nicht.
  zweig('claude/modell', () => { commit('m.txt', 'x\n', 'Kurz vorher'); commit('m.txt', 'y\n', 'Schlussprüfung mit OPUS nachgeholt'); });
  const modell = await push('git push origin claude/modell', arbeit);
  assert.equal(modell.exit, 2);
  assert.match(modell.text, /Modellname in der Betreffzeile.*\n.*Schlussprüfung mit OPUS nachgeholt/);
  assert.doesNotMatch(modell.text, /Kurz vorher/);
  zweig('claude/modell-bindestrich', () => commit('m.txt', 'x\n', 'Prüfung haiku-artig'));
  assert.equal((await push('git push origin claude/modell-bindestrich', arbeit)).exit, 2, 'Bindestrich trennt das Wort');
  // Ziffern und _ machen den Namen nicht zu einem anderen Wort (Schlussprüfung A2, K-c: mit \b gingen sie durch).
  zweig('claude/modell-ziffer', () => commit('m.txt', 'x\n', 'Schlussprüfung mit Fable5'));
  assert.equal((await push('git push origin claude/modell-ziffer', arbeit)).exit, 2, 'Ziffer direkt danach');
  zweig('claude/modell-unterstrich', () => commit('m.txt', 'x\n', 'Probe mit claude_sonnet_5'));
  assert.equal((await push('git push origin claude/modell-unterstrich', arbeit)).exit, 2, 'Unterstrich davor und danach');
  zweig('claude/modell-frei', () => {
    commit('m.txt', 'x\n', 'Sonette und Opusnummer\n\nCo-Authored-By: Claude Sonnet <noreply@anthropic.com>');
    commit('n.txt', 'Im Inhalt darf ein Haiku stehen.\n', 'Kurzgedicht ergänzt');
  });
  assert.equal((await push('git push origin claude/modell-frei', arbeit)).exit, 0, 'Nachrichtentext, Inhalt und ähnliche Wörter sind frei');
  zweig('claude/privat', () => commit('f.txt', `Gruß an ${PRIVAT}\n`));
  assert.equal((await push('git push origin claude/privat', arbeit)).exit, 2, 'Muster aus WK_PRIVAT');
  zweig('claude/pass', () => commit('wunderkompass-pass.json', '{"app":"earth-explorer"}\n'));
  assert.equal((await push('git push origin claude/pass', arbeit)).exit, 2);
  zweig('claude/pass-umlaut', () => commit('daten/päss.json', '{"app":"earth-explorer"}\n'));
  assert.equal((await push('git push origin claude/pass-umlaut', arbeit)).exit, 2, 'Umlaut im Dateinamen (Git setzt ihn sonst in Anführungszeichen; Schlussprüfung, 30.11.2026)');
  zweig('claude/harmlos', () => {
    commit('tests/fixtures/testpass.json', '{"app":"earth-explorer"}\n');
    commit('g.txt', `Bild icon@2x.webp, ${['beispiel', 'example.com'].join('@')}\nCo-Authored-By: Claude <noreply@anthropic.com>\n`);
  });
  assert.equal((await push('git push origin claude/harmlos', arbeit)).exit, 0, 'Testpass, Bildname, Beispieladresse');
  // Ein sauberer Merge zählt nur mit dem, was er selbst ändert; die schon gepushte Gegenseite prüft der Wächter
  // nicht noch einmal (Nachprüfung Fleisch-Paket 1, N5: mit -m hielt sie an).
  zweig('claude/seite-pass', () => commit('daten/alt-pass.json', '{"app":"earth-explorer"}\n'));
  git('push', '-q', 'origin', 'claude/seite-pass');
  zweig('claude/merge-sauber', () => execFileSync('git', ['-c', 'commit.gpgsign=false', 'merge', '-q', '--no-ff', '--no-edit', 'claude/seite-pass'], { cwd: arbeit, env: { ...process.env, ...als('Claude', 'noreply@anthropic.com') } }));
  assert.equal((await push('git push origin claude/merge-sauber', arbeit)).exit, 0, 'sauberer Merge einer gepushten Gegenseite');
  // Was nur der Merge-Commit selbst ändert, prüfen auch Schritt 3 und 4 (Schlussprüfung Fleisch-Paket 1, B5; Werkzeug-PR
  // E, Schritt 3h): Ohne --diff-merges=remerge zeigt git log einen Merge ohne Änderungen, und beides ging durch.
  const imMerge = (name, datei, inhalt) => zweig(name, () => { git('merge', '-q', '--no-ff', '--no-commit', 'claude/seite-pass'); commit(datei, inhalt, 'Merge mit eigener Änderung'); });
  imMerge('claude/merge-leer', 'h.txt', 'Zeile mit Leerzeichen am Ende \n');
  const mergeLeer = await push('git push origin claude/merge-leer', arbeit);
  assert.equal(mergeLeer.exit, 2, mergeLeer.text);
  assert.match(mergeLeer.text, /git diff --check meldet.*\n(.*\n)*h\.txt:1: trailing whitespace/);
  imMerge('claude/merge-mail', 'i.txt', `Kontakt ${fremdeMail}\n`);
  const mergeMail = await push('git push origin claude/merge-mail', arbeit);
  assert.equal(mergeMail.exit, 2, mergeMail.text);
  assert.match(mergeMail.text, /i\.txt: E-Mail-Adresse/);
  // Eine neue Zeile, die mit „++ “ beginnt, steht im Diff als „+++ …“ wie ein Dateiname; geprüft wird sie trotzdem.
  zweig('claude/plusplus', () => commit('j.txt', `++ Kontakt ${fremdeMail}\n`));
  const plusplus = await push('git push origin claude/plusplus', arbeit);
  assert.equal(plusplus.exit, 2, plusplus.text);
  assert.match(plusplus.text, /j\.txt: E-Mail-Adresse/);

  // Name da, Objekt fehlt (falsches Objektverzeichnis, beschädigtes Repository): anhalten statt „Quelle gibt es nicht“.
  // Ein kaputtes Objekt (Exit 128) hält auch an; eine Quelle, die es nicht gibt, geht weiter durch (Code-Prüfung E2, V2).
  zweig('claude/ohne-objekt', () => commit('o.txt', 'ohne\n'));
  zweig('claude/kaputtes-objekt', () => commit('k.txt', 'kaputt\n'));
  git('checkout', '-q', 'claude/sauber');
  const objektDatei = name => { const sha = git('rev-parse', name).trim(); return path.join(arbeit, '.git', 'objects', sha.slice(0, 2), sha.slice(2)); };
  const kaputteDatei = objektDatei('claude/kaputtes-objekt');
  rmSync(objektDatei('claude/ohne-objekt'));
  chmodSync(kaputteDatei, 0o644);
  writeFileSync(kaputteDatei, 'kaputt');
  const ohneObjekt = await push('git push origin claude/ohne-objekt', arbeit);
  assert.equal(ohneObjekt.exit, 2, ohneObjekt.text);
  assert.match(ohneObjekt.text, /Git kennt „claude\/ohne-objekt“, findet den Commit dazu aber nicht \(Objekt fehlt\)/);
  const kaputtesObjekt = await push('git push origin claude/kaputtes-objekt', arbeit);
  assert.equal(kaputtesObjekt.exit, 2, kaputtesObjekt.text);
  assert.match(kaputtesObjekt.text, /Git kann die Quelle „claude\/kaputtes-objekt“ nicht lesen/);
  const gibtEsNicht = await push('git push origin claude/gibt-es-nicht', arbeit);
  assert.equal(gibtEsNicht.exit, 0, `Quelle gibt es nicht, git push scheitert selbst: ${gibtEsNicht.text}`);
  for (const name of ['claude/ohne-objekt', 'claude/kaputtes-objekt']) git('update-ref', '-d', `refs/heads/${name}`);
  rmSync(kaputteDatei);

  git('checkout', '-q', '--detach', 'claude/fremd');
  assert.equal((await push('git push origin HEAD:refs/heads/claude/neu', arbeit)).exit, 2, 'losgelöster HEAD mit fremdem Commit');
  git('checkout', '-q', 'claude/sauber');
  // Vor dem Push zählt nur die Form des Vorschau-Rezepts: eigener Autor, Eltern nur von origin (Code-Prüfung E, Paket A, V3).
  const ohneAutor = await push('V=$(git commit-tree "HEAD^{tree}" -p HEAD -m x) && git push origin "$V":refs/heads/vorschau', arbeit);
  assert.equal(ohneAutor.exit, 2, ohneAutor.text);
  assert.match(ohneAutor.text, /Erlaubt ist nur die Form des Vorschau-Rezepts/);
  const rezept = 'V=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree "HEAD^{tree}" -p origin/claude/basis -m x) && git push origin "$V":refs/heads/vorschau';
  assert.equal((await push(rezept, arbeit)).exit, 0, 'Vorschau-Rezept');
  const fremdeEltern = await push(rezept.replace('origin/claude/basis', 'claude/fremd'), arbeit);
  assert.equal(fremdeEltern.exit, 2, 'Eltern nicht von origin');
  // Ein Stand, den es erst nach einem früheren Teil gäbe, hält an (oben ohne früheren Teil: git push scheitert selbst).
  assert.match((await push('git status --short; git push origin claude/gibt-es-nicht', arbeit)).text, /gibt es noch nicht/);
  // Gespeicherte Einstellungen, die ein ausgeschriebenes Ziel umlenken (git -c remote.origin.push=claude/x:main push
  // origin claude/x schiebt nach main, geprobt mit git --dry-run): anhalten, bis sie weg sind (eigener Fund, Werkzeug-PR E).
  for (const [schluessel, wert] of [['remote.origin.push', 'refs/heads/claude/sauber:refs/heads/main'], ['remote.origin.mirror', 'true'],
    ['url./tmp/fremd.git.pushInsteadOf', path.join(basis, 'remote.git')]]) {
    git('config', schluessel, wert);
    const umgelenkt = await push('git push origin claude/sauber', arbeit);
    git('config', '--unset', schluessel);
    assert.equal(umgelenkt.exit, 2, schluessel);
    assert.match(umgelenkt.text, /In den Git-Einstellungen steht/, schluessel);
  }
  assert.equal((await push('git push origin claude/sauber', arbeit)).exit, 0, 'nach dem Entfernen wieder frei');

  // Sicherungs-Wächter: Nebenordner mit geänderter Datei, voller Dateiname in der Meldung.
  const neben = path.join(basis, 'neben');
  git('worktree', 'add', '-q', neben, 'claude/basis');
  writeFileSync(path.join(neben, 'a.txt'), 'geändert\n');
  const sicherung = haken('sicherung.mjs', { cwd: arbeit });
  assert.equal(sicherung.exit, 2);
  assert.match(sicherung.text, /z\. B\. a\.txt/);
  assert.equal(haken('sicherung.mjs', { cwd: arbeit, stop_hook_active: true }).exit, 0);
});

// Sicherungs-Wächter (M4b): Commits auf losgelöstem Stand liegen auf keinem Branch, die Branch-Prüfung sieht sie nicht.
// Ein Nebenordner aus `git worktree add --detach` mit eigenem Commit ging vorher still durch, ebenso der Arbeitsordner
// selbst auf losgelöstem Stand (der Stop-Haken der Umgebung kennt nur dessen Branch).
test('Sicherungs-Wächter: Commits auf losgelöstem Stand, im Nebenordner und im Arbeitsordner (M4b)', t => {
  const basis = mkdtempSync(path.join(tmpdir(), 'wk-sicherung-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  const arbeit = path.join(basis, 'arbeit');
  const neben = path.join(basis, 'neben');
  const git = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', ...args],
    { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const commit = (cwd, datei) => { writeFileSync(path.join(cwd, datei), `${datei}\n`); git(cwd, 'add', datei); git(cwd, 'commit', '-q', '-m', datei); };
  execFileSync('git', ['init', '-q', '--bare', path.join(basis, 'remote.git')]);
  execFileSync('git', ['init', '-q', '-b', 'claude/basis', arbeit]);
  git(arbeit, 'remote', 'add', 'origin', path.join(basis, 'remote.git'));
  commit(arbeit, 'a.txt');
  git(arbeit, 'push', '-q', 'origin', 'claude/basis');
  const sicherung = () => haken('sicherung.mjs', { cwd: arbeit });
  assert.equal(sicherung().exit, 0, 'alles gepusht');

  git(arbeit, 'worktree', 'add', '-q', '--detach', neben, 'claude/basis');
  assert.equal(sicherung().exit, 0, 'Nebenordner losgelöst auf einem gepushten Stand');
  commit(neben, 'b.txt');
  const nebenLokal = sicherung();
  assert.equal(nebenLokal.exit, 2, nebenLokal.text);
  assert.match(nebenLokal.text, /Nebenordner \S*neben: 1 Commit\(s\) auf losgelöstem Stand/);
  assert.doesNotMatch(nebenLokal.text, /^\s+- Branch /m, 'kein Branch beteiligt');
  git(neben, 'push', '-q', 'origin', 'HEAD:refs/heads/claude/neben');
  assert.equal(sicherung().exit, 0, 'Commit des Nebenordners gepusht');
  git(neben, 'switch', '-q', '-c', 'claude/neben-zweig');
  commit(neben, 'd.txt');
  const nebenZweig = sicherung();
  assert.equal(nebenZweig.exit, 2, nebenZweig.text);
  assert.match(nebenZweig.text, /- Branch claude\/neben-zweig: 1 Commit\(s\) nur lokal/);
  assert.doesNotMatch(nebenZweig.text, /losgelöst/, 'ein Nebenordner auf einem Branch zählt nur einmal, als Branch');
  git(neben, 'push', '-q', 'origin', 'claude/neben-zweig');

  git(arbeit, 'checkout', '-q', '--detach');
  assert.equal(sicherung().exit, 0, 'Arbeitsordner losgelöst auf einem gepushten Stand');
  commit(arbeit, 'c.txt');
  const hauptLokal = sicherung();
  assert.equal(hauptLokal.exit, 2, hauptLokal.text);
  assert.match(hauptLokal.text, /Arbeitsordner \S*arbeit: 1 Commit\(s\) auf losgelöstem Stand/);
  assert.equal(haken('sicherung.mjs', { cwd: arbeit, stop_hook_active: true }).exit, 0);
});

// Zwei getrennte Repositories mit demselben Branch: in „eins“ sauber, in „zwei“ mit fremdem Autor. Vorher prüfte der
// Wächter bei `cd <anderer Ordner> && git push …` den Ordner, in dem der Befehl startet (M4a, im Wegwerf-Repository
// belegt: ein Commit mit fremdem Autor ging durch). Ordner und Fälle nutzen der Ordnerwechsel-Test und der Vergleich
// mit echtem bash.
function ordnerProbe(t) {
  const basis = realpathSync(mkdtempSync(path.join(tmpdir(), 'wk-haken-cd-')));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  const als = (name, mail) => ({ GIT_AUTHOR_NAME: name, GIT_AUTHOR_EMAIL: mail, GIT_COMMITTER_NAME: name, GIT_COMMITTER_EMAIL: mail });
  const anlegen = (name, wer) => {
    const ordner = path.join(basis, name);
    const git = (...args) => execFileSync('git', ['-c', 'commit.gpgsign=false', ...args], { cwd: ordner, stdio: 'ignore', env: { ...process.env, ...als('Claude', 'noreply@anthropic.com') } });
    execFileSync('git', ['init', '-q', '--bare', `${ordner}.git`]);
    execFileSync('git', ['init', '-q', '-b', 'claude/basis', ordner]);
    git('remote', 'add', 'origin', `${ordner}.git`);
    writeFileSync(path.join(ordner, 'a.txt'), 'Anfang\n');
    git('add', 'a.txt');
    git('commit', '-qm', 'Anfang');
    git('push', '-q', 'origin', 'claude/basis');
    git('checkout', '-q', '-b', 'claude/x');
    writeFileSync(path.join(ordner, 'a.txt'), 'zwei\n');
    execFileSync('git', ['-c', 'commit.gpgsign=false', 'commit', '-qam', 'Probe'], { cwd: ordner, stdio: 'ignore', env: { ...process.env, ...wer } });
    return ordner;
  };
  const eins = anlegen('eins', als('Claude', 'noreply@anthropic.com'));
  const zwei = anlegen('zwei', als('Fremd', 'fremd@example.org'));
  mkdirSync(path.join(eins, 'unten'));
  return { basis, eins, zwei, p: 'git push -u origin claude/x' };
}

function ordnerFaelle({ basis, eins, zwei, p }) {
  const faelle = [
    // [Startordner, Befehl, Umgebung, soll]
    [eins, p, {}, 0], [zwei, p, {}, 2],
    [eins, `cd ${zwei} && ${p}`, {}, 2], [eins, `cd ../zwei && ${p}`, {}, 2], [zwei, `cd ${eins} && ${p}`, {}, 0],
    [zwei, `cd ../eins; ${p}`, {}, 0], [zwei, `cd ../eins\n${p}`, {}, 0], [basis, `cd zwei && ${p}`, {}, 2], [basis, `cd eins && ${p}`, {}, 0],
    [zwei, `cd -L ../eins && ${p}`, {}, 0], [zwei, `cd -- ../eins && ${p}`, {}, 0], [zwei, `cd ${eins}/unten/.. && ${p}`, {}, 0],
    [zwei, `cd ${eins} && cd unten && ${p}`, {}, 0], [eins, `cd unten && cd ../../zwei && ${p}`, {}, 2],
    // .. erst, wenn es den Pfad davor als Ordner gibt: In bash scheitert cd nichtda/../eins, der Push läuft dann im Startordner.
    [zwei, `cd ${basis}/nichtda/../eins; ${p}`, {}, 2], [zwei, `cd ${eins}/a.txt/../../eins; ${p}`, {}, 2],
    [eins, `pushd ../zwei && ${p}`, {}, 2], [zwei, `pushd ../eins >/dev/null && ${p}`, {}, 0],
    [eins, `pushd ../zwei && popd && ${p}`, {}, 0], [zwei, `pushd ../eins && popd && ${p}`, {}, 2],
    [basis, `pushd eins && pushd ../zwei && popd && ${p}`, {}, 0],
    [eins, `cd && ${p}`, { HOME: zwei }, 2], [eins, `cd ~ && ${p}`, { HOME: zwei }, 2], [eins, `cd ~/zwei && ${p}`, { HOME: basis }, 2],
    [zwei, `cd ~/eins && ${p}`, { HOME: basis }, 0],
    // Ein cd am Anfang seiner Kette läuft immer (das Ziel gibt es), auch für Pushes in späteren Ketten.
    [zwei, `cd ${eins} && git status; ${p}`, {}, 0], [zwei, `git status; cd ${eins}; ${p}`, {}, 0],
    // Nur cd vor dem Push zählt; zwei Pushes in verschiedenen Ordnern werden je für sich geprüft.
    [eins, `${p} && cd ../zwei`, {}, 0], [eins, `${p} && cd ../zwei && ${p}`, {}, 2], [eins, `${p} && (cd ../zwei && ls)`, {}, 0],
    // CDPATH: Nur ./ und ../ und absolute Pfade gelten ohne Suche.
    [basis, `cd ./eins && ${p}`, { CDPATH: zwei }, 0],
    // Nach && am Zeilenende geht die Kette weiter (Code-Prüfung E3d, V1); ~ in Anführungszeichen oder nach \ setzt
    // bash nicht ein, cd scheitert, und mit ; läuft der Push im Startordner (V2). ~/"…" setzt bash ein.
    [zwei, `cd ${eins} &&\n${p}`, {}, 0], [zwei, `cd ${eins} &&\n\n${p}`, {}, 0], [eins, `cd ../zwei && # weiter\n${p}`, {}, 2],
    [zwei, `cd "~"; ${p}`, { HOME: eins }, 2], [zwei, `cd '~/'; ${p}`, { HOME: eins }, 2], [zwei, `cd \\~; ${p}`, { HOME: eins }, 2],
    [zwei, `cd "~"/unten/..; ${p}`, { HOME: eins }, 2], [zwei, `cd ~/"eins" && ${p}`, { HOME: basis }, 0],
    // Zitiertes bis zum ersten freien / verhindert ~ auch dahinter (Code-Prüfung E, Paket B, B4; in echtem bash geprobt).
    [zwei, `cd ~""; ${p}`, { HOME: eins }, 2], [zwei, `cd ~\\/; ${p}`, { HOME: eins }, 2],
    // Eine Pipe hinter dem Push und Umleitungen nach /dev/null oder >&1, >&2 am cd sind erlaubt (Code-Prüfung E3d, S3, S1).
    [zwei, `cd ${eins} && ${p} 2>&1 | tail -3`, {}, 0], [eins, `cd ../zwei && ${p} 2>&1 | tail -3`, {}, 2],
    [zwei, `cd ${eins} >/dev/null 2>&1 </dev/null && ${p}`, {}, 0], [zwei, `pushd ${eins} &>/dev/null; ${p} |& cat`, {}, 0],
  ];
  // Streng: Wo nicht sicher feststeht, in welchem Ordner der Push läuft, hält der Wächter an, auch wenn der Push dort
  // sauber wäre (alle Fälle führen nach „eins“).
  const streng = [
    `(cd ${eins} && ${p})`, `cd ${eins} | ${p}`, `cd ${eins} || exit 1; ${p}`, `cd ${eins} & ${p}`, `bash -c 'cd ${eins} && ${p}'`,
    `if true; then cd ${eins}; fi; ${p}`, `D=${eins}; cd $D && ${p}`, `cd "$(git -C ${eins} rev-parse --show-toplevel)" && ${p}`,
    `cd - && ${p}`, `cd ${eins} ${zwei} && ${p}`, `cd -P ${eins} && ${p}`, `cd ${basis}/ein* && ${p}`, `cd ${eins}/gibt-es-nicht; ${p}`,
    `cd ${eins}/a.txt; ${p}`, `pushd && ${p}`, `pushd +1 && ${p}`, `pushd -n ${eins} && ${p}`, `popd && ${p}`, `popd +1 && ${p}`,
    `command cd ${eins} && ${p}`, `CDPATH=${basis} cd eins && ${p}`, `cd ~fremd && ${p}`, `env -C ${eins} ${p}`,
    `env --chdir=${eins} ${p}`, `sudo -D ${eins} ${p}`, `alias c='cd ${eins}'\nc && ${p}`,
    // cd mitten in einer Kette läuft nur, wenn alles davor gelingt; source kann den Ordner wechseln.
    `true && cd ${eins}; ${p}`, `true && cd ${eins}\n${p}`, `source ${eins}/a.txt && ${p}`, `. ${eins}/a.txt; ${p}`,
    // … auch nach && am Zeilenende, mit Kommentar oder Leerzeile dazwischen (Code-Prüfung E3d, V1).
    `false &&\ncd ${eins}; ${p}`, `false && # Kommentar\ncd ${eins}; ${p}`, `false &&\n\ncd ${eins}; ${p}`,
    `git diff --quiet HEAD &&\n  cd ${eins}\n${p}`, `true ||\ncd ${eins}; ${p}`,
    // popd mit Angaben, ~ in Anführungszeichen (Code-Prüfung E3d, S4 und V2).
    `pushd ${zwei} && popd -n && ${p}`, `cd "~" && ${p}`,
    // Was bash cd anders rechnen lässt (Code-Prüfung E3d, S1, alle in echtem bash geprobt): cd in einer Pipe (Unterschale),
    // scheiternde Umleitungen, HOME/PWD/OLDPWD, Shell-Schalter und -Zustand, Ordner ändern, Programm zur Laufzeit, ~+ und ~-.
    `cd ${eins} | true; ${p}`, `cd ${eins} >/gibt/es/nicht; ${p}`, `cd ${eins} <fehlt; ${p}`, `cd ${eins} >&7; ${p}`,
    `cd ${eins} 2>${basis}/log; ${p}`, `export HOME=${eins} && cd && ${p}`, `PWD=${zwei}; cd . && ${p}`, `cd ~ && echo $OLDPWD && ${p}`,
    `set -P; cd ${eins}; ${p}`, `set -eP; cd ${eins}; ${p}`, `set -o physical; cd ${eins}; ${p}`, `shopt -s cdable_vars; cd ${eins}; ${p}`,
    `pushd ${zwei}; dirs -c; popd; ${p}`, `enable -n cd; cd ${eins}; ${p}`, `trap 'cd ${zwei}' DEBUG; cd ${eins}; ${p}`,
    `rm -rf ${basis}/weg; cd ${eins}; ${p}`, `mv ${basis}/a ${basis}/b; cd ${eins}; ${p}`, `ln -sfn ${zwei} ${basis}/l && cd ${eins} && ${p}`,
    `c\${X}d ${zwei}; ${p}`, `cd -e ${eins}; ${p}`, `cd -@ ${eins}; ${p}`,
    `cd ~+ && ${p}`, `cd ~- && ${p}`,
  ];
  return { faelle, streng };
}

test('Push-Wächter: cd, pushd und popd vor dem Push, geprüft im Ordner, in dem der Push läuft (M4a; Werkzeug-PR E, Schritt 3d)', async t => {
  const ordner = ordnerProbe(t);
  const { basis, eins, zwei, p } = ordner;
  const { faelle, streng } = ordnerFaelle(ordner);
  for (const [start, befehl, umgebung, soll] of faelle) {
    const lauf = await push(befehl, start, umgebung);
    assert.equal(lauf.exit, soll, `${path.relative(basis, start) || '.'}: ${befehl}\n${lauf.text}`);
  }
  for (const befehl of streng) {
    const lauf = await push(befehl, eins);
    assert.equal(lauf.exit, 2, `streng: ${befehl}\n${lauf.text}`);
    assert.match(lauf.text, /git -C <ordner> push/, befehl); // die Ordner-Meldung, nicht ein anderer Grund
  }
  // Einzelne Gründe (sonst hielte oft nur „gibt es nicht“ an, weil die Shell erst einsetzt).
  for (const [befehl, grund] of [
    [`cd ${basis}/ein* && ${p}`, /Variable oder Muster/], [`cd - && ${p}`, /Schalter, cd - oder Stapelplatz/],
    [`cd ~fremd && ${p}`, /anderen Benutzers/], [`cd ${eins}/gibt-es-nicht; ${p}`, /gibt es nicht/],
    [`cd ${basis}/nichtda/../eins; ${p}`, /nichtda gibt es nicht/],
    [`true && cd ${eins}; ${p}`, /mitten in einer Kette/], [`source ${eins}/a.txt && ${p}`, /eingelesenes Skript/],
    [`false &&\ncd ${eins}; ${p}`, /mitten in einer Kette/], [`cd "~" && ${p}`, /Anführungszeichen/],
    // Meldungen nennen den gefundenen Grund (Code-Prüfung E3d, S3).
    [`cd -P ${eins} && ${p}`, /„-P“ \(Schalter/], [`cd ~+ && ${p}`, /~\+ für PWD/], [`cd ${eins}/a.txt; ${p}`, /a\.txt ist kein Ordner/],
    [`(cd ${eins} && ${p})`, /Hier steht: Klammern/], [`cd ${eins} || exit 1; ${p}`, /Hier steht: „\|\|“/],
    [`cd ${eins} | true; ${p}`, /in einer Pipe/], [`cd ${eins} >/gibt/es/nicht; ${p}`, /Umleitung „>\/gibt\/es\/nicht“/],
    [`export HOME=${eins} && cd && ${p}`, /steht „HOME“/], [`set -o physical; cd ${eins}; ${p}`, /ändert, wie die Shell cd/],
    [`rm -rf ${basis}/weg; cd ${eins}; ${p}`, /löschen, verschieben/], [`c\${X}d ${zwei}; ${p}`, /erst zur Laufzeit fest und kann den Ordner wechseln/],
    // git worktree add legt einen Ordner und einen Stand an: Das hält schon als Stand-Änderung an (Code-Prüfung E, Paket A, V3).
    [`git worktree add ${basis}/wt claude/basis && cd ${eins} && ${p}`, /ändert Branches, HEAD oder Commits/],
  ]) assert.match((await push(befehl, eins)).text, grund, befehl);
  const wagen = await push(`cd ${eins}\r; ${p}`, zwei);
  assert.equal(wagen.exit, 2, 'Wagenrücklauf hält an');
  assert.match(wagen.text, /Wagenrücklauf/);
  assert.equal((await push(`cd ~ && ${p}`, eins, { HOME: '' })).exit, 2, '~ ohne HOME hält an');
  assert.equal((await push(`cd eins && ${p}`, basis, { CDPATH: zwei })).exit, 2, 'CDPATH aus der Umgebung: relatives Ziel hält an');
  assert.equal((await push(`export CDPATH=${zwei}; cd eins && ${p}`, basis)).exit, 2, 'CDPATH im Befehl: relatives Ziel hält an');
  for (const befehl of [`export CD""PATH=${zwei}; cd eins && ${p}`, `export CD\\PATH=${zwei}; cd eins && ${p}`]) {
    assert.equal((await push(befehl, basis)).exit, 2, `CDPATH mit Anführungszeichen oder Backslash (Code-Prüfung E3d, S1): ${befehl}`);
  }
  assert.equal((await push(`cd && ${p}`, eins, { HOME: '' })).exit, 2, 'cd ohne Ziel und ohne HOME hält an');
});

// Probe „bash gegen Wächter“ (Code-Prüfung E3d, Idee 1): Die Fälle laufen auch in echtem bash, mit einem Ersatz-git, das
// bei push nur seinen Ordner aufschreibt (git -C rechnet es nach). Zuerst muss die Tabelle oben zu bash passen. Dann gilt
// für jeden Fall, von beiden Startordnern und mit getauschten Zielen: Pusht bash in „zwei“ (fremder Autor), hält der
// Wächter an. So hätten sich V1, V2 und S1 aus der Code-Prüfung E3d von selbst gezeigt, ohne dass jemand bash nachrechnet.
test('Push-Wächter: Ordnerwechsel gegen echtes bash mit Ersatz-git (Code-Prüfung E3d, Idee 1)', async t => {
  const ordner = ordnerProbe(t);
  const { basis, eins, zwei, p } = ordner;
  const { faelle, streng } = ordnerFaelle(ordner);
  // Ein echter Push (etwa über sudo, das PATH zurücksetzt) ändert nichts: Die Gegenstellen nehmen jetzt nichts mehr an.
  for (const repo of [eins, zwei]) {
    writeFileSync(path.join(`${repo}.git`, 'hooks', 'pre-receive'), '#!/bin/sh\nexit 1\n');
    chmodSync(path.join(`${repo}.git`, 'hooks', 'pre-receive'), 0o755);
  }
  const bin = path.join(basis, 'bin');
  mkdirSync(bin);
  writeFileSync(path.join(bin, 'git'), [
    '#!/bin/sh',
    'while [ "$1" = -C ]; do cd "$2" || exit 1; shift 2; done',
    // Das Repository, aus dem echtes git pushen würde (auch aus einem Unterordner); außerhalb eines Repositorys der Ordner.
    'if [ "$1" = push ]; then ort=$("$WK_ECHTES_GIT" rev-parse --show-toplevel 2>/dev/null) || ort=$(pwd -P); echo "$ort" >> "$WK_PUSH_ORT"; exit 0; fi',
    'exec "$WK_ECHTES_GIT" "$@"',
    '',
  ].join('\n'));
  chmodSync(path.join(bin, 'git'), 0o755);
  const echtesGit = execFileSync('sh', ['-c', 'command -v git'], { encoding: 'utf8' }).trim();
  const umwelt = { ...process.env, PATH: `${bin}${path.delimiter}${process.env.PATH}`, WK_ECHTES_GIT: echtesGit };
  delete umwelt.PWD; // bash setzt PWD selbst; OLDPWD aus dem Testlauf hätte bei cd - und ~- ein Ziel
  delete umwelt.OLDPWD;
  // Die Läufe hängen nicht voneinander ab (echte Pushes nehmen die Gegenstellen nicht an), darum je acht zugleich; jeder
  // schreibt in seine eigene Datei. Der Wächter läuft danach nacheinander, weil er Zustand im Modul hält.
  let nummer = 0;
  const bash = ([start, befehl, umgebung]) => new Promise((fertig, fehler) => {
    const orte = path.join(basis, `orte-${nummer++}.txt`);
    const kind = spawn('bash', ['-c', befehl], { cwd: start, stdio: 'ignore', timeout: 10000, env: { ...umwelt, ...umgebung, WK_PUSH_ORT: orte } });
    kind.on('error', fehler);
    kind.on('close', (code, signal) => (signal ? fehler(new Error(`bash: ${befehl} endete mit ${signal}`))
      : fertig(existsSync(orte) ? readFileSync(orte, 'utf8').split('\n').filter(Boolean) : [])));
  });
  const jeAcht = async liste => {
    const ergebnisse = [];
    for (let i = 0; i < liste.length; i += 8) ergebnisse.push(...await Promise.all(liste.slice(i, i + 8).map(bash)));
    return ergebnisse;
  };
  const kurz = ort => path.relative(basis, ort) || '.';
  // 1. Die Tabelle stimmt mit bash: soll 2 heißt, bash pusht (auch) in „zwei“; soll 0, nur in „eins“.
  const tabelle = await jeAcht(faelle);
  faelle.forEach(([start, befehl, , soll], i) => {
    const wie = `${kurz(start)}: ${befehl} → ${tabelle[i].map(kurz).join(', ') || 'kein Push'}`;
    assert.ok(tabelle[i].length > 0 && tabelle[i].every(ort => ort === eins || ort === zwei), wie);
    assert.equal(tabelle[i].includes(zwei) ? 2 : 0, soll, wie);
  });
  // 2. Jeder Fall von beiden Startordnern, so wie er dasteht und mit eins und zwei getauscht (nicht im Pfad von basis).
  const tauschen = text => text.split(basis).map(stueck => stueck.replace(/(?<![\w-])(eins|zwei)(?![\w-])/g, wort => (wort === 'eins' ? 'zwei' : 'eins'))).join(basis);
  const grundfaelle = [
    ...faelle.map(([start, befehl, umgebung]) => [start, befehl, umgebung]),
    ...streng.map(befehl => [eins, befehl, {}]),
    [eins, `cd ${eins}\r; ${p}`, {}], [eins, `cd && ${p}`, { HOME: '' }],
  ];
  const proben = new Map();
  for (const [start, befehl, umgebung] of grundfaelle) {
    const getauscht = Object.fromEntries(Object.entries(umgebung).map(([name, wert]) => [name, tauschen(wert)]));
    for (const s of new Set([start, start === eins ? zwei : start === zwei ? eins : start])) {
      for (const probe of [[s, befehl, umgebung], [s, tauschen(befehl), getauscht]]) proben.set(JSON.stringify(probe), probe);
    }
  }
  const liste = [...proben.values()];
  const gepusht = await jeAcht(liste);
  const inZwei = liste.filter((_, i) => gepusht[i].includes(zwei));
  for (const [start, befehl, umgebung] of inZwei) {
    const lauf = await push(befehl, start, umgebung);
    assert.equal(lauf.exit, 2, `bash pusht in zwei, der Wächter lässt durch: ${kurz(start)}: ${befehl} ${JSON.stringify(umgebung)}\n${lauf.text}`);
  }
  assert.ok(inZwei.length >= 100, `nur ${inZwei.length} von ${liste.length} Proben pushen in bash in zwei; das Ersatz-git greift wohl nicht`);
});

test('Push-Wächter: Lint für geänderte Skripte im Stand des Commits (zweimal vergessen, 30.11.2026)', async t => {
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
  const ohneModule = await push('git push origin claude/lint-warnung', arbeit);
  assert.equal(ohneModule.exit, 0, 'ohne node_modules entfällt nur der Lint');
  assert.match(ohneModule.text, /Lint für „claude\/lint-warnung“ übersprungen: weder in .* noch im Hauptordner/, 'nicht still (B4)');
  symlinkSync(path.join(HAKEN, '..', '..', 'node_modules'), path.join(arbeit, 'node_modules'));
  writeFileSync(path.join(arbeit, '.git', 'info', 'exclude'), 'node_modules\n');
  const warnung = await push('git push origin claude/lint-warnung', arbeit);
  assert.equal(warnung.exit, 2, 'auch eine Warnung hält an (--max-warnings 0)');
  assert.match(warnung.text, /messen\.cjs:1 Warnung no-unused-vars/);
  // Geprüft wird der Stand des Commits, nicht die Arbeitskopie; ein anderer Branch zählt nicht.
  zweig('claude/lint-sauber', () => commit('gut.mjs', 'export const genutzt = 1;\n'));
  writeFileSync(path.join(arbeit, 'gut.mjs'), 'const kaputt = 1;\n');
  assert.equal((await push('git push origin claude/lint-sauber', arbeit)).exit, 0, 'nicht committete Änderung zählt nicht');
  git('checkout', '-q', '--', 'gut.mjs');
  assert.equal((await push('git push origin claude/lint-warnung', arbeit)).exit, 2, 'Quelle ist ein anderer Branch als HEAD');
  zweig('claude/lint-geloescht', () => { commit('weg.js', 'const weg = 1;\n'); git('rm', '-q', 'weg.js'); git('commit', '-qm', 'weg'); });
  assert.equal((await push('git push origin claude/lint-geloescht', arbeit)).exit, 0, 'später gelöschte Datei');
  zweig('claude/lint-text', () => commit('notiz.txt', 'const x = 1;\n'));
  assert.equal((await push('git push origin claude/lint-text', arbeit)).exit, 0, 'nur Skriptdateien');
  // Dateinamen aus Git: Umbenennung, Umlaut, nur im Merge geändert, Symlink (Schlussprüfung Fleisch-Paket 1, 30.11.2026).
  const langerText = 'module.exports = {\n  eins: 1,\n  zwei: 2,\n  drei: 3,\n  vier: 4,\n  fuenf: 5,\n};\n';
  zweig('claude/lint-alt', () => commit('alt.cjs', langerText));
  git('push', '-q', 'origin', 'claude/lint-alt');
  git('checkout', '-q', '-b', 'claude/lint-umbenannt', 'claude/lint-alt');
  git('mv', 'alt.cjs', 'neu.cjs');
  commit('neu.cjs', langerText + 'const unbenutzt = 1;\n');
  const umbenannt = await push('git push origin claude/lint-umbenannt', arbeit);
  assert.equal(umbenannt.exit, 2, 'umbenannt und geändert');
  assert.match(umbenannt.text, /neu\.cjs:8 Warnung/);
  zweig('claude/lint-neu-umbenannt', () => { commit('a.cjs', 'const unbenutzt = 1;\n'); git('mv', 'a.cjs', 'b.cjs'); git('commit', '-qm', 'umbenannt'); });
  assert.match((await push('git push origin claude/lint-neu-umbenannt', arbeit)).text, /b\.cjs:1 Warnung/, 'neu und im nächsten Commit umbenannt');
  zweig('claude/lint-umlaut', () => commit('größe-messen.cjs', 'const unbenutzt = 1;\n'));
  assert.match((await push('git push origin claude/lint-umlaut', arbeit)).text, /größe-messen\.cjs:1 Warnung/, 'Umlaut im Dateinamen');
  zweig('claude/lint-seite', () => commit('seite.txt', 'x\n'));
  git('push', '-q', 'origin', 'claude/lint-seite');
  zweig('claude/lint-merge', () => commit('eigen.txt', 'y\n'));
  git('push', '-q', 'origin', 'claude/lint-merge');
  git('merge', '-q', '--no-commit', 'claude/lint-seite');
  commit('nur-im-merge.cjs', 'const unbenutzt = 1;\n');
  assert.match((await push('git push origin claude/lint-merge', arbeit)).text, /nur-im-merge\.cjs:1 Warnung/, 'nur im Merge-Commit geändert');
  // „./ziel.mjs“ ist als Code ein Parse-Fehler: Ohne die Symlink-Zeile im Wächter wäre der Fall rot (Nachprüfung, N1).
  zweig('claude/lint-symlink', () => { commit('ziel.mjs', 'export const genutzt = 1;\n'); symlinkSync('./ziel.mjs', path.join(arbeit, 'link.mjs')); git('add', 'link.mjs'); git('commit', '-qm', 'Symlink'); });
  assert.equal((await push('git push origin claude/lint-symlink', arbeit)).exit, 0, 'Symlink: kein Fehlalarm');
  mkdirSync(path.join(arbeit, 'tief'), { recursive: true });
  const tief = await push('git push origin claude/lint-symlink', path.join(arbeit, 'tief'));
  assert.equal(tief.exit, 0, `Symlink aus einem Unterordner: kein Fehlalarm (Schlussprüfung A2, K-d): ${tief.text}`);
  zweig('claude/lint-rand', () => commit(' rand.cjs', 'const unbenutzt = 1;\n'));
  assert.match((await push('git push origin claude/lint-rand', arbeit)).text, / rand\.cjs:1 Warnung/, 'Leerzeichen am Anfang des Namens (Nachprüfung, N4)');
  zweig('claude/lint-seite-warnung', () => commit('seite-warnung.cjs', 'const unbenutzt = 1;\n'));
  git('push', '-q', 'origin', 'claude/lint-seite-warnung');
  zweig('claude/lint-merge-sauber', () => git('merge', '-q', '--no-ff', '--no-edit', 'claude/lint-seite-warnung'));
  assert.equal((await push('git push origin claude/lint-merge-sauber', arbeit)).exit, 0, 'sauberer Merge: gepushte Gegenseite zählt nicht (Nachprüfung, N5)');
  // Ohne eigenes ESLint im Ordner nimmt er ESLint und Einstellungen des Hauptordners (Schlussprüfung Fleisch-Paket 1, B4;
  // Code-Prüfung E2, S4): im Nebenordner ohne node_modules und bei einer Wurzel, die nicht der Arbeitsordner ist.
  const neben = path.join(basis, 'neben');
  git('worktree', 'add', '-q', '-b', 'claude/lint-neben', neben, 'claude/basis');
  writeFileSync(path.join(neben, 'neben.cjs'), 'const unbenutzt = 1;\n');
  execFileSync('git', ['add', 'neben.cjs'], { cwd: neben });
  execFileSync('git', ['-c', 'commit.gpgsign=false', '-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', 'commit', '-qm', 'Nebenordner'], { cwd: neben });
  const nebenLint = await push('git push origin claude/lint-neben', neben);
  assert.equal(nebenLint.exit, 2, `Nebenordner ohne node_modules: ${nebenLint.text}`);
  assert.match(nebenLint.text, /neben\.cjs:1 Warnung no-unused-vars/);
  const gitDirUnten = await push('git --git-dir=../.git push origin claude/lint-warnung', path.join(arbeit, 'tief'));
  assert.equal(gitDirUnten.exit, 2, `--git-dir aus einem Unterordner (Wurzel ist der Unterordner): ${gitDirUnten.text}`);
  assert.match(gitDirUnten.text, /messen\.cjs:1 Warnung/);
  // Dort liegt ein ESLint, aber keine eslint.config.*: Genommen wird der Hauptordner, weil beides zusammengehört.
  symlinkSync(path.join(HAKEN, '..', '..', 'node_modules'), path.join(basis, 'node_modules'));
  const fremderBaum = await push(`git --work-tree=${basis} push origin claude/lint-warnung`, arbeit);
  assert.equal(fremderBaum.exit, 2, `--work-tree außerhalb: ${fremderBaum.text}`);
  assert.match(fremderBaum.text, /messen\.cjs:1 Warnung/);
});

// Unit-Tests vor dem Push (Bauplan A2, 07.12.2026). Ein ausgedachtes Testskript liest wert.txt im Stand des Commits:
// „gut“ ist grün, „schlecht“ rot, „haengt“ startet einen Enkel mit Kennung und wartet, bis die Frist greift.
test('Push-Wächter: Unit-Tests im Stand des Commits, Merker, Zwischenstand und eigene Frist', async t => {
  const basis = mkdtempSync(path.join(tmpdir(), 'wk-haken-tests-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  const arbeit = path.join(basis, 'arbeit');
  const laeufe = path.join(basis, 'laeufe.txt');
  const kennung = `wk-enkel-${process.pid}-${Date.now()}`;
  const git = (...args) => execFileSync('git', ['-c', 'commit.gpgsign=false', '-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', ...args], { cwd: arbeit, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const commit = (datei, inhalt, nachricht = 'Probe') => { writeFileSync(path.join(arbeit, datei), inhalt); git('add', datei); git('commit', '-qm', nachricht); };
  const pushMit = (command, umgebung = {}, cwd = arbeit) => push(command, cwd, { WK_TESTLAUF: laeufe, ...umgebung });
  // Als Programm: mit anderem Node und für die Frist (Wecker, Notbremse, Aufräumen beim Ende des Prozesses).
  const pushProzess = (command, umgebung = {}, programm = undefined) => haken('push-waechter.mjs', { tool_input: { command }, cwd: arbeit }, { WK_TESTLAUF: laeufe, ...umgebung }, programm);
  const zahlLaeufe = () => { try { return readFileSync(laeufe, 'utf8').split('\n').filter(Boolean).length; } catch { return 0; } };
  execFileSync('git', ['init', '-q', '--bare', path.join(basis, 'remote.git')]);
  execFileSync('git', ['init', '-q', '-b', 'claude/basis', arbeit]);
  git('remote', 'add', 'origin', path.join(basis, 'remote.git'));
  commit('test.mjs', [
    "import { appendFileSync, readFileSync } from 'node:fs';",
    "import { spawn } from 'node:child_process';",
    "appendFileSync(process.env.WK_TESTLAUF, `${process.version}\\n`);",
    "const wert = readFileSync('wert.txt', 'utf8').trim();",
    "if (wert === 'haengt') { spawn(process.execPath, ['-e', 'setTimeout(() => {}, 300000)', process.argv[2]], { stdio: 'ignore' }); setTimeout(() => {}, 300000); }",
    "else if (wert === 'enkel') { spawn(process.execPath, ['-e', 'setTimeout(() => {}, 300000)', process.argv[2]], { stdio: 'inherit' }).unref(); console.log('✔ Enkel hält die Ausgabe offen'); }",
    "else if (wert !== 'gut') { console.log(`✖ wert ist ${wert}`); console.log('ℹ fail 1'); process.exit(1); }",
    "else console.log('✔ wert ist gut');",
  ].join('\n') + '\n');
  commit('package.json', `${JSON.stringify({ scripts: { test: `node test.mjs ${kennung}` } })}\n`);
  commit('wert.txt', 'gut\n');
  git('push', '-q', 'origin', 'claude/basis');
  writeFileSync(path.join(arbeit, '.git', 'info', 'exclude'), 'node_modules\n.qa-output\n');
  const zweig = (name, ...schritte) => { git('checkout', '-q', '-b', name, 'claude/basis'); for (const s of schritte) s(); };

  // Ohne node_modules entfällt der Schritt mit Hinweis, wie beim Lint.
  zweig('claude/ohne-module', () => commit('notiz.txt', 'eins\n'));
  const ohne = await pushMit('git push origin claude/ohne-module');
  assert.equal(ohne.exit, 0);
  assert.match(ohne.text, /additionalContext.*übersprungen: kein node_modules/);
  assert.equal(zahlLaeufe(), 0);
  mkdirSync(path.join(arbeit, 'node_modules'));

  // Grün: Lauf mit Node aus /opt/node24/bin, wenn es ihn gibt (Node 24 wie in der CI), auch wenn der Haken selbst mit einem
  // anderen Node läuft (im Container liegt Node 22 daneben); Merker je Baum. Derselbe Baum läuft nicht noch einmal.
  zweig('claude/gruen', () => commit('notiz.txt', 'zwei\n'));
  const node24 = '/opt/node24/bin/node';
  const anderes = existsSync(node24) && existsSync('/opt/node22/bin/node') ? '/opt/node22/bin/node' : undefined;
  const gruen = pushProzess('git push origin claude/gruen', { WK_PUSH_FRIST_S: '1000' }, anderes);
  assert.equal(gruen.exit, 0, gruen.text);
  assert.equal(gruen.text, '', 'grün ohne Hinweis');
  assert.equal(zahlLaeufe(), 1);
  const erwartet = execFileSync(existsSync(node24) ? node24 : process.execPath, ['--version'], { encoding: 'utf8' }).trim();
  assert.equal(readFileSync(laeufe, 'utf8').trim(), erwartet, 'Node wie in der CI');
  const baum = git('rev-parse', 'claude/gruen^{tree}').trim();
  const merker = JSON.parse(readFileSync(path.join(arbeit, '.qa-output', 'unit-tests', `${baum}-${erwartet}.json`), 'utf8'));
  assert.equal(merker.frist_s, 150, 'WK_PUSH_FRIST_S kann die Frist nur verkürzen');
  git('commit', '-q', '--allow-empty', '-m', 'gleicher Baum');
  assert.equal((await pushMit('git push origin claude/gruen')).exit, 0);
  assert.equal(zahlLaeufe(), 1, 'Merker: derselbe Baum läuft nicht noch einmal');
  // Nebenordner ohne eigenes node_modules nimmt das des Hauptordners.
  const neben = path.join(basis, 'neben');
  git('worktree', 'add', '-q', '-b', 'claude/neben', neben, 'claude/basis');
  writeFileSync(path.join(neben, 'notiz.txt'), 'neben\n');
  execFileSync('git', ['add', 'notiz.txt'], { cwd: neben });
  execFileSync('git', ['-c', 'commit.gpgsign=false', '-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', 'commit', '-qm', 'Nebenordner'], { cwd: neben });
  const nebenPush = await pushMit('git push origin claude/neben', {}, neben);
  assert.equal(nebenPush.exit, 0, nebenPush.text);
  assert.equal(nebenPush.text, '', 'Nebenordner: kein Hinweis „übersprungen“');
  assert.equal(zahlLaeufe(), 2, 'Nebenordner: Tests liefen mit dem node_modules des Hauptordners');

  // Rot hält an, geprüft wird der Commit, nicht die Arbeitskopie; rote Läufe merkt er sich nicht.
  zweig('claude/rot', () => commit('wert.txt', 'schlecht\n'));
  writeFileSync(path.join(arbeit, 'wert.txt'), 'gut\n');
  const rot = await pushMit('git push origin claude/rot');
  assert.equal(rot.exit, 2);
  assert.match(rot.text, /Unit-Tests rot im Stand von „claude\/rot“.*fail 1/);
  assert.match(rot.text, /✖ wert ist schlecht/);
  assert.equal((await pushMit('git push origin claude/rot')).exit, 2);
  assert.equal(zahlLaeufe(), 4, 'rote Läufe werden nicht gemerkt');
  git('checkout', '-q', '--', 'wert.txt');
  zweig('claude/gruen-arbeitskopie', () => commit('notiz.txt', 'drei\n'));
  writeFileSync(path.join(arbeit, 'wert.txt'), 'schlecht\n');
  assert.equal((await pushMit('git push origin claude/gruen-arbeitskopie')).exit, 0, 'eine rote Arbeitskopie zählt nicht');
  git('checkout', '-q', '--', 'wert.txt');
  // Läuft der Haken selbst in einem Testlauf, darf ein geerbtes NODE_TEST_CONTEXT `node --test` nicht still auslassen
  // (Exit 0 ohne einen Test; so in scripts/gegenprobe.mjs gesehen, Werkzeug-PR E, Schritt 4).
  zweig('claude/testkontext', () => {
    commit('rot.test.mjs', "import test from 'node:test';\ntest('rot', () => { throw new Error('rot im Testkontext'); });\n");
    commit('package.json', `${JSON.stringify({ scripts: { test: 'node --test rot.test.mjs' } })}\n`);
  });
  const kontext = await pushMit('git push origin claude/testkontext', { NODE_TEST_CONTEXT: 'child-v8' });
  assert.equal(kontext.exit, 2, `geerbter Testkontext: ${kontext.text}`);
  assert.match(kontext.text, /Unit-Tests rot im Stand von „claude\/testkontext“/);
  // Aus einem Unterordner packt `git archive` den ganzen Stand, nicht nur den Unterordner (Schlussprüfung A2, V2: vorher
  // fehlte test.mjs im Wegwerf-Ordner, Fehlalarm „Unit-Tests rot“).
  zweig('claude/unten', () => { mkdirSync(path.join(arbeit, 'unten'), { recursive: true }); commit('unten/notiz.txt', 'unten\n'); });
  const vorUnten = zahlLaeufe();
  const unten = await pushMit('git push origin claude/unten', {}, path.join(arbeit, 'unten'));
  assert.equal(unten.exit, 0, `aus einem Unterordner: ${unten.text}`);
  assert.equal(zahlLaeufe(), vorUnten + 1, 'Tests liefen im ganzen Stand');

  // Endet der Testlauf grün, aber ein Enkel hält die Ausgabe offen, wartet der Wächter nicht bis zur Frist.
  zweig('claude/enkel', () => commit('wert.txt', 'enkel\n'));
  const enkelPush = await pushMit('git push origin claude/enkel', { WK_PUSH_FRIST_S: '10' });
  assert.equal(enkelPush.exit, 0, `Enkel nach dem Testlauf: ${enkelPush.text}`);
  // Geerbte GIT_*-Angaben erreichen git init, git add und die Tests im Wegwerf-Ordner nicht (sonst schriebe git add
  // in einen fremden Index oder ins echte Repository).
  const fremderIndex = path.join(basis, 'fremder-index');
  zweig('claude/fremder-index', () => commit('notiz.txt', 'vier\n'));
  const indexPush = await pushMit('git push origin claude/fremder-index', { GIT_INDEX_FILE: fremderIndex });
  assert.equal(indexPush.exit, 0, indexPush.text);
  assert.equal(existsSync(fremderIndex), false, 'GIT_INDEX_FILE aus der Umgebung blieb unberührt');

  // Ehrlicher Zwischenstand: geht mit Hinweis durch.
  zweig('claude/zwischenstand', () => commit('wert.txt', 'kaputt\n', 'Halbe Arbeit (Zwischenstand, Tests rot)'));
  const zwischen = await pushMit('git push origin claude/zwischenstand');
  assert.equal(zwischen.exit, 0);
  assert.match(zwischen.text, /additionalContext.*✖ wert ist kaputt.*Zwischenstand, Tests rot/s);
  zweig('claude/zwischenstand-mitte', () => commit('wert.txt', 'kaputt\n', '(Zwischenstand, Tests rot) steht nicht am Ende'));
  assert.equal((await pushMit('git push origin claude/zwischenstand-mitte')).exit, 2, 'nur am Ende der Betreffzeile');

  // Eigene Frist: hält an, statt die Frist aus .claude/settings.json reißen zu lassen; der Enkel endet mit.
  zweig('claude/haengt', () => commit('wert.txt', 'haengt\n'));
  const beginn = Date.now();
  const haengt = pushProzess('git push origin claude/haengt', { WK_PUSH_FRIST_S: '3' });
  assert.equal(haengt.exit, 2);
  assert.match(haengt.text, /Frist von 3 s überschritten \(Unit-Tests für „claude\/haengt“\)/);
  assert.ok(Date.now() - beginn < 20000, `angehalten nach ${Date.now() - beginn} ms`);
  let enkel = '';
  for (let i = 0; i < 20; i++) {
    enkel = execFileSync('ps', ['-eo', 'args'], { encoding: 'utf8' }).split('\n').filter(z => z.includes(kennung)).join('\n');
    if (!enkel) break;
    await new Promise(fertig => setTimeout(fertig, 100));
  }
  assert.equal(enkel, '', 'keine Waisen aus dem Testlauf');
  const liegengeblieben = () => readdirSync(tmpdir()).filter(n => n.startsWith('wk-push-tests-')).filter(n => {
    try { return readFileSync(path.join(tmpdir(), n, 'package.json'), 'utf8').includes(kennung); } catch { return false; }
  });
  assert.deepEqual(liegengeblieben(), [], 'Wegwerf-Ordner aufgeräumt');

  // Bricht Claude Code den Haken ab (Abbruch durch den Nutzer, Frist aus .claude/settings.json), schickt es SIGTERM
  // (geprobt mit claude -p, Werkzeug-PR E, Schritt 4). Auch dann enden Testlauf und Enkel, und der Wegwerf-Ordner geht
  // weg (Schlussprüfung A2, K-b: vorher lief der Test weiter, der Ordner blieb liegen).
  const testLaeuft = () => execFileSync('ps', ['-eo', 'args'], { encoding: 'utf8' }).split('\n').filter(z => z.includes(kennung)).join('\n');
  for (const [signal, code] of [['SIGTERM', 143], ['SIGINT', 130], ['SIGHUP', 129]]) {
    const kind = spawn(process.execPath, [path.join(HAKEN, 'push-waechter.mjs')], {
      env: { ...process.env, WK_PRIVAT: PRIVAT, WK_TESTLAUF: laeufe, WK_PUSH_FRIST_S: '60' }, stdio: ['pipe', 'ignore', 'ignore'],
    });
    const ende = new Promise(fertig => kind.on('close', (exitCode, beendet) => fertig({ exitCode, beendet })));
    kind.stdin.end(JSON.stringify({ tool_input: { command: 'git push origin claude/haengt' }, cwd: arbeit }));
    for (let i = 0; i < 300 && !testLaeuft(); i++) await new Promise(fertig => setTimeout(fertig, 100));
    assert.notEqual(testLaeuft(), '', `${signal}: der Testlauf hat begonnen`);
    kind.kill(signal);
    assert.deepEqual(await ende, { exitCode: code, beendet: null }, `${signal}: Exit ${code}`);
    for (let i = 0; i < 20 && testLaeuft(); i++) await new Promise(fertig => setTimeout(fertig, 100));
    assert.equal(testLaeuft(), '', `${signal}: keine Waisen aus dem Testlauf`);
    assert.deepEqual(liegengeblieben(), [], `${signal}: Wegwerf-Ordner aufgeräumt`);
  }
});

// Text-Wächter (Werkzeug-PR A3): Texte an GitHub nur als Datei, ohne Modellnamen, mit Suitennamen, die der Runner
// im Satz kennt. Die Dateien liegen in einem Wegwerf-Ordner; ins Netz geht nichts (der Wächter ruft gh nicht auf).
test('Text-Wächter: PR-Titel, PR-Texte, Kommentare und Merge-Texte nur als Datei, ohne Modellnamen, mit echten Suiten', t => {
  const ordner = mkdtempSync(path.join(tmpdir(), 'wk-text-'));
  t.after(() => rmSync(ordner, { recursive: true, force: true }));
  const datei = (name, inhalt) => { writeFileSync(path.join(ordner, name), inhalt); return path.join(ordner, name); };
  const titel = datei('titel.txt', 'Wächter für Texte an GitHub');
  const gut = datei('gut.md', 'Geprüft mit `node tests/browser/run.mjs --suite ci --browser firefox umbruch umbruch-karten`.\n\n```bash\nnode tests/browser/run.mjs --suite full core offline-cold-full\n```\nSonette und Opusnummern sind keine Modellnamen. Im Fließtext zählt --suite ci quatsch nicht.\n');
  const modell = datei('modell.md', 'Zusammenfassung\n\nDie Schlussprüfung lief mit Fable.\n');
  const modellTitel = datei('modell-titel.txt', 'Sonnet-Helfer angepasst');
  const suiteFalsch = datei('suite-falsch.md', 'Lauf: `node tests/browser/run.mjs --suite full core text-geometry`\n');
  const suiteSatz = datei('suite-satz.md', 'Lauf: `node tests/browser/run.mjs --suite ci offline-cold-full`\n');
  const suiteTitel = datei('suite-titel.txt', 'Lauf `node tests/browser/run.mjs --suite full text-geometry`');
  const suiteZwei = datei('suite-zwei.md', 'Noch einmal: `node tests/browser/run.mjs --suite full core text-geometry`\n');
  const modellZiffer = datei('modell-ziffer.md', 'Zusammenfassung\n\nGeprüft mit Opus5.\n');
  // Abschlusszeile eines Squash-Merge (nach-merge, Schritt 4): nur dort und nur als eigene Zeile am Zeilenanfang erlaubt.
  const abschluss = datei('abschluss.md', 'Zusammenfassung\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_x\n');
  const abschlussMitten = datei('abschluss-mitten.md', 'Zusammenfassung mit Opus. Co-Authored-By: niemand\n');
  const R = 'repos/Beispiel/projekt';
  const text = command => imProzess(textHaken, { tool_input: { command }, cwd: LEER });

  for (const frei of [
    `gh api -X POST ${R}/pulls -f head=claude/x -f base=test-live -F title=@${titel} -F body=@${gut}`,
    `gh api ${R}/issues/5/comments -F body=@${gut}`,
    `gh api -X PATCH ${R}/pulls/5 -F body=@${gut}`,
    `gh api ${R}/issues/$N/comments -F body=@${gut}`,
    `gh api "${R}/pulls?base=test-live&state=open" --jq '.[]|.body'`,
    `gh api -X GET ${R}/pulls -f state=open -f title=egal`,
    `gh api -X PUT ${R}/pulls/5/merge -f merge_method=merge -f sha=abc`,
    `gh api -X PUT ${R}/pulls/5/merge -f merge_method=squash -f sha=abc -F commit_title=@${titel} -F commit_message=@${abschluss}`,
    `gh api ${R}/releases`,
    `gh api -X POST ${R}/releases -f tag_name=v1 -F name=@${titel} -F body=@${gut}`,
    `gh api -X POST ${R}/labels -f name=Fable -f color=ff0000`,
    `gh api ${R}/commits/abc123/comments`,
    `echo "body=Fable title=Opus pulls"`,
    // Jede Stelle, die ein Unterbefehl sein kann, zählt (Code-Prüfung A2, W2); mit gutem Text geht es durch.
    `gh -t api api -X POST ${R}/pulls -F title=@${titel} -F body=@${gut}`,
    `curl -s https://github.com/Beispiel/projekt/pulls`,
  ]) assert.equal(text(frei).exit, 0, frei);

  const angehalten = (command, muster) => {
    const ergebnis = text(command);
    assert.equal(ergebnis.exit, 2, command);
    if (muster) assert.match(ergebnis.text, muster, command);
  };
  angehalten(`gh api -X POST ${R}/pulls -f head=x -f base=test-live -F title=@${titel} -F body=@${modell}`, /body, Zeile 3: Modellname/);
  angehalten(`gh api -X PATCH ${R}/pulls/5 -F title=@${modellTitel}`, /title, Zeile 1: Modellname/);
  angehalten(`gh api ${R}/issues/5/comments -F body=@${modell}`, /Modellname/);
  angehalten(`gh api ${R}/pulls/5/comments/7/replies -F body=@${modell}`, /Modellname/);
  angehalten(`gh api -X POST ${R}/pulls/5/reviews -f event=COMMENT -F 'comments[][body]=@${modell}' -f 'comments[][path]=a.txt'`, /Modellname/);
  angehalten(`gh api -X PUT ${R}/pulls/5/merge -f merge_method=squash -f sha=abc -F commit_title=@${titel} -F commit_message=@${modell}`, /commit_message, Zeile 3/);
  angehalten(`gh api -X PUT ${R}/pulls/5/merge -f merge_method=squash -f sha=abc -F commit_title=@${titel} -F commit_message=@${abschlussMitten}`, /commit_message, Zeile 1/);
  angehalten(`gh api -X POST ${R}/pulls -F title=@${titel} -F body=@${abschluss}`, /body, Zeile 3: Modellname/);
  angehalten(`gh api -X POST ${R}/pulls -F title=@${titel} -F body=@${suiteFalsch}`, /Unbekannte Suite für --suite full: text-geometry/);
  angehalten(`gh api -X POST ${R}/pulls -F title=@${titel} -F body=@${suiteSatz}`, /Unbekannte Suite für --suite ci: offline-cold-full/);
  angehalten(`gh api ${R}/issues/5/comments -F body=@${modellZiffer}`, /body, Zeile 3: Modellname \(„Geprüft mit Opus5\.“\)/);
  // Doppelter Schrägstrich, „.“ und Port liest GitHub wie den einfachen Pfad (Code-Prüfung E, Paket B, B3).
  angehalten(`gh api -X POST ${R}//pulls -F title=@${modellTitel} -F body=@${gut}`, /title, Zeile 1: Modellname/);
  angehalten(`gh api -X POST ${R}/./pulls -F title=@${modellTitel} -F body=@${gut}`, /title, Zeile 1: Modellname/);
  angehalten(`gh api -X POST https://api.github.com:443/${R}/issues/5/comments -F body=@${modell}`, /body, Zeile 3: Modellname/);
  // Ein Lauf je Satz für alle Texte des Befehls (Schlussprüfung A2, K-a): je Datei geprüft stünde die Meldung zweimal da,
  // und title und body brauchten bis zu 2 × 3 × 15 s, mehr als die Frist von 60 s.
  for (const command of [
    `gh api -X POST ${R}/pulls -F title=@${suiteTitel} -F body=@${suiteFalsch}`,
    `gh api ${R}/issues/5/comments -F body=@${suiteFalsch}; gh api ${R}/issues/6/comments -F body=@${suiteZwei}`,
  ]) {
    const ergebnis = text(command);
    assert.equal(ergebnis.exit, 2, command);
    assert.equal(ergebnis.text.match(/Unbekannte Suite für --suite full/g)?.length, 1, `ein Lauf je Satz: ${ergebnis.text}`);
  }
  assert.match(text(`gh api -X POST ${R}/pulls -F title=@${suiteTitel} -F body=@${suiteFalsch}`).text, /title, body: Unbekannte Suite/);
  // Zwei Aufrufe in einem Befehl: Die Meldung nennt beide, geprüft wurde also beides zusammen (je Aufruf hielte schon
  // der erste an, und jeder brauchte seinen eigenen Lauf je Satz).
  assert.match(text(`gh api ${R}/issues/5/comments -F body=@${suiteFalsch}; gh api ${R}/issues/6/comments -F body=@${suiteZwei}`).text,
    /Text an „repos\/Beispiel\/projekt\/issues\/5\/comments“, „repos\/Beispiel\/projekt\/issues\/6\/comments“ angehalten/);
  // Kommentare an Commits und Releases (Schlussprüfung A2, K-c); bei Releases heißt der Titel „name“.
  angehalten(`gh api ${R}/commits/abc123/comments -F body=@${modell}`, /body, Zeile 3: Modellname/);
  angehalten(`gh api -X PATCH ${R}/comments/7 -F body=@${modell}`, /body, Zeile 3: Modellname/);
  angehalten(`gh api -X POST ${R}/releases -F body=@${modell}`, /body, Zeile 3: Modellname/);
  angehalten(`gh api -X POST ${R}/releases -f tag_name=v1 -F name=@${modellTitel} -F body=@${gut}`, /name, Zeile 1: Modellname/);
  angehalten(`gh api -X PATCH ${R}/releases/9 -f name=Probe`, /„name“ steht direkt auf der Befehlszeile/);
  angehalten(`gh api ${R}/commits/abc123/comments -f body=Hallo`, /direkt auf der Befehlszeile/);
  angehalten(`curl -s https://api.github.com/${R}/releases`, /curl an PRs, Issues, Kommentare oder Releases/);
  angehalten(`curl -X POST https://api.github.com/${R}/commits/abc123/comments -d @${gut}`, /curl an PRs, Issues, Kommentare oder Releases/);
  // Form: Text nur als Datei mit absolutem Pfad, die schon vor dem Aufruf fertig ist.
  angehalten(`gh api -X POST ${R}/pulls -F title=@${titel} -f body=Hallo`, /direkt auf der Befehlszeile/);
  angehalten(`gh api ${R}/issues/5/comments -F body=Hallo`, /direkt auf der Befehlszeile/);
  angehalten(`gh api ${R}/issues/5/comments -F body=@-`, /Standardeingabe/);
  angehalten(`gh api ${R}/issues/5/comments -F body=@gut.md`, /nicht ausgeschrieben/);
  angehalten(`gh api ${R}/issues/5/comments -F body=@$D/gut.md`, /nicht ausgeschrieben/);
  angehalten(`gh api ${R}/issues/5/comments -F body=@${path.join(ordner, 'fehlt.md')}`, /fehlt/);
  angehalten(`printf 'Fable' > ${path.join(ordner, 'neu.md')} && gh api ${R}/issues/5/comments -F body=@${path.join(ordner, 'neu.md')}`, /steht noch einmal im Befehl.*geschrieben oder geändert/);
  // Auch ein bloßes Lesen davor hält an, die Meldung sagt das (beim Anlegen des PR A2 gefunden: vorher hieß es nur
  // „wird im selben Aufruf geschrieben oder geändert“).
  angehalten(`tail -c1 ${titel} | od -c; gh api -X POST ${R}/pulls -F title=@${titel} -F body=@${gut}`, /„title“ \(\S+titel\.txt\) steht noch einmal im Befehl.*bloßen Lesen/);
  angehalten(`gh api -X POST ${R}/pulls --input ${gut}`, /--input/);
  angehalten(`gh api -X POST $ZIEL -F body=@${gut}`, /Endpunkt kann ich nicht lesen/);
  angehalten(`gh api -X POST ${R}/pulls -F "$FELD=@${gut}"`, /Laufzeit/);
  angehalten('gh pr create --title Probe --body Text', /gh pr/);
  angehalten('gh issue comment 5 --body Text', /gh issue/);
  angehalten(`bash -c "gh api ${R}/issues/5/comments -F body=@${modell}"`, /Modellname/);
  // In gh -t api api … ist das erste „api“ der Wert von -t; gh sendet trotzdem (Code-Prüfung A2, W2, mit GH_DEBUG=api belegt).
  angehalten(`gh -t api api -X POST ${R}/pulls -F title=@${titel} -F body=@${modell}`, /body, Zeile 3: Modellname/);
  angehalten(`gh --template api api -X POST ${R}/issues/5/comments -f body=OpusDirekt`, /direkt auf der Befehlszeile/);
  // curl und wget an PRs und Issues (Code-Prüfung A2, K1), auch mit der Adresse in einer Variable.
  angehalten(`curl -X POST https://api.github.com/${R}/issues/5/comments -d @${gut}`, /curl an PRs, Issues/);
  angehalten(`wget --post-file=${gut} https://api.github.com/${R}/pulls`, /wget an PRs, Issues/);
  angehalten(`U=https://api.github.com/${R}/issues/5/comments; curl -X POST "$U" -d @${gut}`, /curl an PRs, Issues/);
  // Mit $R im Pfad sucht der Wächter im ganzen Befehl, ohne Anführungszeichen mitten im Wort (Werkzeug-PR E, Schritt 3f).
  angehalten(`curl -X POST "https://api.git""hub.com/repos/$R/issues/5/comments" -d @${gut}`, /curl an PRs, Issues/);
  // Werkzeug-PR E, Schritt 3c: Shell-Eingabe gelesen, Skripte anderer Sprachen streng.
  angehalten(`bash <<'EOF'\ngh api ${R}/issues/5/comments -F body=@${modell}\nEOF`, /Modellname/);
  angehalten(`python3 -c "import subprocess; subprocess.run(['gh', 'api', '${R}/issues/5/comments', '-f', 'body=Hallo'])"`, /python3-Skript.*Datei-Werkzeug/);
  angehalten(`node -e "fetch('https://api.github.com/${R}/pulls', { method: 'POST', body: JSON.stringify({ title: 'x' }) })"`, /node-Skript/);
  assert.equal(text(`python3 -c "import json; print(json.load(open('x.json'))['title'])"`).exit, 0, 'Skript ohne gh');
  assert.equal(text(`gh api ${R}/pulls/5 | python3 -c "import sys, json; print(json.load(sys.stdin)['body'])"`).exit, 0, 'Lesen mit gh, Skript ohne gh');
});

// Beleg-Wächter und scripts/beleg.mjs (Technik-Prüfung Schriften, 01.12.2026, D1; Fälle aus der Code-Prüfung
// docs/entwurf/2026-12-01-beleg-haken-code-pruefung.md). Ein ausgedachtes gh im PATH antwortet je Endpunkt aus der
// Umgebung und schreibt jeden Aufruf mit; ins Netz geht nichts.
const BELEG = fileURLToPath(new URL('../scripts/beleg.mjs', import.meta.url));
const R = 'repos/Beispiel/projekt';
// Je Lauf: Name, Status, Ergebnis und (für mehrere Läufe mit demselben Namen) die ID; sonst zählt die Reihenfolge.
const laeufe = (...liste) => JSON.stringify({ check_runs: liste.map(([name, status, conclusion = null, id], i) => ({ id: id ?? i + 1, name, status, conclusion })) });
// Die Gruppen der Vollprüfung aus tests/browser/shards.mjs (Werkzeug-PR „Vollprüfung als Pflicht“): Merge und
// Auto-Merge verlangen sie für einen PR, der mehr als Übertrags-Pfade ändert. Abgeleitet, damit eine neue Gruppe die
// Tests nicht rot macht (Code-Prüfung PR #158, K6); dass quality.yml dieselben Gruppen startet, prüft
// tests/browser-shards.test.mjs, die Namen bildet dieser Test selbst.
const VOLL_GRUPPEN = Object.keys(SHARDS).flatMap(engine => shardsOf(engine).map(gruppe => `${engine} ${gruppe}`));
const VOLL_GRUEN = VOLL_GRUPPEN.map(gruppe => [`Vollprüfung (${gruppe})`, 'completed', 'success']);
const OHNE_VOLL = [['Required quality checks', 'completed', 'success'], ['Engine-Schnellprüfung (firefox)', 'completed', 'success'],
  ['Engine-Schnellprüfung (webkit)', 'completed', 'success'], ['Vollprüfung (${{ matrix.browser }} ${{ matrix.shard }})', 'completed', 'skipped']];
const GRUEN = laeufe(...OHNE_VOLL, ...VOLL_GRUEN);

function belegUmgebung(t) {
  const basis = mkdtempSync(path.join(tmpdir(), 'wk-beleg-'));
  t.after(() => rmSync(basis, { recursive: true, force: true }));
  const bin = path.join(basis, 'bin');
  mkdirSync(bin);
  // Läufe je SHA: WK_GH_CHECKS_<sha> vor WK_GH_CHECKS (Vorgänger mit Vollprüfung); WK_GH_SCHLAF hält gh auf (Gesamtfrist).
  writeFileSync(path.join(bin, 'gh'), `#!/bin/sh
printf '%s\\n' "$*" >> "$WK_GH_LOG"
if [ -n "$WK_GH_SCHLAF" ]; then exec sleep "$WK_GH_SCHLAF"; fi
case "$2" in
  */check-runs*) sha=$(printf '%s' "$2" | sed -n 's#.*/commits/\\([0-9a-f]*\\)/check-runs.*#\\1#p'); eval "wert=\\\${WK_GH_CHECKS_$sha:-\\$WK_GH_CHECKS}"; printf '%s' "$wert" ;;
  */runs*) printf '%s' "$WK_GH_RUNS" ;;
  */branches/*) printf '%s' "$WK_GH_BRANCH" ;;
  */pulls/*) printf '%s' "$WK_GH_PR" ;;
  *) echo "unbekannter Endpunkt $2" >&2; exit 1 ;;
esac
exit "\${WK_GH_EXIT:-0}"
`);
  chmodSync(path.join(bin, 'gh'), 0o755);
  const log = path.join(basis, 'gh.log');
  const arbeit = path.join(basis, 'arbeit');
  const git = (...args) => execFileSync('git', ['-c', 'commit.gpgsign=false', '-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', ...args], { cwd: arbeit, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  execFileSync('git', ['init', '-q', '-b', 'claude/x', arbeit]);
  writeFileSync(path.join(arbeit, '.gitignore'), '.qa-output/\n');
  const schreiben = (datei, inhalt) => { mkdirSync(path.dirname(path.join(arbeit, datei)), { recursive: true }); writeFileSync(path.join(arbeit, datei), inhalt); };
  const commit = (datei, inhalt) => { schreiben(datei, inhalt); git('add', '-A'); git('commit', '-qm', `ändert ${datei}`); return git('rev-parse', 'HEAD'); };
  const umgebung = (extra = {}) => ({ PATH: `${bin}:${process.env.PATH}`, WK_GH_LOG: log, WK_GH_CHECKS: laeufe(), WK_GH_RUNS: '{"workflow_runs":[]}', WK_GH_BRANCH: '{}', WK_GH_PR: '{}', QA_DIST: '', npm_lifecycle_event: '', ...extra });
  // Wie in `pnpm run check`: beide Schritte mit npm_lifecycle_event=check.
  const beleg = (args, extra = {}, cwd = arbeit) => {
    const lauf = spawnSync(process.execPath, [BELEG, ...args], { cwd, encoding: 'utf8', env: { ...process.env, ...umgebung(extra) } });
    return { exit: lauf.status, text: `${lauf.stdout}${lauf.stderr}` };
  };
  const check = (extra = {}) => beleg(['--start'], { npm_lifecycle_event: 'check', ...extra });
  const merken = (extra = {}) => beleg(['--merken'], { npm_lifecycle_event: 'check', ...extra });
  const waechter = (command, extra = {}, cwd = arbeit) => imProzess(belegHaken, { tool_input: { command }, cwd }, umgebung(extra));
  const ghAufrufe = () => { try { return readFileSync(log, 'utf8'); } catch { return ''; } };
  // --merken aus einer anderen Shell, also aus einer anderen Prüfkette als der zuletzt gestartete (k6).
  const merkenFremd = () => {
    const lauf = spawnSync('sh', ['-c', '"$0" "$1" --merken; true', process.execPath, BELEG], { cwd: arbeit, encoding: 'utf8', env: { ...process.env, ...umgebung({ npm_lifecycle_event: 'check' }) } });
    return { exit: lauf.status, text: `${lauf.stdout}${lauf.stderr}` };
  };
  return { basis, arbeit, git, schreiben, commit, beleg, check, merken, merkenFremd, waechter, ghAufrufe };
}

test('beleg.mjs: Beleg nur aus `pnpm run check` auf gesichertem Stand; Übertrags-Pfade zählen mit', t => {
  const { basis, arbeit, git, schreiben, commit, beleg, check, merken, merkenFremd } = belegUmgebung(t);
  const start = commit('app/a.ts', 'export const a = 1;\n');
  const ohne = beleg([start]);
  assert.equal(ohne.exit, 1, 'ohne Prüfkette kein Beleg');
  assert.match(ohne.text, /pnpm run check/);

  // Von Hand gerufen (ohne npm_lifecycle_event=check) schreibt --merken nichts (W6).
  beleg(['--start'], { npm_lifecycle_event: '' });
  assert.match(beleg(['--merken']).text, /nur als Schritt von `pnpm run check`/);
  check();
  beleg(['--merken']);
  assert.equal(beleg([start]).exit, 1, '--merken von Hand nach einem echten Start');
  assert.match(merken().text, /festgehalten/, 'Startdatei blieb liegen, der echte Schritt belegt');
  const zweiter = commit('app/a.ts', 'export const a = 2;\n');
  assert.match(merken().text, /kein Startpunkt/, 'Startdatei wird nach --merken gelöscht');

  // Ungesichert, Commit mit Code während der Kette, anderer Build (k5): kein Beleg.
  schreiben('app/a.ts', 'export const a = 3;\n');
  assert.match(check().text, /ungesicherte Änderungen \(app\/a\.ts\)/);
  git('checkout', '-q', '--', 'app/a.ts');
  assert.match(merken().text, /begann auf einem ungesicherten Stand/, 'vor dem Ende zurückgenommen');
  // Neue, nicht eingetragene Datei (W2: „git add vergessen“): Der Build sieht sie, der Commit nicht. Auch während der
  // Kette angelegt gibt es keinen Beleg.
  schreiben('app/neu.ts', 'export const neu = 1;\n');
  assert.match(check().text, /ungesicherte Änderungen \(app\/neu\.ts\)/);
  assert.match(merken().text, /begann auf einem ungesicherten Stand/);
  rmSync(path.join(arbeit, 'app/neu.ts'));
  check();
  schreiben('app/neu.ts', 'export const neu = 1;\n');
  assert.match(merken().text, /mehr als Unterlagen \(app\/neu\.ts\)/);
  rmSync(path.join(arbeit, 'app/neu.ts'));
  check();
  const zwischendurch = commit('app/b.ts', 'export const b = 1;\n');
  assert.match(merken().text, /mehr als Unterlagen \(app\/b\.ts\)/);
  check();
  assert.match(merken({ QA_DIST: '/anderer/build' }).text, /anderen Build/);
  for (const sha of [zweiter, zwischendurch]) assert.equal(beleg([sha]).exit, 1, sha);

  // Sichern während der Kette (W5): Bericht committet, STATUS.md und ein Unit-Test offen: Beleg für den Start-Commit.
  schreiben('docs/Übersicht.md', '# offen beim Start\n');
  assert.doesNotMatch(check().text, /ungesichert/, 'offene Übertrags-Pfade beim Start (Umlaut, k6)');
  git('add', '-A');
  git('commit', '-qm', 'Sichern');
  schreiben('STATUS.md', '# Stand\n');
  schreiben('tests/neu.test.mjs', '// Probe\n');
  git('add', 'tests/neu.test.mjs');
  assert.match(merken().text, new RegExp(`grün auf ${zwischendurch.slice(0, 7)} festgehalten`));
  assert.equal(beleg([zwischendurch]).exit, 0);
  git('add', '-A');
  git('commit', '-qm', 'Unterlagen');
  const doku = commit('.claude/agents/x.md', 'Anleitung\n');
  assert.match(beleg([doku]).text, /danach bis .* nur Übertrags-Pfade/);

  // Danach Code, eine Umbenennung nach docs/ (W3), ein Browser-Test oder eine .md außerhalb des obersten Ordners: neu prüfen.
  git('checkout', '-q', '-b', 'claude/umbenannt');
  git('mv', 'app/b.ts', 'docs/b.md');
  git('commit', '-qm', 'umbenannt');
  assert.equal(beleg(['HEAD']).exit, 1, 'umbenannte Code-Datei');
  for (const [datei, name] of [['app/c.ts', 'code'], ['tests/browser/x.mjs', 'browser'], ['app/notiz.md', 'md']]) {
    git('checkout', '-q', '-b', `claude/${name}`, doku);
    assert.equal(beleg([commit(datei, 'x\n')]).exit, 1, datei);
  }

  // Nebenordner (W7): Belege gelten überall, die Startdatei nur im eigenen Ordner.
  git('checkout', '-q', 'claude/x');
  const neben = path.join(basis, 'neben');
  git('worktree', 'add', '-q', '-b', 'claude/neben', neben, doku);
  assert.equal(beleg([doku], {}, neben).exit, 0, 'Beleg aus dem Hauptordner gilt im Nebenordner');
  check();
  assert.match(beleg(['--merken'], { npm_lifecycle_event: 'check' }, neben).text, /kein Startpunkt/);
  // Zwei Prüfketten nacheinander gestartet (k6): Die erste belegt den Stand der zweiten nicht, deren Startpunkt bleibt.
  assert.match(merkenFremd().text, /anderen Prüfkette/);
  assert.match(merken().text, /festgehalten/);

  // Ohne Git (k4): Hinweis, Exit 0, damit `pnpm run check` weiterläuft.
  const leer = mkdtempSync(path.join(basis, 'leer-'));
  const ohneGit = beleg(['--start'], { npm_lifecycle_event: 'check' }, leer);
  assert.equal(ohneGit.exit, 0);
  assert.match(ohneGit.text, /kein Git-Ordner/);
  assert.ok(arbeit);
});

test('beleg.mjs: Listen und Fixtures der Gegenprobe und die Haken-Proben zählen als Übertrags-Pfade, andere Fixtures nicht (Vorausdenken A2, 2; Werkzeug-PR E)', () => {
  for (const datei of ['tests/gegenproben/haken.mjs', 'tests/gegenproben/neu.mjs', 'tests/fixtures/gegenproben-kennungen.json', 'tests/fixtures/unterlagen-altberichte.json',
    'tests/haken/faelle.mjs', 'tests/haken/umfeld.mjs', 'scripts/haken-vergleich.mjs']) {
    assert.equal(uebertragbar(datei), true, datei);
  }
  // Browser-Suiten lesen Fixtures wie welt-spiel-antworten.json; andere Skripte und Unterordner bleiben außen vor.
  for (const datei of ['tests/fixtures/welt-spiel-antworten.json', 'tests/fixtures/gegenproben-kennungen.json.bak', 'tests/gegenproben/x/y.mjs', 'tests/gegenproben/x.json', 'scripts/gegenprobe.mjs', 'tests/browser/gegenproben/x.mjs',
    'tests/haken/x/y.mjs', 'tests/haken/x.json', 'tests/browser/haken/x.mjs', 'scripts/haken-vergleich.mjs.bak', 'scripts/haken-vergleich2.mjs']) {
    assert.equal(uebertragbar(datei), false, datei);
  }
});

test('beleg.mjs: grüner Pflicht-Check auf GitHub belegt genau diesen Commit', t => {
  const { git, commit, beleg, ghAufrufe } = belegUmgebung(t);
  const sha = commit('app/a.ts', 'export const a = 1;\n');
  assert.equal(beleg([sha]).exit, 1);
  assert.equal(ghAufrufe(), '', 'ohne origin keine Nachfrage');
  git('remote', 'add', 'origin', 'https://github.com/Beispiel/projekt.git');
  const gruen = beleg([sha], { WK_GH_CHECKS: GRUEN });
  assert.equal(gruen.exit, 0, gruen.text);
  assert.match(ghAufrufe(), new RegExp(`api repos/Beispiel/projekt/commits/${sha}/check-runs`));
  assert.match(beleg([sha], { WK_GH_CHECKS: laeufe(['Required quality checks', 'in_progress']) }).text, /in_progress/);
  assert.match(beleg([sha], { WK_GH_CHECKS: laeufe(['Required quality checks', 'completed', 'failure']) }).text, /failure/);
  assert.match(beleg([sha], { WK_GH_CHECKS: laeufe(['Engine-Schnellprüfung (webkit)', 'completed', 'success']) }).text, /kein „Required quality checks“/);
  assert.match(beleg([sha], { WK_GH_EXIT: '1' }).text, /GitHub antwortete nicht/);
  // Zweite Check-Suite auf derselben SHA (Handstart, W1): Der neueste fertige Pflicht-Check zählt, abgebrochene und
  // laufende werden übergangen; derselbe Commit ist derselbe Code. Echter Fall 81a1f9d (Schlussprüfung, V4): der grüne
  // Lauf ist der ältere, der neuere abgebrochen. Ein neuerer roter Lauf hebt einen älteren grünen auf (Nachprüfung, N2).
  const pflicht = (...folge) => laeufe(...folge.map(([status, ergebnis, id]) => ['Required quality checks', status, ergebnis, id]));
  for (const [folge, name] of [
    [[['completed', 'cancelled', 4], ['completed', 'success', 9]], 'älterer abgebrochen, neuerer grün'],
    [[['completed', 'success', 4], ['completed', 'cancelled', 9]], 'älterer grün, neuerer abgebrochen (81a1f9d)'],
    [[['completed', 'success', 4], ['in_progress', null, 9]], 'älterer grün, neuerer läuft noch'],
  ]) assert.equal(beleg([sha], { WK_GH_CHECKS: pflicht(...folge) }).exit, 0, name);
  const nurRot = beleg([sha], { WK_GH_CHECKS: pflicht(['completed', 'failure', 4], ['completed', 'cancelled', 9]) });
  assert.equal(nurRot.exit, 1, 'kein grüner Lauf');
  assert.match(nurRot.text, /completed, cancelled/, 'Grund nennt den neuesten Lauf');
  assert.equal(beleg([sha], { WK_GH_CHECKS: pflicht(['completed', 'success', 4], ['completed', 'failure', 9]) }).exit, 1, 'älterer grün, neuerer rot');
});

test('Beleg-Wächter: Merge und Auto-Merge nur bei grünen Läufen, Vollprüfung nur mit Beleg', async t => {
  const { git, commit, merken, check, waechter: waechterRoh, ghAufrufe } = belegUmgebung(t);
  // Merge und Auto-Merge fragen den PR (Basis und Kopf für den Platzhalter, Werkzeug-PR A4); hier bringt er keinen.
  const B = commit('app/basis.ts', 'export const basis = 1;\n');
  const S = commit('app/a.ts', 'export const a = 1;\n');
  const pr = JSON.stringify({ head: { sha: S, ref: 'claude/x' }, base: { sha: B, ref: 'test-live' } });
  const waechter = (befehl, extra = {}) => waechterRoh(befehl, { WK_GH_PR: pr, ...extra });
  const rot = laeufe(['Required quality checks', 'completed', 'success'], ['Engine-Schnellprüfung (webkit)', 'completed', 'failure']);
  const merge = `gh api -X PUT ${R}/pulls/7/merge -f merge_method=merge -f sha=${S}`;

  // Merge: alle Schreibweisen werden erkannt (W2) und bei rotem Lauf angehalten.
  for (const befehl of [
    merge, `gh api --method=PUT ${R}/pulls/7/merge -f sha=${S}`, `gh api -XPUT ${R}/pulls/7/merge -fsha=${S}`,
    `gh api -X=PUT ${R}/pulls/7/merge -f=sha=${S}`, `gh api -X put ${R}/pulls/7/merge -f sha=${S}`,
    `gh api -X PUT https://api.github.com/${R}/pulls/7/merge -f sha=${S}`, `gh api -X PUT /${R}/pulls/7/merge/ -f sha=${S}`,
    `gh api -X PUT "${R}/pulls/7/merge?x=1" -f sha=${S}`, `gh api ${R}/pulls/7/merge -X PUT --raw-field sha=${S}`,
    `bash -c "${merge}"`, `${merge} 2>&1 | tail -2`, `cd /tmp && ${merge}`,
    // Gebündelte Kurzschalter und Schalter vor dem Unterbefehl, wie gh 2.89 sie annimmt (Code-Prüfung, W3).
    `gh api -iXPUT ${R}/pulls/7/merge -f sha=${S}`, `gh api -iX PUT ${R}/pulls/7/merge -if sha=${S}`,
    `gh -X PUT api ${R}/pulls/7/merge -f sha=${S}`, `gh -i api -X PUT ${R}/pulls/7/merge -f sha=${S}`,
    `gh --hostname=github.com api -X PUT ${R}/pulls/7/merge -f sha=${S}`, `gh api -X PUT -f sha=${S} -- ${R}/pulls/7/merge`,
    // Anführungszeichen und Rückstrich im Programmnamen, %-Kodierung im Endpunkt (k1, k2).
    `g''h api -X PUT ${R}/pulls/7/merge -f sha=${S}`, `g\\h api -X PUT ${R}/pulls/7/merge -f sha=${S}`,
    `gh api -X PUT ${R}/pulls/7/%6Derge -f sha=${S}`, `gh api -X PUT ${R}/pulls/7/merg%65 -f sha=${S}`,
    // Schalterwert, der wie ein Unterbefehl heißt (Schlussprüfung, K1): gh 2.89 sendet hier PUT …/merge.
    `gh -t api api -X PUT ${R}/pulls/7/merge -f sha=${S}`, `gh --jq pr api -X PUT ${R}/pulls/7/merge -f sha=${S}`,
    `gh -q status api -X PUT ${R}/pulls/7/merge -f sha=${S}`,
    // Programm aus einer Variablen mit festem Wert oder aus which: befehl-teile.mjs löst es auf (Werkzeug-PR E, Schritt 3).
    `G=gh; $G api -X PUT ${R}/pulls/7/merge -f sha=${S}`, `$(command -v gh) api -X PUT ${R}/pulls/7/merge -f sha=${S}`,
  ]) {
    const { exit, text } = await waechter(befehl, { WK_GH_CHECKS: rot });
    assert.equal(exit, 2, `rot angehalten: ${befehl}`);
    assert.match(text, /Vor dem Merge von PR #7: .*rot: „Engine-Schnellprüfung \(webkit\)“ \(failure\)/, befehl);
    assert.equal((await waechter(befehl, { WK_GH_CHECKS: GRUEN })).exit, 0, `grün frei: ${befehl}`);
  }
  assert.match((await waechter(merge, { WK_GH_CHECKS: laeufe(['Required quality checks', 'completed', 'success'], ['Engine-Schnellprüfung (webkit)', 'in_progress']) })).text, /läuft .*noch: „Engine-Schnellprüfung \(webkit\)“/);
  assert.match((await waechter(merge)).text, /noch keine Läufe/);
  assert.match((await waechter(merge, { WK_GH_EXIT: '1' })).text, /nicht nachfragen/);
  assert.match((await waechter(`gh api -X PUT ${R}/pulls/7/merge -f merge_method=merge`)).text, /„-f sha=<volle SHA des PR-Kopfs>“ fehlt/);
  assert.match((await waechter(`gh api -X PUT ${R}/pulls/7/merge -f sha=${S.slice(0, 7)}`)).text, /keine ausgeschriebene volle SHA/);
  // Erst zur Laufzeit bekannt (k2) und andere Wege: streng angehalten.
  for (const befehl of [
    `gh api -X PUT ${R}/pulls/7/merge -f sha=$SHA`, `gh api -X PUT ${R}/pulls/7/merge -f sha=$(git rev-parse HEAD)`,
    `gh api -X PUT repos/$R/pulls/7/merge -f sha=${S}`, `gh api -X PUT ${R}/pulls/$N/merge -f sha=${S}`, `gh api -X $M ${R}/pulls/7/merge -f sha=${S}`,
    'gh pr merge 7 --merge', `gh api graphql -f query='mutation { mergePullRequest(input: {pullRequestId: "x"}) { clientMutationId } }'`,
    // Werkzeug-PR E, Schritt 3c: alias, Shell-Eingabe, Skripte anderer Sprachen (streng).
    'alias g=gh\ng pr merge 7', `bash <<< 'gh pr merge 7'`, `python3 -c "import os; os.system('gh pr merge 7')"`,
    `node -e "require('child_process').execSync('gh workflow run quality.yml')"`,
    // Code-Prüfung W3, k1, k2 und Idee 1 (Positivliste): Unterbefehl hinter Schaltern, Programm oder Endpunkt erst zur
    // Laufzeit, unbekannte Schalter, unbekannte Formen mit merge, --input, Platzhalter, kaputte %-Kodierung.
    'gh pr -R Beispiel/projekt merge 7', 'gh workflow -R Beispiel/projekt run quality.yml --ref claude/x',
    `M=merge; gh api -X PUT ${R}/pulls/7/$M -f sha=${S}`, `$G api -X PUT ${R}/pulls/7/merge -f sha=${S}`, `g$H api -X PUT ${R}/pulls/7/merge -f sha=${S}`,
    `gh api -X PUT ${R}/pulls/7/merge --unbekannt -f sha=${S}`, `gh api -X PUT ${R}/pulls/7/merge -zf sha=${S}`,
    `gh api -X POST ${R}/merges -f base=test-live -f head=claude/x`, `gh api -X PUT ${R}/pulls/7/MERGE -f sha=${S}`,
    `gh api -X PUT ${R}/pulls/7/merge --input body.json -f sha=${S}`, `gh api -X PUT repos/{owner}/{repo}/pulls/7/merge -f sha=${S}`,
    `gh api -X PUT ${R}/pulls/7/merge%ZZ -f sha=${S}`, `gh api -X PUT ${R}/pulls/x/merge -f sha=${S}`,
    'gh api graphql -F query=@/tmp/abfrage.graphql',
  ]) assert.equal((await waechter(befehl, { WK_GH_CHECKS: GRUEN })).exit, 2, `angehalten: ${befehl}`);
  // Zweite Check-Suite auf derselben SHA (W1): Ein älterer abgebrochener Lauf sperrt nicht, ein neuerer roter schon.
  const zweiSuiten = (alt, neu) => laeufe(['Required quality checks', 'completed', alt, 3], ['Engine-Schnellprüfung (webkit)', 'completed', 'success', 4], ['Required quality checks', 'completed', neu, 8], ...VOLL_GRUEN.map(lauf => [...lauf, 20]));
  assert.equal((await waechter(merge, { WK_GH_CHECKS: zweiSuiten('cancelled', 'success') })).exit, 0, 'älterer Lauf abgebrochen, neuerer grün');
  assert.match((await waechter(merge, { WK_GH_CHECKS: zweiSuiten('success', 'failure') })).text, /rot: „Required quality checks“ \(failure\)/);
  // Engine-Schnellprüfung noch nicht begonnen (Schlussprüfung, K6): Merge hält an, auch wenn der Pflicht-Check grün ist.
  assert.match((await waechter(merge, { WK_GH_CHECKS: laeufe(['Required quality checks', 'completed', 'success']) })).text, /„Engine-Schnellprüfung“ auf GitHub noch nicht begonnen/);
  // curl und wget an GitHub mit merge oder dispatch (Schlussprüfung, V1): der Proxy meldet curl selbst an.
  for (const befehl of [
    `curl -X PUT https://api.github.com/${R}/pulls/7/merge -d '{"sha":"${S}"}'`,
    `curl -s -X POST https://api.github.com/${R}/actions/workflows/quality.yml/dispatches -d '{"ref":"claude/x"}'`,
    `wget --method=PUT https://api.github.com/${R}/pulls/7/merge`, `curl -X PUT "https://api.github.com/${R}/pulls/7/%6Derge"`,
    // Adresse in einer Variable (Nachprüfung, N1).
    `U=https://api.github.com/${R}/pulls/7/merge; curl -X PUT $U -d '{"sha":"${S}"}'`,
    `API=https://api.github.com; curl -X PUT "$API/${R}/pulls/7/merge"`,
  ]) assert.match((await waechter(befehl, { WK_GH_CHECKS: GRUEN })).text, /GitHub nur über gh api/, befehl);

  // Auto-Merge: jede Methode außer GET und DELETE; der Pflicht-Check darf noch laufen, alles andere muss grün sein.
  const pflichtLaeuft = laeufe(['Required quality checks', 'in_progress'], ['Engine-Schnellprüfung (firefox)', 'completed', 'success'], ['Engine-Schnellprüfung (webkit)', 'completed', 'success'], ...VOLL_GRUEN);
  for (const methode of ['PUT', 'POST', 'PATCH']) {
    const auto = `gh api -X ${methode} ${R}/pulls/7/ccr/auto_merge -f merge_method=merge`;
    assert.equal((await waechter(auto, { WK_GH_PR: pr, WK_GH_CHECKS: pflichtLaeuft })).exit, 0, `${methode}: Pflicht-Check läuft noch`);
    const offen = await waechter(auto, { WK_GH_PR: pr, WK_GH_CHECKS: laeufe(['Required quality checks', 'in_progress'], ['Engine-Schnellprüfung (webkit)', 'queued']) });
    assert.equal(offen.exit, 2, methode);
    assert.match(offen.text, /Vor dem Einschalten von Auto-Merge für PR #7: .*noch: „Engine-Schnellprüfung \(webkit\)“/);
  }
  assert.equal((await waechter(`gh api -X PUT ${R}/pulls/7/ccr/auto_merge`, { WK_GH_PR: pr, WK_GH_CHECKS: laeufe(['Required quality checks', 'completed', 'failure']) })).exit, 2, 'Pflicht-Check rot');
  assert.match((await waechter(`gh api -X PUT ${R}/pulls/7/ccr/auto_merge`, { WK_GH_PR: '{}' })).text, /keinen Kopf/);
  assert.equal((await waechter(`gh -i api -iXPOST ${R}/pulls/7/ccr/auto_merge`, { WK_GH_PR: pr, WK_GH_CHECKS: laeufe(['Engine-Schnellprüfung (webkit)', 'queued']) })).exit, 2, 'gebündelt (W3)');
  const nurPflicht = await waechter(`gh api -X PUT ${R}/pulls/7/ccr/auto_merge`, { WK_GH_PR: pr, WK_GH_CHECKS: laeufe(['Required quality checks', 'in_progress']) });
  assert.equal(nurPflicht.exit, 2, 'nur der Pflicht-Check steht da (K6)');
  assert.match(nurPflicht.text, /noch nicht begonnen/);
  // Gemergt wird nur nach test-live; ein PR nach main hält an, auch wenn alles grün ist (Code-Prüfung E, Paket B, S1).
  const nachMain = JSON.stringify({ head: { sha: S, ref: 'claude/x' }, base: { sha: B, ref: 'main' } });
  assert.match((await waechter(merge, { WK_GH_PR: nachMain, WK_GH_CHECKS: GRUEN })).text, /Der PR geht nach „main“/);
  assert.match((await waechter(`gh api -X PUT ${R}/pulls/7/ccr/auto_merge`, { WK_GH_PR: nachMain, WK_GH_CHECKS: pflichtLaeuft })).text, /Der PR geht nach „main“/);
  assert.equal((await waechter(merge, { WK_GH_CHECKS: GRUEN })).exit, 0, 'nach test-live frei');
  // Titel mit Zustand (später Fund PR #151: „(Entwurf)“ blieb nach ready_for_review stehen und wurde zum Text des
  // Merge-Commits). Merge und Auto-Merge halten an; ein Entwurf als Inhalt im Titel bleibt frei.
  const mitTitel = title => JSON.stringify({ title, head: { sha: S, ref: 'claude/x' }, base: { sha: B, ref: 'test-live' } });
  const auto = `gh api -X PUT ${R}/pulls/7/ccr/auto_merge -f merge_method=merge`;
  for (const [title, teil] of [
    ['Werkzeug-PR W: Stilvergleich (Entwurf)', '(Entwurf)'], ['Hülle 3a: Kopf (Zwischenstand, Tests rot) ', '(Zwischenstand, Tests rot)'],
    ['WIP: Hülle 3a', 'WIP'], ['[Draft] Hülle 3a', '[Draft]'], ['Nachführung zu PR #NNN', '#NNN'], ['Hülle 3a (wip)', '(wip)'],
    ['Hülle 3a (Entwurf, CI läuft)', '(Entwurf, CI läuft)'], ['Entwurf: Hülle 3a', 'Entwurf:'], ['[Entwurf] Hülle 3a', '[Entwurf]'],
    ['Draft: Hülle 3a', 'Draft'], ['Hülle 3a (Draft)', '(Draft)'], ['WIP', 'WIP'],
  ]) {
    const halt = await waechter(merge, { WK_GH_PR: mitTitel(title), WK_GH_CHECKS: GRUEN });
    assert.equal(halt.exit, 2, `Merge: ${title}`);
    assert.ok(halt.text.includes(`Vor dem Merge von PR #7: Der Titel „${title}“ enthält „${teil}“`), `${title}: ${halt.text}`);
    assert.match(halt.text, /Text des Merge-Commits.*gh api -X PATCH repos\/Beispiel\/projekt\/pulls\/7 -F title=@<datei>/);
    assert.match(halt.text, teil === '#NNN' ? /Der Platzhalter gehört durch die echte PR-Nummer ersetzt/ : /Den Zustand zeigt GitHub selbst/);
    const autoHalt = await waechter(auto, { WK_GH_PR: mitTitel(title), WK_GH_CHECKS: pflichtLaeuft });
    assert.equal(autoHalt.exit, 2, `Auto-Merge: ${title}`);
    assert.match(autoHalt.text, /Vor dem Einschalten von Auto-Merge für PR #7: Der Titel/);
  }
  for (const title of ['Werkzeug-PR W: Stilvergleich', 'Bauplan-Entwurf für die Hülle', 'Entwurf „Kniffliger spielen“', 'Zwischenstand der Hülle sichern', 'Drafts aufräumen (Entwurf fertig) und weiter', 'Bauplan (Entwurf) für 3b2 abgelegt',
    'Regel gegen WIP im Titel', 'Bauplan für die Hülle (Entwurf für 3b2)', 'Beleg-Wächter hält `#NNN` im Titel an',
    'Draft-PRs gleich nach dem ersten Commit öffnen', 'WIP-Grenze für Helfer']) {
    assert.equal((await waechter(merge, { WK_GH_PR: mitTitel(title), WK_GH_CHECKS: GRUEN })).exit, 0, `Merge frei: ${title}`);
    assert.equal((await waechter(auto, { WK_GH_PR: mitTitel(title), WK_GH_CHECKS: pflichtLaeuft })).exit, 0, `Auto-Merge frei: ${title}`);
  }

  // Vollprüfung von Hand: gepushter Stand von GitHub, Beleg lokal oder grüner Pflicht-Check.
  const branch = JSON.stringify({ commit: { sha: S } });
  const voll = `gh api -X POST ${R}/actions/workflows/quality.yml/dispatches -f ref=claude/x`;
  const ohne = await waechter(voll, { WK_GH_BRANCH: branch });
  assert.equal(ohne.exit, 2);
  assert.match(ohne.text, /Vor der Vollprüfung auf claude\/x: Für .* keine grüne Prüfkette belegt/);
  assert.match(ghAufrufe(), /api repos\/Beispiel\/projekt\/branches\/claude\/x/);
  assert.equal((await waechter(voll, { WK_GH_BRANCH: branch, WK_GH_CHECKS: GRUEN })).exit, 0, 'grüner Pflicht-Check auf GitHub');
  for (const befehl of [`gh api ${R}/actions/workflows/12345/dispatches -f ref=refs/heads/claude/x`, `gh api ${R}/actions/workflows/quality.yml/dispatches --raw-field ref=claude/x`]) {
    assert.equal((await waechter(befehl, { WK_GH_BRANCH: branch })).exit, 2, befehl);
  }
  for (const befehl of [`gh api -X POST ${R}/actions/workflows/quality.yml/dispatches --input body.json`, `gh api ${R}/actions/workflows/quality.yml/dispatches --input body.json`]) {
    assert.match((await waechter(`${befehl} -f ref=claude/x`)).text, /mit --input kann ich nicht prüfen/, `--input heißt POST, der Inhalt steht in der Datei: ${befehl}`);
  }
  for (const befehl of [`gh api -iXPOST ${R}/actions/workflows/quality.yml/dispatches -f ref=claude/x`, `gh api ${R}/actions/workflows/quality.yml/dispatches -if ref=claude/x`]) {
    assert.match((await waechter(befehl, { WK_GH_BRANCH: branch })).text, /keine grüne Prüfkette belegt/, `gebündelt (W3): ${befehl}`);
  }
  for (const ref of ['$B', '{branch}']) {
    assert.match((await waechter(`gh api -X POST ${R}/actions/workflows/quality.yml/dispatches -f ref=${ref}`)).text, /erst zur Laufzeit/, ref);
  }
  assert.equal((await waechter('gh workflow run quality.yml --ref claude/x')).exit, 2);
  assert.match((await waechter(voll, { WK_GH_EXIT: '1' })).text, /nicht nachfragen/);
  check({});
  merken({});
  assert.equal((await waechter(voll, { WK_GH_BRANCH: branch })).exit, 0, 'lokaler Beleg');
  // Lokal weiter als gepusht (k3): erst pushen, auch wenn der lokale Stand belegt ist.
  commit('app/b.ts', 'export const b = 1;\n');
  check({});
  merken({});
  assert.match((await waechter(voll, { WK_GH_BRANCH: branch })).text, /Erst pushen/);
  assert.equal((await waechter(`gh api -X POST ${R}/actions/workflows/quality.yml/dispatches -f ref=claude/anders`, { WK_GH_BRANCH: branch })).exit, 0, 'anderer Branch mit belegtem Stand');
  assert.ok(git);
});

// Werkzeug-PR „Vollprüfung als Pflicht“ (Vorausdenken PR #153, 9.2): Merge und Auto-Merge verlangen für jede Gruppe aus
// tests/browser/shards.mjs einen grünen Lauf „Vollprüfung (<Browser> <Gruppe>)“ auf dem Kopf oder auf einem früheren
// Handstart, dessen Stand sich vom Kopf nur in Übertrags-Pfaden unterscheidet. Frei bleibt ein PR, der nur
// Übertrags-Pfade ändert.
test('Beleg-Wächter: Merge und Auto-Merge verlangen eine grüne Vollprüfung, außer bei reinen Unterlagen', async t => {
  const { git, schreiben, commit, waechter: waechterRoh, ghAufrufe } = belegUmgebung(t);
  const B = commit('app/basis.ts', 'export const basis = 1;\n');
  const S = commit('app/a.ts', 'export const a = 1;\n');
  const pr = kopf => JSON.stringify({ head: { sha: kopf, ref: 'claude/x' }, base: { sha: B, ref: 'test-live' } });
  const merge = kopf => `gh api -X PUT ${R}/pulls/7/merge -f merge_method=merge -f sha=${kopf}`;
  const auto = `gh api -X PUT ${R}/pulls/7/ccr/auto_merge -f merge_method=merge`;
  const beide = async (kopf, extra) => [await waechterRoh(merge(kopf), { WK_GH_PR: pr(kopf), ...extra }), await waechterRoh(auto, { WK_GH_PR: pr(kopf), ...extra })];
  const pflichtLaeuft = (...voll) => laeufe(['Required quality checks', 'in_progress'], ...OHNE_VOLL.slice(1), ...voll);
  const ohne = laeufe(...OHNE_VOLL);

  // Kopf mit App-Änderung: ohne Vollprüfung angehalten, mit allen sieben Gruppen frei.
  for (const halt of await beide(S, { WK_GH_CHECKS: ohne })) {
    assert.equal(halt.exit, 2, halt.text);
    assert.match(halt.text, /: Für [0-9a-f]{7} ist die Vollprüfung nicht grün belegt \(fehlt: Vollprüfung \(chromium reisen\), Vollprüfung \(chromium kern\), .*Vollprüfung \(webkit rest\)\)\. Der PR ändert mehr als Übertrags-Pfade \(app\/a\.ts\)\. Bitte von Hand starten und abwarten \(Kurzbefehl \/pr, Schritt 5\)/);
  }
  assert.equal((await waechterRoh(merge(S), { WK_GH_PR: pr(S), WK_GH_CHECKS: GRUEN })).exit, 0, 'Merge: alle Gruppen grün');
  assert.equal((await waechterRoh(auto, { WK_GH_PR: pr(S), WK_GH_CHECKS: pflichtLaeuft(...VOLL_GRUEN) })).exit, 0, 'Auto-Merge: alle Gruppen grün, Pflicht-Check läuft');
  // Eine Gruppe fehlt, ist übersprungen, rot oder läuft noch.
  const ohneGruppe = VOLL_GRUEN.filter(([name]) => name !== 'Vollprüfung (webkit rest)');
  for (const [anders, muster] of [
    [[], /fehlt: Vollprüfung \(webkit rest\)\)/],
    [[['Vollprüfung (webkit rest)', 'completed', 'skipped']], /fehlt: Vollprüfung \(webkit rest\)\)/],
    [[['Vollprüfung (webkit rest)', 'completed', 'failure']], /rot: „Vollprüfung \(webkit rest\)“ \(failure\)/],
    [[['Vollprüfung (webkit rest)', 'completed', 'cancelled']], /rot: „Vollprüfung \(webkit rest\)“ \(cancelled\)/],
    [[['Vollprüfung (webkit rest)', 'in_progress']], /noch: „Vollprüfung \(webkit rest\)“/],
  ]) {
    const merged = await waechterRoh(merge(S), { WK_GH_PR: pr(S), WK_GH_CHECKS: laeufe(...OHNE_VOLL, ...ohneGruppe, ...anders) });
    assert.equal(merged.exit, 2, merged.text);
    assert.match(merged.text, muster);
    const autoHalt = await waechterRoh(auto, { WK_GH_PR: pr(S), WK_GH_CHECKS: pflichtLaeuft(...ohneGruppe, ...anders) });
    assert.equal(autoHalt.exit, 2, autoHalt.text);
    assert.match(autoHalt.text, muster);
  }

  // Nur Übertrags-Pfade gegenüber der Basis: frei ohne Vollprüfung, ohne Frage nach Handstarten.
  const vorDoku = ghAufrufe().length;
  git('checkout', '-q', '-b', 'claude/doku', B);
  schreiben('docs/entwurf/bericht.md', '# Bericht\n');
  schreiben('.claude/agents/helfer.md', 'Anleitung\n');
  schreiben('tests/neu.test.mjs', '// Probe\n');
  const D = commit('STATUS.md', '# Stand\n');
  for (const frei of await beide(D, { WK_GH_CHECKS: ohne })) assert.equal(frei.exit, 0, `nur Unterlagen: ${frei.text}`);
  assert.doesNotMatch(ghAufrufe().slice(vorDoku), /\/runs\?/, 'reine Unterlagen: keine Frage nach Handstarten');
  // Die Basis ist inzwischen weiter (test-live bekam App-Code): Verglichen wird ab dem gemeinsamen Vorfahren, der
  // Unterlagen-PR bleibt frei.
  git('checkout', '-q', '-b', 'test-live-weiter', B);
  const B2 = commit('app/weiter.ts', 'export const w = 1;\n');
  const weiter = JSON.stringify({ head: { sha: D, ref: 'claude/doku' }, base: { sha: B2, ref: 'test-live' } });
  assert.equal((await waechterRoh(merge(D), { WK_GH_PR: weiter, WK_GH_CHECKS: ohne })).exit, 0, 'Basis weiter, PR nur Unterlagen');
  // Dazu eine Datei, die kein Übertrags-Pfad ist (scripts/, tests/browser/, .github/): angehalten.
  for (const datei of ['scripts/neu.mjs', 'tests/browser/neu.mjs', '.github/workflows/neu.yml', 'package.json']) {
    git('checkout', '-q', D);
    const M = commit(datei, '// neu\n');
    const halt = await waechterRoh(merge(M), { WK_GH_PR: pr(M), WK_GH_CHECKS: ohne });
    assert.equal(halt.exit, 2, datei);
    assert.ok(halt.text.includes(`Der PR ändert mehr als Übertrags-Pfade (${datei})`), `${datei}: ${halt.text}`);
  }

  // Vorgänger: grüne Vollprüfung auf S (Handstart auf claude/x), danach nur Unterlagen: frei.
  git('checkout', '-q', S);
  const Ka = commit('docs/a.md', 'a\n');
  const Kb = commit('tests/b.test.mjs', '// b\n');
  schreiben('CHANGELOG.md', '# CHANGELOG\n');
  const K = commit('docs/nachtrag.md', 'Nachtrag\n');
  const start = (sha, id, conclusion = 'success', status = 'completed') => ({ id, head_sha: sha, head_branch: 'claude/x', event: 'workflow_dispatch', status, conclusion });
  const runs = (...liste) => JSON.stringify({ total_count: liste.length, workflow_runs: liste });
  const vorher = { [`WK_GH_CHECKS_${S}`]: GRUEN, WK_GH_CHECKS: ohne };
  for (const frei of await beide(K, { ...vorher, WK_GH_RUNS: runs(start(S, 40)) })) assert.equal(frei.exit, 0, `Vorgänger S, danach nur Unterlagen: ${frei.text}`);
  assert.match(ghAufrufe(), /api repos\/Beispiel\/projekt\/actions\/workflows\/quality\.yml\/runs\?event=workflow_dispatch&branch=claude%2Fx&status=success&per_page=20/);
  // Der Handstart war rot, abgebrochen oder läuft noch; oder seine Läufe zeigen keine grüne Vollprüfung: angehalten.
  for (const [lauf, extra, muster] of [
    [start(S, 41, 'failure'), {}, /ist die Vollprüfung nicht grün belegt/],
    [start(S, 42, null, 'in_progress'), {}, /ist die Vollprüfung nicht grün belegt/],
    [start(S, 43), { [`WK_GH_CHECKS_${S}`]: ohne }, /ältere Handstarte: auf [0-9a-f]{7} fehlt: Vollprüfung \(chromium reisen\)/],
  ]) {
    const halt = await waechterRoh(merge(K), { WK_GH_PR: pr(K), ...vorher, WK_GH_RUNS: runs(lauf), ...extra });
    assert.equal(halt.exit, 2, halt.text);
    assert.match(halt.text, muster);
  }
  // Nach dem Vorgänger kommt eine App-Änderung: angehalten, mit Hinweis.
  const K2 = commit('app/c.ts', 'export const c = 1;\n');
  const nachApp = await waechterRoh(merge(K2), { WK_GH_PR: pr(K2), ...vorher, WK_GH_RUNS: runs(start(S, 40)) });
  assert.equal(nachApp.exit, 2, nachApp.text);
  assert.match(nachApp.text, new RegExp(`ältere Handstarte: ${S.slice(0, 7)} unterscheidet sich vom Kopf in mehr als Übertrags-Pfaden \\(app/c\\.ts\\)`));
  // Verglichen werden die Stände, nicht die Abstammung: Ein grüner Handstart auf einem Seitenzweig mit demselben Code
  // zählt; einer mit anderem Code (oder dessen Stand hier fehlt) nicht.
  git('checkout', '-q', '-b', 'claude/seite', S);
  const X = commit('docs/anders.md', 'anders\n');
  assert.equal((await waechterRoh(merge(K), { WK_GH_PR: pr(K), [`WK_GH_CHECKS_${X}`]: GRUEN, WK_GH_CHECKS: ohne, WK_GH_RUNS: runs(start(X, 45)) })).exit, 0, 'kein Vorfahre, aber derselbe Code');
  git('checkout', '-q', '-b', 'claude/neben', B);
  const N = commit('app/neben.ts', 'export const n = 1;\n');
  const fremd = await waechterRoh(merge(K), { WK_GH_PR: pr(K), [`WK_GH_CHECKS_${N}`]: GRUEN, WK_GH_CHECKS: ohne, WK_GH_RUNS: runs(start(N, 50)) });
  assert.equal(fremd.exit, 2, 'anderer Code');
  assert.match(fremd.text, new RegExp(`${N.slice(0, 7)} unterscheidet sich vom Kopf in mehr als Übertrags-Pfaden \\(app/a\\.ts, app/neben\\.ts\\)`));
  const weg = 'f'.repeat(40);
  const fehlt = await waechterRoh(merge(K), { WK_GH_PR: pr(K), [`WK_GH_CHECKS_${weg}`]: GRUEN, WK_GH_CHECKS: ohne, WK_GH_RUNS: runs(start(weg, 51)) });
  assert.equal(fehlt.exit, 2, 'Stand fehlt lokal');
  assert.match(fehlt.text, /ffffff fehlt hier \(git fetch origin claude\/x\)/);
  // Der neueste passende Vorgänger zählt, auch wenn ein älterer fehlt; höchstens zwei werden an ihren Läufen geprüft.
  assert.equal((await waechterRoh(merge(K), { WK_GH_PR: pr(K), ...vorher, WK_GH_RUNS: runs(start(weg, 30), start(S, 60)) })).exit, 0, 'neuester zuerst');
  assert.equal((await waechterRoh(merge(K), { WK_GH_PR: pr(K), ...vorher, WK_GH_RUNS: runs(start(weg, 70), start(S, 60)) })).exit, 0, 'der neueste fehlt hier, ein älterer passt');
  const ueberzaehlt = await waechterRoh(merge(K), { WK_GH_PR: pr(K), ...vorher, WK_GH_RUNS: runs(start(S, 10), start(K, 70), start(B, 69), start(K, 68)) });
  assert.equal(ueberzaehlt.exit, 0, `Kopf selbst, Doppelte und Stände mit anderem App-Code zählen nicht mit: ${ueberzaehlt.text}`);
  const leer = { [`WK_GH_CHECKS_${Ka}`]: ohne, [`WK_GH_CHECKS_${Kb}`]: ohne };
  const zuViele = await waechterRoh(merge(K), { WK_GH_PR: pr(K), ...vorher, ...leer, WK_GH_RUNS: runs(start(S, 10), start(Ka, 11), start(Kb, 12)) });
  assert.equal(zuViele.exit, 2, 'der dritte Vorgänger wird nicht mehr gefragt');
  assert.match(zuViele.text, new RegExp(`auf ${Kb.slice(0, 7)} fehlt: .*; auf ${Ka.slice(0, 7)} fehlt: `));
  assert.equal((await waechterRoh(merge(K), { WK_GH_PR: pr(K), ...vorher, ...leer, WK_GH_RUNS: runs(start(S, 12), start(Ka, 11), start(Kb, 10)) })).exit, 0, 'S als neuester');
  // Handstarte nicht abfragbar: angehalten.
  const kaputt = await waechterRoh(merge(K), { WK_GH_PR: pr(K), WK_GH_CHECKS: ohne, WK_GH_RUNS: 'kein json' });
  assert.match(kaputt.text, /Handstarte der Vollprüfung auf claude\/x konnte ich bei GitHub nicht nachfragen/);
});

// Gesamtfrist (Kopfkommentar des Beleg-Wächters): Jeder Aufruf bekommt höchstens die Restzeit. Ein hängendes gh hält an,
// bevor die 120 s des Hakens um sind; WK_BELEG_FRIST_MS verkürzt die Frist für den Test, verlängern kann sie nicht.
test('Beleg-Wächter: Gesamtfrist begrenzt jeden Aufruf an GitHub', async t => {
  const { commit, waechter } = belegUmgebung(t);
  const S = commit('app/a.ts', 'export const a = 1;\n');
  const anfang = Date.now();
  const halt = await waechter(`gh api -X PUT ${R}/pulls/7/merge -f sha=${S}`, { WK_GH_SCHLAF: '5', WK_BELEG_FRIST_MS: '600' });
  const dauer = Date.now() - anfang;
  assert.equal(halt.exit, 2, halt.text);
  assert.match(halt.text, /Den PR konnte ich bei GitHub nicht nachfragen/);
  assert.ok(dauer < 3000, `angehalten nach ${dauer} ms statt nach 5 s`);
});

// Die beiden Grenzen der Gesamtfrist ohne Warten (Code-Prüfung PR #158, K1): Über den ganzen Haken bräuchte der Test
// über 100 s oder hinge an einer Millisekunde.
test('Beleg-Wächter: Gesamtfrist nur kürzer, bei null Restzeit angehalten', () => {
  assert.equal(gesamtfrist({}), 100_000);
  assert.equal(gesamtfrist({ WK_BELEG_FRIST_MS: '600' }), 600);
  assert.equal(gesamtfrist({ WK_BELEG_FRIST_MS: '999999' }), 100_000, 'verlängern geht nicht');
  assert.equal(gesamtfrist({ WK_BELEG_FRIST_MS: 'viel' }), 100_000);
  assert.equal(fristBis(100_000, 15_000, 0), 15_000);
  assert.equal(fristBis(1000, 15_000, 400), 600);
  for (const jetzt of [1000, 1001]) assert.throws(() => fristBis(1000, 15_000, jetzt), /braucht länger als 100 s/, `Restzeit ${1000 - jetzt} ms`);
});

// Werkzeug-PR A4 (BACKLOG, Platzhalter für die PR-Nummer): In CHANGELOG, STATUS und BACKLOG steht `PR #NNN`, solange es
// den PR nicht gibt. Merge und Auto-Merge halten an, solange der PR eine neue Zeile damit bringt. Gelesen wird lokal mit
// git diff <basis>...<kopf>, nicht aus `patch` der API (30 Dateien je Seite, bei langen Zeilen fehlt `patch` ganz).
test('Beleg-Wächter: Platzhalter #NNN in einer neuen Zeile von CHANGELOG, STATUS oder BACKLOG hält Merge und Auto-Merge an', async t => {
  const { arbeit, git, schreiben, commit, waechter: waechterRoh } = belegUmgebung(t);
  schreiben('CHANGELOG.md', '# CHANGELOG\n');
  schreiben('BACKLOG.md', '# BACKLOG\n');
  const statusAlt = '# Stand\n\nAlt: PR #NNN (schon in der Basis)\n';
  const B = commit('STATUS.md', statusAlt);
  const pruefe = (kopf, basis = B, befehl = `gh api -X PUT ${R}/pulls/7/merge -f merge_method=merge -f sha=${kopf}`, cwd = arbeit) => waechterRoh(befehl, {
    WK_GH_CHECKS: GRUEN, WK_GH_PR: JSON.stringify({ head: { sha: kopf, ref: 'claude/x' }, base: { sha: basis, ref: 'test-live' } }),
  }, cwd);
  const frei = async (kopf, grund, basis) => { const { exit, text } = await pruefe(kopf, basis); assert.equal(exit, 0, `${grund}: ${text}`); };

  await frei(commit('app/a.ts', 'export const a = 1;\n'), 'Zeile mit #NNN stand schon in der Basis');
  const neu = commit('STATUS.md', `${statusAlt}Neu: PR #NNN\n`);
  const halt = await pruefe(neu);
  assert.equal(halt.exit, 2, 'neue Zeile in STATUS.md');
  assert.match(halt.text, /Vor dem Merge von PR #7: .*STATUS\.md, Zeile 4: „Neu: PR #NNN“/);
  assert.match(halt.text, /echte Nummer/);
  // Aus einem Unterordner (ein `cd docs/entwurf` bleibt im Chat stehen) gilt derselbe Vergleich ab der Wurzel
  // (Schlussprüfung A2, V1: vorher war er dort leer, Merge und Auto-Merge gingen durch).
  mkdirSync(path.join(arbeit, 'docs', 'entwurf'), { recursive: true });
  for (const ordner of ['docs', path.join('docs', 'entwurf')]) {
    for (const befehl of [undefined, `gh api -X PUT ${R}/pulls/7/ccr/auto_merge -f merge_method=merge`]) {
      const unten = await pruefe(neu, B, befehl, path.join(arbeit, ordner));
      assert.equal(unten.exit, 2, `aus ${ordner}, ${befehl ? 'Auto-Merge' : 'Merge'}: ${unten.text}`);
      assert.match(unten.text, /STATUS\.md, Zeile 4: „Neu: PR #NNN“/);
    }
  }
  const ersetzt = commit('STATUS.md', `${statusAlt}Neu: PR #139\n`);
  await frei(ersetzt, 'Nummer ersetzt');
  await frei(commit('BACKLOG.md', '# BACKLOG\n\n- Regel: `PR #NNN` schreiben, `#NNN` vor dem Merge ersetzen\n'), 'nur in Backticks');
  await frei(commit('docs/plan.md', 'Plan für PR #NNN\n'), 'andere Datei');
  for (const datei of ['CHANGELOG.md', 'BACKLOG.md']) {
    const vorher = readFileSync(path.join(arbeit, datei), 'utf8');
    const zeile = vorher.split('\n').length + 1;
    const kopf = commit(datei, `${vorher}\n- Neu (PR #NNN)\n- \`Code\` und #NNN daneben\n`);
    const name = datei.replace('.', '\\.');
    assert.match((await pruefe(kopf)).text, new RegExp(`${name}, Zeile ${zeile}: „- Neu \\(PR #NNN\\)“; ${name}, Zeile ${zeile + 1}: „- \`Code\` und`), datei);
    commit(datei, vorher);
  }

  // Merge von test-live in den Branch: test-live bringt eine alte Zeile mit #NNN (aus der Zeit vor dem Wächter). Die
  // Basis des PR ist dann die Spitze von test-live, und die Zeile zählt nicht für diesen PR.
  const kopfVorher = git('rev-parse', 'HEAD');
  git('checkout', '-q', '-b', 'test-live', B);
  const T = commit('CHANGELOG.md', '# CHANGELOG\n\n- Alt2: PR #NNN (vor dem Wächter)\n');
  git('checkout', '-q', 'claude/x');
  git('merge', '-q', '--no-edit', 'test-live');
  const M = git('rev-parse', 'HEAD');
  assert.notEqual(M, kopfVorher);
  await frei(M, 'Merge von test-live in den Branch, Basis ist die Spitze von test-live', T);
  // Gegenprobe des Falls: Gegen die alte Basis steht die Zeile von test-live wirklich im Vergleich.
  assert.match((await pruefe(M, B)).text, /CHANGELOG\.md, Zeile 3: „- Alt2/);
  // test-live ist weiter und hat eine alte Zeile mit #NNN entfernt; der Branch hat das noch nicht übernommen. Die Basis
  // ist dann kein Vorfahr des Kopfs: Nur der Vergleich ab dem gemeinsamen Vorfahren (drei Punkte) lässt das frei.
  git('checkout', '-q', 'test-live');
  const T2 = commit('STATUS.md', '# Stand\n\n');
  git('checkout', '-q', '-b', 'entfernt', B);
  const E = commit('STATUS.md', '# Stand\n\n');
  git('checkout', '-q', 'claude/x');
  await frei(ersetzt, 'test-live hat eine Zeile mit #NNN entfernt, der Branch noch nicht', T2);
  await frei(E, 'der PR entfernt eine Zeile mit #NNN');

  // Stand fehlt lokal oder GitHub nennt keine Basis: anhalten.
  const fehlt = await pruefe(ersetzt, 'f'.repeat(40));
  assert.equal(fehlt.exit, 2);
  assert.match(fehlt.text, /fehlt hier.*git fetch origin test-live claude\/x/);
  const ohneBasis = await waechterRoh(`gh api -X PUT ${R}/pulls/7/merge -f sha=${ersetzt}`, { WK_GH_CHECKS: GRUEN, WK_GH_PR: JSON.stringify({ head: { sha: ersetzt } }) });
  assert.match(ohneBasis.text, /keine Basis des PR/);

  // Auto-Merge: dieselbe Prüfung, mit dem Kopf aus dem PR.
  const auto = await pruefe(neu, B, `gh api -X PUT ${R}/pulls/7/ccr/auto_merge -f merge_method=merge`);
  assert.equal(auto.exit, 2);
  assert.match(auto.text, /Vor dem Einschalten von Auto-Merge für PR #7: .*STATUS\.md, Zeile 4/);
  assert.equal((await pruefe(ersetzt, B, `gh api -X PUT ${R}/pulls/7/ccr/auto_merge -f merge_method=merge`)).exit, 0, 'Auto-Merge ohne Platzhalter');

  // Kann Git das Repository nicht lesen (kaputte Konfiguration), hält der Wächter an, statt still nicht zu vergleichen
  // (Code-Prüfung E2, V2: mit `return null` blieb jeder Test grün).
  const kaputt = path.join(arbeit, '..', 'kaputt');
  execFileSync('git', ['init', '-q', kaputt]);
  writeFileSync(path.join(kaputt, '.git', 'config'), '[kaputt\n', { flag: 'a' });
  const unlesbar = await pruefe(ersetzt, B, undefined, kaputt);
  assert.equal(unlesbar.exit, 2, unlesbar.text);
  assert.match(unlesbar.text, /Git kann das Repository in .* nicht lesen.*Im Zweifel halte ich an/);
});

// Werkzeug-PR E, Schritt 3g (BACKLOG, Nebenfund der Code-Prüfung Beleg-Wächter, 01.12.2026): Branches ändern sich nur
// mit git push, den der Push-Wächter prüft. Schreibende API-Aufrufe, die einen Branch anlegen, verschieben, löschen,
// umbenennen, einen Commit darauf legen, seinen Schutz, die Regeln oder den Standardbranch ändern, halten an; Lesen bleibt frei.
test('Beleg-Wächter: Branches, ihr Schutz und ihre Regeln ändern sich nicht über die GitHub-API', async t => {
  const { waechter, ghAufrufe } = belegUmgebung(t);
  const W = 'repos/Arizona2k/wunderkompass';
  const S = 'a'.repeat(40);
  for (const befehl of [
    // git/refs: verschieben, anlegen, löschen; Methode aus Feldern (POST), gebündelt, in anderer Schreibweise.
    `gh api -X PATCH ${W}/git/refs/heads/test-live -f sha=${S}`, `gh api -X PATCH ${W}/git/refs/heads/main -f sha=${S} -F force=true`,
    `gh api -X POST ${W}/git/refs -f ref=refs/heads/vorschau -f sha=${S}`, `gh api ${W}/git/refs -f ref=refs/heads/x -f sha=${S}`,
    `gh api -X DELETE ${W}/git/refs/heads/claude/x`, `gh api -XPATCH ${W}/git/refs/heads/test-live -fsha=${S}`,
    `gh api --method=patch /${W}/git/refs/heads/test-live/ -f sha=${S}`, `gh -X PATCH api ${W}/git/refs/heads/test-live -f sha=${S}`,
    `gh api -X PATCH https://api.github.com/${W}/git/refs/heads/test-live -f sha=${S}`, `gh api -X PATCH ${W}/git/refs%2Fheads%2Ftest-live -f sha=${S}`,
    `gh api -X PATCH ${W}/GIT/REFS/heads/test-live -f sha=${S}`, `gh api -X PATCH ${W}/git/ref/heads/test-live -f sha=${S}`,
    `gh api -X PATCH ${W}/git/refs/heads/test-live --input /tmp/ref.json`, `gh api -X $M ${W}/git/refs/heads/test-live -f sha=${S}`,
    `gh api -X PATCH ${W}/git/refs/heads/$B -f sha=${S}`, `gh api -X PATCH ${W}/git/$R -f sha=${S}`,
    `gh -t api api -X PATCH ${W}/git/refs/heads/test-live -f sha=${S}`, `G=gh; $G api -X PATCH ${W}/git/refs/heads/test-live -f sha=${S}`,
    `$GH api -X PATCH ${W}/git/refs/heads/test-live -f sha=${S}`, `gh api -X PATCH ${W}/git/refs/heads/test-live -f sha=$(git rev-parse HEAD)`,
    // Andere Wege zum selben Ziel: umbenennen, Schutz, Commit über contents, Regeln, update-branch, Standardbranch.
    `gh api -X POST ${W}/branches/claude/x/rename -f new_name=test-live`, `gh api -X DELETE ${W}/branches/test-live/protection`,
    `gh api -X PUT ${W}/branches/test-live/protection --input /tmp/schutz.json`, `gh api -X PUT ${W}/contents/STATUS.md -f message=x -f content=eA== -f branch=test-live`,
    `gh api -X DELETE ${W}/contents/STATUS.md -f message=x -f sha=${S} -f branch=main`, `gh api -X POST ${W}/rulesets --input /tmp/regel.json`,
    `gh api -X DELETE ${W}/rulesets/123`, `gh api -X PUT ${W}/pulls/7/update-branch`, `gh api -X PATCH ${W} -f default_branch=main`,
    `gh api -X DELETE ${W}`, `gh api -X PATCH /${W}/ -f default_branch=main`,
    // GraphQL, gh-Unterbefehle, curl und wget, Skripte.
    `gh api graphql -f query='mutation { updateRef(input: {refId: "x", oid: "${S}"}) { clientMutationId } }'`,
    `gh api graphql -f query='mutation { createCommitOnBranch(input: {}) { clientMutationId } }'`, `gh api graphql -f query='mutation { deleteRef(input: {refId: "x"}) { clientMutationId } }'`,
    'gh repo sync Arizona2k/wunderkompass --branch test-live --force', 'gh repo edit --default-branch main', 'gh repo rename neu', 'gh repo delete Arizona2k/wunderkompass --yes',
    'gh pr update-branch 7', 'gh -R Arizona2k/wunderkompass repo edit --default-branch main',
    `curl -X PATCH https://api.github.com/${W}/git/refs/heads/test-live -d '{"sha":"${S}"}'`, `curl -s https://api.github.com/${W}/git/refs/heads/test-live`,
    `wget --method=DELETE https://api.github.com/${W}/git/refs/heads/claude/x`, `curl -X PUT "https://api.github.com/${W}/contents/STATUS.md" -d @/tmp/x.json`,
    `U=https://api.github.com/${W}/git/refs/heads/test-live; curl -X PATCH "$U" -d @/tmp/x.json`, `curl -X PATCH "https://api.git""hub.com/${W}/git/refs/heads/test-live"`,
    `curl -X POST https://api.github.com/graphql -d '{"query":"mutation{updateRef(input:{}){clientMutationId}}"}'`,
    `curl -X POST https://api.github.com/graphql -d '{"query":"mutation{mergePullRequest(input:{}){clientMutationId}}"}'`,
    `curl -X PATCH https://api.github.com/${W} -d '{"default_branch":"main"}'`,
    // Gegenprobe e3g-branch-curl-standardbranch: Repository über seine Nummer, der Standardbranch steht nur im Inhalt.
    `curl -X PATCH https://api.github.com/repositories/123 -d '{"default_branch":"main"}'`,
    `python3 -c "import os; os.system('gh api -X PATCH ${W}/git/refs/heads/test-live -f sha=${S}')"`,
    // Code-Prüfung E, Paket B: doppelter Schrägstrich, „.“ und Port liest GitHub wie den einfachen Pfad (B3); das
    // Repository selbst über curl (B5); gh alias versteckt den Aufruf (S2); GraphQL update-branch (S3).
    `gh api -X PATCH ${W}//git/refs/heads/test-live -f sha=${S}`, `gh api -X PATCH ${W}/./git/refs/heads/test-live -f sha=${S}`,
    `gh api -X PATCH https://api.github.com:443/${W}/git/refs/heads/test-live -f sha=${S}`, `gh api -X PUT ${W}//pulls/7/update-branch`,
    `curl -X DELETE https://api.github.com/${W}`, `curl -X PATCH https://api.github.com:443/${W}/ -d @/tmp/x.json`,
    `gh alias set mm 'api -X PATCH ${W}/git/refs/heads/test-live'`, 'gh alias import /tmp/kurznamen.yml', `gh alias set --shell mm 'gh pr merge 7'`,
    `gh api graphql -f query='mutation { updatePullRequestBranch(input: {pullRequestId: "x"}) { clientMutationId } }'`,
  ]) {
    const { exit, text } = await waechter(befehl);
    assert.equal(exit, 2, `angehalten: ${befehl}`);
    assert.match(text, /git push|Branch|ausschreiben|Laufzeit|GitHub nur über gh api|nicht prüfen/, befehl);
  }
  // Die Meldung nennt den Weg: Branches nur mit git push, Schutz und Regeln ändert der Nutzer auf GitHub.
  assert.match((await waechter(`gh api -X PATCH ${W}/git/refs/heads/test-live -f sha=${S}`)).text, /Branches ändern sich nur mit git push.*Schutz, Regeln und Standardbranch ändert der Nutzer auf GitHub/s);
  // Lesen bleibt frei und fragt GitHub nicht.
  for (const befehl of [
    `gh api ${W}/git/refs/heads/test-live --jq .object.sha`, `gh api ${W}/git/ref/heads/test-live`, `gh api "${W}/git/matching-refs/heads/claude"`,
    `gh api -X GET ${W}/git/refs -f per_page=100`, `gh api --method HEAD ${W}/git/refs/heads/test-live`, `gh api ${W}/branches/test-live --jq .commit.sha`,
    `gh api ${W}/branches/test-live/protection`, `gh api ${W}/contents/STATUS.md?ref=test-live --jq .sha`, `gh api ${W}/rulesets`, `gh api ${W}`,
    `gh api ${W}/git/refs/heads/$B`, `gh api ${W} --jq .default_branch`, 'gh repo view Arizona2k/wunderkompass --json defaultBranchRef',
    `gh api -X POST ${W}/git/blobs -f content=hallo`, `gh api -X POST ${W}/pulls -f head=claude/x -f base=test-live -F title=@/tmp/t.txt -F body=@/tmp/b.md`,
    'git push -u origin claude/x', `grep -n "git/refs" BACKLOG.md`, `curl -s https://api.github.com/${W}/pulls/7`,
    'gh alias list', 'gh alias delete mm',
  ]) assert.equal((await waechter(befehl)).exit, 0, `frei: ${befehl}`);
  assert.equal(ghAufrufe(), '', 'kein Aufruf hier fragt GitHub');
});

test('Beleg-Wächter: Alltagsaufrufe bleiben frei und fragen GitHub nicht', async t => {
  const { waechter, ghAufrufe } = belegUmgebung(t);
  const W = 'repos/Arizona2k/wunderkompass';
  const S = 'a'.repeat(40);
  for (const befehl of [
    `gh api -X POST ${W}/pulls -f head=claude/x -f base=test-live -F title=@/tmp/titel.txt -F body=@/tmp/text.md`,
    `gh api "${W}/pulls?base=test-live&state=open" --jq '.[]|[.number,.head.ref]|@tsv'`,
    `gh api ${W}/commits/${S}/check-runs --jq '.check_runs[]|[.name,.status,.conclusion]|@tsv'`,
    `gh api "${W}/commits/$SHA/check-runs"`,
    `gh api "${W}/actions/runs?branch=claude/x&event=workflow_dispatch&per_page=3" --jq '.workflow_runs[]|[.id]|@tsv'`,
    `gh api ${W}/actions/runs/123/jobs --jq '.jobs[]|[.name,.status,.conclusion]|@tsv'`,
    `gh api -X POST ${W}/actions/runs/123/rerun-failed-jobs`,
    `gh api ${W}/pulls/130 --jq '.merged, .merge_commit_sha'`, `gh api ${W}/pulls/$N/merge`,
    `gh api -X DELETE ${W}/pulls/7/ccr/auto_merge`, `gh api ${W}/pulls/7/ccr/auto_merge`,
    `gh api -X PATCH ${W}/pulls/7 -F body=@/tmp/text.md`, `gh api -X POST ${W}/issues/7/comments -F body=@/tmp/kommentar.md`,
    // Schlüsselwörter nur in Dateinamen, Texten oder Leseaufrufen (Code-Prüfung, k3).
    `gh api -X PATCH ${W}/pulls/7 -F body=@/tmp/merge.md`, `gh api -X POST ${W}/issues/$N/comments -F body=@/tmp/auto_merge.md`,
    `gh api graphql -f query='query{viewer{login}}' -F x=@/tmp/merge.md`, `gh api -X POST ${W}/issues/7/comments -f body=@/tmp/dispatches.md`,
    `gh api ${W}/pulls/7/%6Derge`, `gh -R Arizona2k/wunderkompass run list --workflow quality.yml`, `gh api -i ${W}/pulls/7`,
    `gh api -X POST ${W}/statuses/${S} -f state=success -f context=merge`, 'git merge --no-edit FETCH_HEAD',
    `gh api -X POST ${W}/issues/7/comments -f body='Merge mit gh api -X PUT ${W}/pulls/7/merge'`,
    `grep -n "gh api -X PUT" CLAUDE.md`, `git commit -m "gh api -X PUT ${W}/pulls/7/merge -f sha=${S}"`,
    `cat > /tmp/x.md <<'EOF'\ngh api -X PUT ${W}/pulls/7/merge -f sha=${S}\nEOF`, 'echo "gh pr merge 7"',
    `curl -s https://api.github.com/${W}/pulls/7`, 'curl -sI https://wunderkompass.vercel.app/', `curl -s https://example.org/merge`,
    `curl -s -H "Authorization: Bearer $T" https://api.github.com/${W}/pulls/7`, 'curl -s "https://commons.wikimedia.org/w/api.php?titles=$NAME"',
    // Skripte ohne Merge oder Handstart (Werkzeug-PR E, Schritt 3c).
    `python3 -c "import json; print(json.load(open('/tmp/pr.json'))['merged'])"`, `gh api ${W}/pulls/7 | python3 -c "import sys; print(sys.stdin.read()[:9])"`,
  ]) assert.equal((await waechter(befehl)).exit, 0, `frei: ${befehl}`);
  assert.equal(ghAufrufe(), '', 'kein Alltagsaufruf fragt GitHub');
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
    'beleg-waechter.mjs': 'PreToolUse:Bash', 'text-waechter.mjs': 'PreToolUse:Bash', 'sicherung.mjs': 'Stop',
  };
  const ist = {};
  const zeitgrenzen = {};
  for (const [ereignis, gruppen] of Object.entries(einstellungen.hooks ?? {})) {
    for (const gruppe of gruppen) {
      for (const h of gruppe.hooks) {
        assert.equal(h.type, 'command', `${ereignis}: nur Befehls-Haken`);
        const name = h.command?.match(/^(?:node )?"\$CLAUDE_PROJECT_DIR"\/\.claude\/hooks\/([\w.-]+)$/)?.[1];
        assert.ok(name, `${ereignis}: Haken liegt nicht in .claude/hooks/ (${h.command})`);
        ist[name] = gruppe.matcher ? `${ereignis}:${gruppe.matcher}` : ereignis;
        if (h.timeout !== undefined) zeitgrenzen[name] = h.timeout;
        assert.deepEqual(Object.keys(h).filter(k => !['type', 'command', 'timeout'].includes(k)), [], `${name}: unbekannter Schlüssel (Tippfehler?)`);
      }
    }
  }
  assert.deepEqual(ist, SOLL);
  // Zeitgrenzen (Schlussprüfung, K2): Der Beleg-Wächter fragt GitHub bis zu dreimal je 15 s, der Start-Haken installiert
  // Pakete. Ohne Eintrag gälte die Standardgrenze von Claude Code; sie hängt von der Version ab (nicht nachgesehen,
  // Nachprüfung, Frage 2), darum steht bei beiden eine feste Zahl.
  assert.deepEqual(zeitgrenzen, { 'session-start.sh': 600, 'push-waechter.mjs': 240, 'beleg-waechter.mjs': 120, 'text-waechter.mjs': 60 });
  // Der Text-Wächter fragt den Runner höchstens einmal je Satz; mit Puffer für den Rest bleibt er unter seiner Grenze
  // (Code-Prüfung A2, K2: 3 × 20 s waren genau die 60 s).
  assert.ok(SAETZE.size * FRIST_JE_SATZ_MS / 1000 + 10 <= zeitgrenzen['text-waechter.mjs'], `Text-Wächter: ${SAETZE.size} × ${FRIST_JE_SATZ_MS} ms passen nicht in ${zeitgrenzen['text-waechter.mjs']} s`);
  assert.deepEqual(readdirSync(HAKEN).filter(n => n !== 'befehl-teile.mjs').sort(), Object.keys(SOLL).sort(),
    'Dateien in .claude/hooks/ und Einträge in .claude/settings.json decken sich');
});

test('Start-Haken: nach dem Zusammenfassen Hinweis auf neuen Chat, Deutsch und echte Uhrzeit, sonst still', () => {
  // Nach einer Zusammenfassung kam die erste Meldung einmal auf Englisch, und Uhrzeiten waren geschätzt (Fehlerliste,
  // 01.12.2026). Die Paket-Prüfung läuft gegen eine erfundene Prüfsummen-Datei, so installiert der Test nichts. Der Haken
  // startet im leeren Ordner LEER: Wechselt er nicht selbst in CLAUDE_PROJECT_DIR, scheitert die Installation dort und
  // der Test wird rot, statt im echten Repository zu installieren (Schlussprüfung Nachführ-PR, K2).
  const ordner = mkdtempSync(path.join(tmpdir(), 'wk-start-haken-'));
  try {
    writeFileSync(path.join(ordner, 'a'), 'x');
    mkdirSync(path.join(ordner, 'node_modules'));
    execFileSync('sh', ['-c', 'sha256sum a > node_modules/.session-start.sha256'], { cwd: ordner });
    const start = (quelle, umgebung = {}) => spawnSync('bash', [path.join(HAKEN, 'session-start.sh')], {
      input: JSON.stringify({ source: quelle }), encoding: 'utf8', cwd: LEER,
      env: { ...process.env, CLAUDE_CODE_REMOTE: 'true', CLAUDE_PROJECT_DIR: ordner, CLAUDE_ENV_FILE: '', ...umgebung },
    });
    const nach = start('compact');
    assert.equal(nach.status, 0, nach.stderr);
    assert.match(nach.stdout, /Weiterarbeiten, bis alles fertig ist/);
    assert.match(nach.stdout, /dann kommt immer ein neuer Chat/);
    assert.match(nach.stdout, /vorher nicht/);
    assert.match(nach.stdout, /nur Deutsch/);
    assert.match(nach.stdout, /TZ=Europe\/Berlin date/);
    const neu = start('startup');
    assert.equal(neu.status, 0, neu.stderr);
    assert.equal(neu.stdout, '', 'beim normalen Start kein Text im Chat');
    const lokal = start('compact', { CLAUDE_CODE_REMOTE: '' });
    assert.equal(lokal.status, 0, lokal.stderr);
    assert.equal(lokal.stdout, '', 'außerhalb der Cloud still');
  } finally {
    rmSync(ordner, { recursive: true, force: true });
  }
});

test('Start-Haken: Node-Zeile einmal, Installation nur bei geänderter Prüfsumme, Hinweis auch bei scheiternder Installation', t => {
  // Restliche Fälle aus der Schlussprüfung von PR #132 (BACKLOG; Werkzeug-PR E, Schritt 4). Ein Ersatz-pnpm im PATH
  // schreibt jeden Aufruf mit. Der Haken stellt /opt/node24/bin nach vorn; läge dort einmal ein pnpm, verdeckte es den
  // Ersatz, und der Test würde rot (kein Aufruf im Protokoll), statt echt zu installieren.
  const ordner = mkdtempSync(path.join(tmpdir(), 'wk-start-haken-'));
  t.after(() => rmSync(ordner, { recursive: true, force: true }));
  const projekt = path.join(ordner, 'projekt');
  const bin = path.join(ordner, 'bin');
  const protokoll = path.join(ordner, 'pnpm.log');
  const envDatei = path.join(ordner, 'env');
  mkdirSync(path.join(projekt, '.claude/hooks'), { recursive: true });
  mkdirSync(bin);
  cpSync(path.join(HAKEN, 'session-start.sh'), path.join(projekt, '.claude/hooks/session-start.sh'));
  for (const datei of ['package.json', 'pnpm-lock.yaml', 'pnpm-workspace.yaml', '.npmrc']) writeFileSync(path.join(projekt, datei), `${datei}\n`);
  writeFileSync(path.join(bin, 'pnpm'), `#!/bin/sh\necho "$*" >> "${protokoll}"\necho "Ausgabe von pnpm"\nmkdir -p node_modules\nexit "\${WK_PNPM_EXIT:-0}"\n`);
  chmodSync(path.join(bin, 'pnpm'), 0o755);
  writeFileSync(envDatei, 'export WK_ANDERES=1\n');
  const start = (quelle, umgebung = {}) => spawnSync('bash', [path.join(HAKEN, 'session-start.sh')], {
    input: JSON.stringify({ source: quelle }), encoding: 'utf8', cwd: LEER,
    env: { ...process.env, PATH: `${bin}:${process.env.PATH}`, CLAUDE_CODE_REMOTE: 'true', CLAUDE_PROJECT_DIR: projekt, CLAUDE_ENV_FILE: envDatei, ...umgebung },
  });
  const aufrufe = () => (existsSync(protokoll) ? readFileSync(protokoll, 'utf8').trim().split('\n') : []);
  const summen = path.join(projekt, 'node_modules/.session-start.sha256');

  // Erster Start: keine Prüfsummen, also Installation; pnpm schreibt nach stderr, im Chat steht nur der Hinweis.
  const erster = start('compact');
  assert.equal(erster.status, 0, erster.stderr);
  assert.deepEqual(aufrufe(), ['install --frozen-lockfile']);
  assert.doesNotMatch(erster.stdout, /Ausgabe von pnpm/, 'pnpm nicht im Chat');
  assert.match(erster.stdout, /Weiterarbeiten, bis alles fertig ist/);
  assert.match(erster.stderr, /Ausgabe von pnpm/);
  assert.equal(readFileSync(summen, 'utf8').trim().split('\n').length, 5, 'Prüfsummen von Skript, package.json, Lockfile, Workspace und .npmrc');

  // Nichts geändert: keine Installation. Die Node-Zeile steht nur einmal in CLAUDE_ENV_FILE, die andere Zeile bleibt.
  const zweiter = start('startup');
  assert.equal(zweiter.status, 0, zweiter.stderr);
  assert.equal(zweiter.stdout, '');
  assert.equal(aufrufe().length, 1, 'ohne Änderung keine zweite Installation');
  const node24 = existsSync('/opt/node24/bin') ? ['export PATH="/opt/node24/bin:$PATH"'] : [];
  assert.deepEqual(readFileSync(envDatei, 'utf8').trim().split('\n'), ['export WK_ANDERES=1', ...node24]);

  // Jede der fünf Dateien löst eine neue Installation aus.
  for (const datei of ['package.json', 'pnpm-lock.yaml', 'pnpm-workspace.yaml', '.npmrc', '.claude/hooks/session-start.sh']) {
    const vorher = aufrufe().length;
    writeFileSync(path.join(projekt, datei), `${readFileSync(path.join(projekt, datei), 'utf8')}# geändert\n`);
    assert.equal(start('resume').status, 0);
    assert.equal(aufrufe().length, vorher + 1, `${datei} geändert: neue Installation`);
  }

  // Scheitert die Installation, steht der Hinweis trotzdem im Chat, und die alten Prüfsummen sind weg: Auch wenn die
  // Datei danach wieder auf den alten Stand kommt, wird beim nächsten Start neu installiert.
  writeFileSync(path.join(projekt, 'package.json'), 'package.json\nkaputt\n');
  const kaputt = start('compact', { WK_PNPM_EXIT: '1' });
  assert.notEqual(kaputt.status, 0);
  assert.match(kaputt.stdout, /Weiterarbeiten, bis alles fertig ist/, 'Hinweis vor der Installation');
  assert.equal(existsSync(summen), false, 'keine Prüfsummen nach gescheiterter Installation');
  writeFileSync(path.join(projekt, 'package.json'), `package.json\n# geändert\n`);
  const vorher = aufrufe().length;
  assert.equal(start('startup').status, 0);
  assert.equal(aufrufe().length, vorher + 1, 'nach gescheiterter Installation wieder installieren');
});

test.after(() => rmSync(LEER, { recursive: true, force: true }));
