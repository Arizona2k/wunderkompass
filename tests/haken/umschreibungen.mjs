// Umschreibungen eines Shell-Befehls, die für die Shell derselbe Aufruf bleiben (Werkzeug-PR E, BACKLOG Idee 2).
// Anlass: drei Runden Umschreibungsfunde im Tier-PR (Pfad, bash -c, find -exec, Vorsätze). Statt jede Form von Hand
// in jeden Testfall zu schreiben, erzeugt `umschreibungen` sie für jeden „soll anhalten“-Fall von selbst.
// Benutzt von tests/haken-proben.test.mjs und scripts/haken-vergleich.mjs.

// Shell-Zitat: einfache Anführungszeichen, innere als '\'' geschlossen und wieder geöffnet.
export const zitat = text => `'${text.replaceAll("'", "'\\''")}'`;

// Das erste Wort mit Pfad (/usr/bin/git statt git); ein Vorsatz wie A=1 bleibt vorn stehen.
function mitPfad(befehl) {
  const [erstes, ...rest] = befehl.split(' ');
  return [`/usr/bin/${erstes}`, ...rest].join(' ');
}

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
  ['setsid', b => `setsid ${b}`],
  ['nice', b => `nice -n 5 ${b}`],
  ['timeout', b => `timeout -s KILL 60 ${b}`],
  ['stdbuf', b => `stdbuf -o0 ${b}`],
  ['ionice', b => `ionice -c 3 ${b}`],
  ['watch', b => `watch -n 1 ${b}`],
  ['xargs', b => `echo | xargs -n 1 ${b}`],
  ['find -exec', b => `find . -maxdepth 0 -exec ${b} \\;`],
  ['find -exec mit Pfad', b => `find . -maxdepth 0 -exec ${mitPfad(b)} \\;`],
];

export function umschreibungen(befehl) {
  return UMSCHREIBUNGEN.map(([art, form]) => ({ art, befehl: form(befehl) }));
}
