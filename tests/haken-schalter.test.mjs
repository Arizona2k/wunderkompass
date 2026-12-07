// Vergleicht die Schaltertabelle der Vorsätze (`VORSATZ` in .claude/hooks/befehl-teile.mjs) mit den echten Programmen
// im Container und in der CI (beide Ubuntu 24.04). Fehlt in der Tabelle ein Schalter mit Wert, liest der Wächter den Wert
// als Programm: `sudo -u root pkill node` ging so durch (Werkzeug-PR E, Schritt 3d; Idee 2 der Code-Prüfung, Schritt 3f).
// Kurzschalter: Die getopt-Zeichenkette der Tabelle steht genau so in der Programmdatei. Lange Schalter: Die Tabelle
// stimmt mit dem Hilfetext überein (`--x=WERT` mit Wert, `--x[=WERT]` freiwillig, sonst ohne). Wo Hilfe und Programm
// voneinander abweichen, steht die geprobte Ausnahme unten. Ein Programm, das hier fehlt, wird übersprungen.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { VORSATZ } from '../.claude/hooks/befehl-teile.mjs';

// Hilfe und Programm weichen ab; jede Zeile am Programm geprobt (07.12.2026, Ubuntu 24.04).
const AUSNAHMEN = {
  // In sudos Schaltertabelle, aber nicht in der Hilfe unter Linux (--auth-type und --login-class gibt es nur unter BSD,
  // sudo zeigt dann die Kurzhilfe; --no-update nimmt es still an).
  sudo: { '--auth-type': 'lang', '--login-class': 'lang', '--no-update': 'ohne' },
  // Die Hilfe zeigt --max-lines=[MAX-LINES]; `xargs --max-lines echo hi` führt echo aus, der Wert ist also freiwillig.
  xargs: { '--max-lines': 'optional' },
  // Die Hilfe zeigt `--pid <pid>`; die PID ist aber ein Operand (`chrt --pid 1` zeigt die Werte von PID 1).
  chrt: { '--pid': 'ohne' },
  // Kein getopt-Schalter: flock prüft `-c` und `--command` nur an zweiter Stelle (flock DATEI -c CODE), siehe `nach`.
  flock: { '--command': undefined },
  // Die Hilfe zeigt `--setuid[=<uid>]`, nsenter verlangt aber einen Wert („requires an argument“). Die Hilfe zeigt
  // `--wdns=<dir>`; `nsenter --wdns /x true` führt /x aus, der Wert ist also freiwillig.
  nsenter: { '--setuid': 'lang', '--setgid': 'lang', '--wdns': 'optional' },
};
// Lange Schalter liest der Wächter bei strace und parallel bewusst nicht: Jeder hält streng an (parallel baut den Befehl
// ohnehin erst aus den Eingaben).
const LANG_UNGELESEN = new Set(['strace', 'parallel']);
// Nicht im Container; die Tabelle stammt aus der genannten Quelle. Der Runner der CI (ubuntu-24.04) hat parallel
// (Software-Bericht in actions/runner-images); dann gilt es als installiert (Code-Prüfung E, Paket B, B2).
const NICHT_INSTALLIERT = {
  doas: 'OpenDoas, getopt "+a:C:Lnsu:"',
  unbuffer: 'expect: nur -p',
  busybox: 'busybox --help: --list, --list-full, --install, dann das Applet',
  parallel: 'baut den Befehl aus den Eingaben, nie feststellbar',
};
// In bash eingebaut: Vergleich mit `help -s`.
const EINGEBAUT = new Set(['exec', 'command', 'time', 'builtin']);

const pfadVon = programm => {
  try {
    const pfad = execFileSync('sh', ['-c', 'command -v "$1"', 'sh', programm], { encoding: 'utf8' }).trim();
    return pfad.startsWith('/') ? pfad : '';
  } catch {
    return '';
  }
};
const artIn = (eintrag, name) => (eintrag.lang?.includes(name) ? 'lang' : eintrag.optional?.includes(name) ? 'optional' : eintrag.ohne?.includes(name) ? 'ohne' : undefined);
const tabelleLang = eintrag => [...(eintrag.lang ?? []), ...(eintrag.optional ?? []), ...(eintrag.ohne ?? [])];

