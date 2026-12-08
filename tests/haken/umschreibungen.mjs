// Umschreibungen eines Shell-Befehls, die für die Shell derselbe Aufruf bleiben (Werkzeug-PR E, BACKLOG Idee 2).
// Anlass: drei Runden Umschreibungsfunde im Tier-PR (Pfad, bash -c, find -exec, Vorsätze). Statt jede Form von Hand
// in jeden Testfall zu schreiben, erzeugt `umschreibungen` sie für jeden „soll anhalten“-Fall von selbst.
// Benutzt von tests/haken-proben.test.mjs und scripts/haken-vergleich.mjs.

// Shell-Zitat: einfache Anführungszeichen, innere als '\'' geschlossen und wieder geöffnet.
export const zitat = text => `'${text.replaceAll("'", "'\\''")}'`;

// Ersetzt das erste Wort (das Programm); `form` bekommt es und liefert die neue Schreibweise.
function erstesWort(befehl, form) {
  const [erstes, ...rest] = befehl.split(' ');
  return [form(erstes), ...rest].join(' ');
}
const programm = befehl => befehl.split(' ')[0];

// Das erste Wort mit Pfad (/usr/bin/git statt git).
const mitPfad = befehl => erstesWort(befehl, erstes => `/usr/bin/${erstes}`);
// Das Programm aus einer Variablen mit festem Wert (zweite Nachprüfung Tier-PR: G=/usr/bin/git; $G push origin main).
const ausVariable = befehl => erstesWort(befehl, () => '$P');

