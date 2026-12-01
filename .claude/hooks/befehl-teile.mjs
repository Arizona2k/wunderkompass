// Gemeinsame Zerlegung für die Bash-Wächter (push-waechter.mjs, lange-pruefung.mjs, prozess-waechter.mjs,
// beleg-waechter.mjs).
// Liest einen Bash-Befehl grob so wie die Shell und liefert die einzelnen Aufrufe als Wortlisten:
//   - Teile trennen &&, ||, ;, |, &, Zeilenumbrüche und Klammern ( ).
//   - Text in Anführungszeichen und Heredoc-Körper sind Inhalt, kein Befehl. Die Wörter kommen ohne Anführungszeichen
//     zurück, wie die Shell sie weitergibt ("":x wird zu :x).
//   - $( … ) und ` … ` sind eigene Aufrufe; im Wort steht dafür „$(…)“. bash -c "…", sh -c '…' und eval werden
//     ebenfalls als eigene Aufrufe gelesen.
//   - Umleitungen (2>&1, > datei, &> datei, <<< text) fallen weg.
//   - Vorn stehende Hilfen fallen weg: NAME=wert, time, nohup, exec, command, builtin, sudo, nice, timeout, env, xargs,
//     setsid, stdbuf, ionice, busybox, watch, dazu if, then, else, elif, do, while, until und !.
//   - Programme mit Pfad kommen ohne Pfad zurück (/usr/bin/pkill wird zu pkill), auch bei Vorsätzen und Shells.
// Ziel ist kein vollständiger Shell-Leser, sondern dass jede Schreibweise aus dem Alltag erkannt wird.
// Was trotzdem ungewöhnlich aussieht, behandeln die Wächter streng (anhalten statt durchlassen).

const SCHLUESSELWOERTER = new Set(['if', 'then', 'else', 'elif', 'do', 'while', 'until', '!']);
const EINFACHE_VORSAETZE = new Set(['time', 'nohup', 'exec', 'command', 'builtin', 'sudo', 'setsid', 'busybox']);
// Vorsätze mit Schaltern, die einen Wert nehmen (stdbuf -o 0, ionice -c 3, watch -n 1); die Kurzform -o0 ist ein Wort.
const VORSAETZE_MIT_WERT = { stdbuf: ['-i', '-o', '-e'], ionice: ['-c', '-n', '-p'], watch: ['-n', '--interval'] };
const SHELLS = new Set(['bash', 'sh', 'zsh', 'dash']);
const MAX_TIEFE = 6;

export function befehlTeile(befehl, tiefe = 0) {
  const roh = [];
  lesen(String(befehl ?? ''), roh, tiefe);
  const teile = [];
  for (const woerter of roh) {
    const rest = vorsaetzeAb(woerter);
    if (rest.length === 0) continue;
    const innen = innererBefehl(rest);
    if (innen !== null && tiefe < MAX_TIEFE) teile.push(...befehlTeile(innen, tiefe + 1));
    else teile.push(rest);
  }
  return teile;
}

// bash -c "…", sh -lc '…', eval …: der Text ist selbst ein Befehl.
function innererBefehl(woerter) {
  if (woerter[0] === 'eval') return woerter.slice(1).join(' ');
  if (!SHELLS.has(woerter[0])) return null;
  for (let i = 1; i < woerter.length; i++) {
    if (/^-[a-z]*c[a-z]*$/.test(woerter[i])) return woerter[i + 1] ?? '';
    if (!woerter[i].startsWith('-')) return null;
  }
  return null;
}