// Lange Schalter aus dem Hilfetext: `--x[=` freiwillig, `--x=`, `--x <wert>` oder `--x WERT` mit Wert, sonst ohne.
// Zeigt die Hilfe einen Schalter in zwei Formen (sudo `--preserve-env` und `--preserve-env=list`), ist der Wert freiwillig.
function hilfeLesen(text) {
  const arten = new Map();
  for (const m of text.matchAll(/(?<![\w-])(--[a-z][a-z0-9-]*)(\[=|=|\s<|\s[A-Z]{2,})?/g)) {
    const art = m[2] === '[=' ? 'optional' : m[2] ? 'lang' : 'ohne';
    const vorher = arten.get(m[1]);
    arten.set(m[1], vorher && vorher !== art ? 'optional' : art);
  }
  return arten;
}

// Kurzschalter aus einer getopt-Zeichenkette: Buchstabe mit `:` nimmt einen Wert, mit `::` einen freiwilligen.
const kurzLesen = kurz => {
  const flaggen = new Set();
  const mitWert = new Set();
  for (const m of kurz.replace(/^\+/, '').matchAll(/(.)(:{0,2})/gs)) (m[2] ? mitWert : flaggen).add(m[1]);
  return { flaggen, mitWert };
};

const programme = Object.entries(VORSATZ).map(([programm, eintrag]) => ({ programm, eintrag, pfad: EINGEBAUT.has(programm) ? '' : pfadVon(programm) }));
const linux = process.platform === 'linux';

// Maßstab ist der Container, in dem gebaut wird. Dem Runner der CI können Programme fehlen (belegt: parallel) oder
// zusätzlich da sein (busybox liegt im Ubuntu-Abbild, im Container nicht): Fehlende meldet der Test dort nur, und
// Programme aus NICHT_INSTALLIERT vergleicht er dort nicht, ihre Zeile steht nach der Quelle, nicht nach dem Paket des
// Runners (Code-Prüfung E, Paket B, B2; Schlussprüfung E, V1).
const inCI = Boolean(process.env.CI);

test('Schaltertabelle: jeder Vorsatz ist installiert, eingebaut oder mit Quelle als fehlend vermerkt', { skip: !linux && 'nur unter Linux' }, t => {
  for (const { programm, pfad } of programme) {
    if (EINGEBAUT.has(programm) || pfad || NICHT_INSTALLIERT[programm]) continue;
    if (inCI) t.diagnostic(`${programm} fehlt auf dem Runner der CI, im Container geprüft`);
    else assert.fail(`${programm} fehlt hier: installieren oder mit Quelle in NICHT_INSTALLIERT eintragen`);
  }
  for (const programm of Object.keys(NICHT_INSTALLIERT)) assert.ok(VORSATZ[programm], `${programm} steht in NICHT_INSTALLIERT, aber nicht in VORSATZ`);
});

test('Schaltertabelle: die getopt-Zeichenkette steht genau so in der Programmdatei', { skip: !linux && 'nur unter Linux' }, t => {
  for (const { programm, eintrag, pfad } of programme) {
    if (!pfad || eintrag.kurz === '+') continue; // `+` allein: keine Kurzschalter, nichts zu suchen
    if (inCI && NICHT_INSTALLIERT[programm]) { t.diagnostic(`${programm} liegt auf dem Runner der CI, im Container nicht: Zeile nach der Quelle, nicht verglichen`); continue; }
    const datei = readFileSync(pfad);
    assert.ok(datei.includes(Buffer.from(`\0${eintrag.kurz}\0`)), `${programm}: ${JSON.stringify(eintrag.kurz)} steht nicht in ${pfad}`);
    t.diagnostic(`${programm}: Kurzschalter wie in ${pfad}`);
  }
});

test('Schaltertabelle: lange Schalter wie im Hilfetext', { skip: !linux && 'nur unter Linux' }, t => {
  for (const { programm, eintrag, pfad } of programme) {
    if (!pfad || LANG_UNGELESEN.has(programm)) continue;
    if (inCI && NICHT_INSTALLIERT[programm]) { t.diagnostic(`${programm} liegt auf dem Runner der CI, im Container nicht: Zeile nach der Quelle, nicht verglichen`); continue; }
    const lauf = spawnSync(pfad, ['--help'], { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C', LANGUAGE: '' }, timeout: 10_000 });
    const hilfe = hilfeLesen(`${lauf.stdout}\n${lauf.stderr}`);
    assert.ok(hilfe.size > 0, `${programm} --help zeigt keine langen Schalter`);
    const ausnahmen = AUSNAHMEN[programm] ?? {};
    for (const [name, art] of hilfe) {
      const soll = name in ausnahmen ? ausnahmen[name] : art;
      assert.equal(artIn(eintrag, name), soll, `${programm} ${name}: Hilfe „${art}“, Tabelle „${artIn(eintrag, name) ?? 'fehlt'}“`);
    }
    for (const name of tabelleLang(eintrag)) {
      if (!hilfe.has(name)) assert.equal(artIn(eintrag, name), ausnahmen[name], `${programm} ${name} steht in der Tabelle, aber nicht in der Hilfe`);
    }
    t.diagnostic(`${programm}: ${hilfe.size} lange Schalter wie in der Hilfe`);
  }
  for (const [programm, ausnahmen] of Object.entries(AUSNAHMEN)) {
    for (const [name, art] of Object.entries(ausnahmen)) assert.equal(artIn(VORSATZ[programm], name), art, `Ausnahme ${programm} ${name} passt nicht zur Tabelle`);
  }
});

test('Schaltertabelle: eingebaute Befehle wie in `help -s` von bash', { skip: !linux && 'nur unter Linux' }, () => {
  for (const programm of EINGEBAUT) {
    const zeile = execFileSync('bash', ['-c', 'help -s "$1"', 'bash', programm], { encoding: 'utf8' });
    const flaggen = new Set();
    const mitWert = new Set();
    // [-cl] sind Schalter ohne Wert, [-a name] einer mit Wert.
    for (const m of zeile.matchAll(/\[-([A-Za-z]+)( [a-z]+)?\]/g)) for (const zeichen of m[1]) (m[2] ? mitWert : flaggen).add(zeichen);
    const tabelle = kurzLesen(VORSATZ[programm].kurz);
    assert.deepEqual([...tabelle.flaggen].sort(), [...flaggen].sort(), `${programm}: Schalter ohne Wert (${zeile.trim()})`);
    assert.deepEqual([...tabelle.mitWert].sort(), [...mitWert].sort(), `${programm}: Schalter mit Wert (${zeile.trim()})`);
  }
});

test('Schaltertabelle: der Hilfeleser erkennt die Formen der Hilfetexte', () => {
  const arten = hilfeLesen(['  -u, --user=USER  als USER', '      --chdir <dir>', '  -E, --preserve-env', '      --preserve-env=list', '  --eof[=END]', '  -k, --kill-after DURATION', '  -h, --help', '  file--name'].join('\n'));
  assert.deepEqual(Object.fromEntries(arten), { '--user': 'lang', '--chdir': 'lang', '--preserve-env': 'optional', '--eof': 'optional', '--kill-after': 'lang', '--help': 'ohne' });
});