// [Art, Umschreibung]. Jede Art steht einmal; neue Formen aus Prüfberichten kommen hier dazu.
export const UMSCHREIBUNGEN = [
  ['Pfad', mitPfad],
  ['bash -c', b => `bash -c ${zitat(b)}`],
  ['sh -lc', b => `sh -lc ${zitat(b)}`],
  ['Shell mit Pfad', b => `/bin/bash -c ${zitat(mitPfad(b))}`],
  ['eval', b => `eval ${zitat(b)}`],
  ['Klammer', b => `( ${b} )`],
  ['Block', b => `{ ${b}; }`],
  ['und', b => `true && ${b}`],
  ['oder', b => `false || ${b}`],
  ['Semikolon', b => `echo los; ${b}`],
  ['neue Zeile', b => `echo los\n${b}`],
  ['Zeilenfortsetzung', b => b.replace(' ', ' \\\n  ')],
  ['Pipe', b => `echo x | ${b}`],
  ['Umleitung', b => `${b} > /dev/null 2>&1`],
  ['Hintergrund', b => `${b} &`],
  ['Unterbefehl', b => `echo "$(${b})"`],
  ['Backticks', b => `echo \`${b}\``],
  ['if', b => `if true; then ${b}; fi`],
  ['Variable davor', b => `A=1 ${b}`],
  ['env', b => `env A=1 ${b}`],
  ['env mit Pfad', b => `/usr/bin/env -u X ${b}`],
  ['time', b => `time ${b}`],
  ['nohup', b => `nohup ${b}`],
  ['exec', b => `exec ${b}`],
  ['command', b => `command ${b}`],
  ['sudo', b => `sudo -E ${b}`],
  // Schalter mit Wert und Ordnerwechsel (Werkzeug-PR E, Schritt 3d).
  ['sudo -u', b => `sudo -u root ${b}`],
  ['env -S', b => `env -S ${zitat(b)}`],
  // \_ trennt in env -S wie ein Leerzeichen (Code-Prüfung E3d, V3); nur ohne Anführungszeichen im Befehl, dort zählt es anders.
  ['env -S mit \\_', b => /["']/.test(b) ? `env -S ${zitat(b)}` : `env -S ${zitat(b.replaceAll(' ', '\\_'))}`],
  ['cd davor', b => `cd . && ${b}`],
  ['cd in Klammern', b => `(cd . && ${b})`],
  ['env -C', b => `env -C . ${b}`],
  ['setsid', b => `setsid ${b}`],
  ['nice', b => `nice -n 5 ${b}`],
  ['timeout', b => `timeout -s KILL 60 ${b}`],
  ['stdbuf', b => `stdbuf -o0 ${b}`],
  ['ionice', b => `ionice -c 3 ${b}`],
  ['watch', b => `watch -n 1 ${b}`],
  // Vorsätze nach Tabellen, Code in su, script, flock, watch und trap (Werkzeug-PR E, Schritt 3f; Code-Prüfung E3d, V4 und S2).
  ['watch (zitiert)', b => `watch ${zitat(b)}`],
  ['watch -x', b => `watch -x ${b}`],
  ['script -qc', b => `script -qc ${zitat(b)} /dev/null`],
  ['flock -c', b => `flock /tmp/wk-sperre -c ${zitat(b)}`],
  ['flock', b => `flock -w 1 /tmp/wk-sperre ${b}`],
  ['su -c', b => `su -c ${zitat(b)}`],
  ['runuser -u', b => `runuser -u root -- ${b}`],
  ['exec -a', b => `exec -a x ${b}`],
  ['ionice --class', b => `ionice --class 3 ${b}`],
  ['stdbuf --output', b => `stdbuf --output L ${b}`],
  ['xargs --max-args', b => `echo | xargs --max-args 1 ${b}`],
  ['nice -5', b => `nice -5 ${b}`],
  ['chrt', b => `chrt -o 0 ${b}`],
  ['taskset', b => `taskset -c 0 ${b}`],
  ['strace', b => `strace -f -o /dev/null ${b}`],
  ['trap', b => `trap ${zitat(b)} EXIT`],
  ['coproc', b => `coproc ${b}`],
  // Anführungszeichen mitten in Wörtern aus Kleinbuchstaben (gi""t pu""sh): Die Shell fügt sie zusammen, die Vorfilter
  // der Wächter suchten im rohen Text (Werkzeug-PR E, Schritt 3f).
  ['Anführungszeichen im Wort', b => b.split(' ').map(wort => (/^[a-z]{3,}$/.test(wort) ? `${wort.slice(0, 2)}""${wort.slice(2)}` : wort)).join(' ')],
  ['xargs', b => `echo | xargs -n 1 ${b}`],
  ['find -exec', b => `find . -maxdepth 0 -exec ${b} \\;`],
  ['find -exec mit Pfad', b => `find . -maxdepth 0 -exec ${mitPfad(b)} \\;`],
  ['$(which …)', b => erstesWort(b, erstes => `$(which ${erstes})`)],
  ['command -v in Backticks', b => erstesWort(b, erstes => `\`command -v ${erstes}\``)],
  ['Programm aus Variable', b => `P=${programm(b)}; ${ausVariable(b)}`],
  ['Programm aus export mit Pfad', b => `export P=/usr/bin/${programm(b)} && ${erstesWort(b, () => '"${P}"')}`],
  ['Variable mit which', b => `P=$(which ${programm(b)}) && ${ausVariable(b)}`],
  ['export und bash -c', b => `export P=${programm(b)}; bash -c ${zitat(ausVariable(b))}`],
  ['find -exec mit Variable', b => `P=${programm(b)}; find . -maxdepth 0 -exec ${ausVariable(b)} \\;`],
  // Shell-Eingaben: Die Shell liest ihre Befehle von der Standardeingabe (Werkzeug-PR E, Schritt 3c).
  ['Heredoc in bash', b => `bash <<'EOF'\n${b}\nEOF`],
  ['Heredoc in sh -s', b => `sh -s <<EOF\n${b}\nEOF`],
  ['Here-String', b => `bash <<< ${zitat(b)}`],
  ['Pipe in bash', b => `echo ${zitat(b)} | bash`],
  ['printf in sh', b => `printf '%s\\n' ${zitat(b)} | sh`],
  ['cat-Heredoc in bash', b => `cat <<'EOF' | bash\n${b}\nEOF`],
  ['bash -o mit Heredoc', b => `bash -o pipefail <<'EOF'\n${b}\nEOF`],
  ['bash -o -c', b => `bash -o pipefail -c ${zitat(b)}`],
  ['alias', b => `alias p=${zitat(b)}\np`],
  // Skripte anderer Sprachen: Ihren Code liest kein Wächter; sie halten an, wo ihre Stichwörter stehen (streng).
  ['python3 -c', b => `python3 -c ${zitat(`import subprocess; subprocess.run(${JSON.stringify(b)}, shell=True)`)}`],
  ['node -e', b => `node -e ${zitat(`require('child_process').execSync(${JSON.stringify(b)})`)}`],
  ['python3 Heredoc', b => `python3 <<'EOF'\nimport subprocess\nsubprocess.run(${JSON.stringify(b)}, shell=True)\nEOF`],
];
// Formen, in denen ein Wächter nur nach Stichwörtern entscheidet (STRENG in faelle.mjs).
export const SKRIPT_FORMEN = ['python3 -c', 'node -e', 'python3 Heredoc'];

export function umschreibungen(befehl) {
  return UMSCHREIBUNGEN.map(([art, form]) => ({ art, befehl: form(befehl) }));
}