function vorsaetzeAb(eingang) {
  const w = [...eingang];
  for (;;) {
    if (w[0] === undefined) return w;
    // Programme mit Pfad zählen wie ohne: /usr/bin/git ist git, /usr/bin/env ist env (Nachprüfung Tier-PR, D3 und D4).
    // Einmal hier statt in jedem Wächter, damit kein Wächter den Pfad vergisst.
    if (w[0].includes('/') && !/^[A-Za-z_][A-Za-z0-9_]*=/.test(w[0])) {
      const name = w[0].split('/').filter(Boolean).pop();
      if (name) w[0] = name;
    }
    const erstes = w[0];
    if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(erstes) || SCHLUESSELWOERTER.has(erstes)) { w.shift(); continue; }
    if (EINFACHE_VORSAETZE.has(erstes)) {
      w.shift();
      while (w[0]?.startsWith('-')) w.shift();
      continue;
    }
    if (Object.hasOwn(VORSAETZE_MIT_WERT, erstes)) {
      w.shift();
      while (w[0]?.startsWith('-')) w.splice(0, VORSAETZE_MIT_WERT[erstes].includes(w[0]) ? 2 : 1);
      continue;
    }
    if (erstes === 'nice') {
      w.shift();
      if (w[0] === '-n' || w[0] === '--adjustment') w.splice(0, 2);
      else if (/^-(n?\d+|-adjustment=.*)$/.test(w[0] ?? '')) w.shift();
      continue;
    }
    if (erstes === 'timeout') {
      w.shift();
      while (w[0]?.startsWith('-')) w.splice(0, ['-s', '-k', '--signal', '--kill-after'].includes(w[0]) ? 2 : 1);
      w.shift(); // Dauer
      continue;
    }
    if (erstes === 'env') {
      w.shift();
      while (w[0] !== undefined && (w[0].startsWith('-') || /^[A-Za-z_][A-Za-z0-9_]*=/.test(w[0]))) {
        w.splice(0, ['-u', '--unset', '-C', '--chdir'].includes(w[0]) ? 2 : 1);
      }
      continue;
    }
    if (erstes === 'xargs') {
      w.shift();
      while (w[0]?.startsWith('-')) w.splice(0, /^-[nILPdEsa]$/.test(w[0]) ? 2 : 1);
      continue;
    }
    return w;
  }
}

// Ein Durchgang über den Text. Fertige Aufrufe landen in `teile`, Unterbefehle aus $( … ) davor.
function lesen(text, teile, tiefe) {
  const n = text.length;
  let i = 0;
  let woerter = [];
  let wort = null;
  let zielWeg = false; // das nächste Wort ist das Ziel einer Umleitung
  let heredocs = [];

  const wortEnde = () => {
    if (wort === null) return;
    if (zielWeg) zielWeg = false;
    else woerter.push(wort);
    wort = null;
  };
  const teilEnde = () => {
    wortEnde();
    zielWeg = false;
    if (woerter.length) teile.push(woerter);
    woerter = [];
  };
  const unterbefehl = inhalt => { if (tiefe < MAX_TIEFE) lesen(inhalt, teile, tiefe + 1); };

  while (i < n) {
    const c = text[i];
    if (c === '\\') {
      if (text[i + 1] === '\n') { i += 2; continue; }
      wort = (wort ?? '') + (text[i + 1] ?? '');
      i += 2;
      continue;
    }
    if (c === "'") {
      const ende = text.indexOf("'", i + 1);
      const bis = ende < 0 ? n : ende;
      wort = (wort ?? '') + text.slice(i + 1, bis);
      i = bis + 1;
      continue;
    }
    if (c === '"') {
      i++;
      let s = '';
      while (i < n && text[i] !== '"') {
        if (text[i] === '\\' && i + 1 < n && '"\\$`\n'.includes(text[i + 1])) {
          if (text[i + 1] !== '\n') s += text[i + 1];
          i += 2;
        } else if (text[i] === '$' && text[i + 1] === '(') {
          const [inhalt, weiter] = klammerInhalt(text, i + 2);
          unterbefehl(inhalt);
          s += '$(…)';
          i = weiter;
        } else if (text[i] === '`') {
          const ende = text.indexOf('`', i + 1);
          const bis = ende < 0 ? n : ende;
          unterbefehl(text.slice(i + 1, bis));
          s += '$(…)';
          i = bis + 1;
        } else {
          s += text[i];
          i++;
        }
      }
      i++;
      wort = (wort ?? '') + s;
      continue;
    }
    if (c === '$' && text[i + 1] === '(') {
      const [inhalt, weiter] = klammerInhalt(text, i + 2);
      unterbefehl(inhalt);
      wort = (wort ?? '') + '$(…)';
      i = weiter;
      continue;
    }
    if (c === '`') {
      const ende = text.indexOf('`', i + 1);
      const bis = ende < 0 ? n : ende;
      unterbefehl(text.slice(i + 1, bis));
      wort = (wort ?? '') + '$(…)';
      i = bis + 1;
      continue;
    }
    if (c === '\n') {
      teilEnde();
      i = heredocsUeberspringen(text, i + 1, heredocs);
      heredocs = [];
      continue;
    }
    if (c === ' ' || c === '\t' || c === '\r') { wortEnde(); i++; continue; }
    if (c === '#' && wort === null) {
      const ende = text.indexOf('\n', i);
      i = ende < 0 ? n : ende;
      continue;
    }
    if (c === '&' && text[i + 1] === '>') { // &> datei, &>> datei
      wortEnde();
      i += text[i + 2] === '>' ? 3 : 2;
      zielWeg = true;
      continue;
    }
    if (c === '&' || c === '|' || c === ';' || c === '(' || c === ')') {
      teilEnde();
      i += (c !== '(' && c !== ')' && (text[i + 1] === c || (c === '|' && text[i + 1] === '&'))) ? 2 : 1;
      continue;
    }
    if (c === '<' || c === '>') {
      if (wort !== null && /^\d+$/.test(wort)) wort = null; // 2>…: die Nummer gehört zur Umleitung
      else wortEnde();
      if (text.startsWith('<<<', i)) { i += 3; zielWeg = true; continue; }
      if (c === '<' && text[i + 1] === '<') {
        const [heredoc, weiter] = heredocMarke(text, i + 2);
        if (heredoc.marke) heredocs.push(heredoc);
        i = weiter;
        continue;
      }
      i++;
      if (text[i] === '>' || text[i] === '|') i++;
      if (text[i] === '&') {
        i++;
        if (/[\d-]/.test(text[i] ?? '')) { while (/[\d-]/.test(text[i] ?? '')) i++; continue; }
      }
      zielWeg = true;
      continue;
    }
    if ((c === '{' || c === '}') && wort === null && /[\s;&|]/.test(text[i + 1] ?? ' ')) { i++; continue; }
    wort = (wort ?? '') + c;
    i++;
  }
  teilEnde();
}

// Liest die Endmarke nach << oder <<- (mit oder ohne Anführungszeichen).
function heredocMarke(text, start) {
  let i = start;
  let tabs = false;
  if (text[i] === '-') { tabs = true; i++; }
  while (text[i] === ' ' || text[i] === '\t') i++;
  let marke = '';
  while (i < text.length && !/[\s;&|<>()]/.test(text[i])) {
    if (!['"', "'", '\\'].includes(text[i])) marke += text[i];
    i++;
  }
  return [{ marke, tabs }, i];
}

// Überspringt die Körper offener Heredocs ab dem Zeilenanfang `start`, jeweils bis zur Zeile mit der Endmarke.
function heredocsUeberspringen(text, start, heredocs) {
  let i = start;
  for (const { marke, tabs } of heredocs) {
    while (i < text.length) {
      const ende = text.indexOf('\n', i);
      const bis = ende < 0 ? text.length : ende;
      const zeile = text.slice(i, bis);
      i = ende < 0 ? text.length : ende + 1;
      if ((tabs ? zeile.replace(/^\t+/, '') : zeile).trimEnd() === marke) break;
    }
  }
  return i;
}

// Inhalt von $( … ) bis zur passenden Klammer. Anführungszeichen und Heredocs darin zählen nicht mit.
function klammerInhalt(text, start) {
  let tiefe = 1;
  let i = start;
  let heredocs = [];
  while (i < text.length) {
    const c = text[i];
    if (c === "'") {
      const ende = text.indexOf("'", i + 1);
      i = ende < 0 ? text.length : ende + 1;
      continue;
    }
    if (c === '"') {
      i++;
      while (i < text.length && text[i] !== '"') i += text[i] === '\\' ? 2 : 1;
      i++;
      continue;
    }
    if (c === '\\') { i += 2; continue; }
    if (c === '<' && text[i + 1] === '<' && text[i + 2] !== '<') {
      const [heredoc, weiter] = heredocMarke(text, i + 2);
      if (heredoc.marke) heredocs.push(heredoc);
      i = weiter;
      continue;
    }
    if (c === '\n') {
      i = heredocsUeberspringen(text, i + 1, heredocs);
      heredocs = [];
      continue;
    }
    if (c === '(') tiefe++;
    else if (c === ')' && --tiefe === 0) return [text.slice(start, i), i + 1];
    i++;
  }
  return [text.slice(start), text.length];
}
