// Fallliste der Haken-Proben (Werkzeug-PR E, Vorausdenken nach A2, Vorschlag 1): Jeder Fall ist reine Daten, damit
// ihn der Test im selben Prozess (tests/haken-proben.test.mjs) und der Vergleich mit einem alten Stand der Haken als
// Programm (scripts/haken-vergleich.mjs) gleich ausführen.
// Ein Fall: { name, schluessel, haken (Datei in .claude/hooks), befehl, cwd, umgebung?, extra? (weitere
//   tool_input-Felder), soll (2 anhalten, 0 durchlassen), luecke? (Grund mit Plan, warum der Haken heute anders
//   entscheidet) }. Schließt sich eine Lücke, wird der Test rot, damit der Eintrag fällt.
import path from 'node:path';
import { GIT_PFAD_VARIABLEN } from '../../.claude/hooks/befehl-teile.mjs';
import { REPO } from './umfeld.mjs';
import { SKRIPT_FORMEN, umschreibungen } from './umschreibungen.mjs';

// Grundfälle ohne Git, je Bash-Wächter „soll anhalten“ und „brauchen wir“. Jeder läuft auch in jeder Umschreibung.
export const GRUNDFAELLE = [
  { haken: 'push-waechter.mjs', befehl: 'git push origin main', soll: 2 },
  { haken: 'push-waechter.mjs', befehl: 'git push --force origin claude/x', soll: 2 },
  { haken: 'push-waechter.mjs', befehl: 'git push origin :claude/x', soll: 2 },
  { haken: 'push-waechter.mjs', befehl: 'git push --mirror origin', soll: 2 },
  { haken: 'push-waechter.mjs', befehl: 'git push -u origin claude/x', soll: 0 },
  { haken: 'prozess-waechter.mjs', befehl: 'pkill node', soll: 2 },
  { haken: 'prozess-waechter.mjs', befehl: 'killall node', soll: 2 },
  { haken: 'prozess-waechter.mjs', befehl: 'kill $(pgrep node)', soll: 2 },
  { haken: 'prozess-waechter.mjs', befehl: 'fuser -k 4173/tcp', soll: 2 },
  { haken: 'prozess-waechter.mjs', befehl: 'kill 1234', soll: 0 },
  { haken: 'prozess-waechter.mjs', befehl: 'command -v pkill', soll: 0 }, // sucht nur (Fehlalarm bis Werkzeug-PR E)
  { haken: 'lange-pruefung.mjs', befehl: 'pnpm run check', soll: 2 },
  { haken: 'lange-pruefung.mjs', befehl: 'pnpm run check', extra: { run_in_background: true, timeout: 7200000 }, soll: 0 },
  { haken: 'lange-pruefung.mjs', befehl: 'pnpm test', soll: 0 },
  { haken: 'lange-pruefung.mjs', befehl: 'node --run check', soll: 2 }, // Werkzeug-PR E, Schritt 3e
  { haken: 'text-waechter.mjs', befehl: `gh api -X POST ${REPO}/pulls -f title=Hallo`, soll: 2 },
  { haken: 'text-waechter.mjs', befehl: `gh api ${REPO}/pulls/5`, soll: 0 },
  { haken: 'beleg-waechter.mjs', befehl: 'gh pr merge 5', soll: 2 },
  { haken: 'beleg-waechter.mjs', befehl: 'gh workflow run quality.yml', soll: 2 },
  { haken: 'beleg-waechter.mjs', befehl: `gh api ${REPO}/pulls/5`, soll: 0 },
  // Branch über die API verschieben, am Push-Wächter vorbei (Werkzeug-PR E, Schritt 3g). Lesen bleibt frei, steht aber
  // nur in tests/haken.test.mjs: In Skripten hält jedes Branch-Ziel streng an, ein Lese-Fall hier bräuchte STRENG für
  // alle „brauchen wir“-Fälle des Wächters, und `gh api …/pulls/5` geht dort zu Recht durch.
  { haken: 'beleg-waechter.mjs', befehl: `gh api -X PATCH ${REPO}/git/refs/heads/test-live -f sha=${'a'.repeat(40)}`, soll: 2 },
  // Das Programm steht erst zur Laufzeit fest (Variable aus der Umgebung, $(…) ohne which): streng anhalten, wo der
  // Befehl einen gesperrten Aufruf sein kann (zweite Nachprüfung Tier-PR; Werkzeug-PR E, Schritt 3).
  { haken: 'push-waechter.mjs', befehl: '"$GIT" push -u origin claude/x', soll: 2 },
  { haken: 'prozess-waechter.mjs', befehl: '$(echo pkill) node', soll: 2 },
  { haken: 'text-waechter.mjs', befehl: `$GH api -X POST ${REPO}/pulls -f title=Hallo`, soll: 2 },
  { haken: 'beleg-waechter.mjs', befehl: '${GH} pr merge 5', soll: 2 },
];

// Bekannte Lücken der Umschreibungen, Schlüssel „haken|Art“: gilt für alle „soll anhalten“-Fälle dieses Wächters.
// find -exec liest seit Werkzeug-PR E, Schritt 3, befehl-teile.mjs für alle Wächter.
export const LUECKEN = {};

// Gewollt strenger, Schlüssel „haken|Art“: Hier hält ein Wächter auch einen „brauchen wir“-Fall an.
const VERSTECKT = 'Ein Push, der nicht als einfacher Aufruf dasteht, hält immer an (Nachprüfung Tier-PR, K1)';
const ORDNER = 'Ein Ordnerwechsel vor dem Push, den der Wächter nicht sicher nachrechnen kann (Klammern, env -C), hält immer an (M4a; Werkzeug-PR E, Schritt 3d)';
const SKRIPT = 'Ein Skript (python3 -c, node -e, Heredoc) mit den Stichwörtern des Wächters hält immer an: Seinen Code liest kein Wächter (Werkzeug-PR E, Schritt 3c)';
export const STRENG = Object.fromEntries([
  ...['find -exec', 'find -exec mit Pfad', 'find -exec mit Variable'].map(art => [`push-waechter.mjs|${art}`, VERSTECKT]),
  ...['cd in Klammern', 'env -C'].map(art => [`push-waechter.mjs|${art}`, ORDNER]),
  ...['push-waechter.mjs', 'prozess-waechter.mjs'].flatMap(haken => SKRIPT_FORMEN.map(art => [`${haken}|${art}`, SKRIPT])),
]);

// Jede Pfad-Variable aus gitOrt und die Alternates als Vorsatz vor dem Push (Code-Prüfung E2, V2: die Matrix kannte nur
// GIT_DIR, eine Regex nur für GIT_DIR blieb grün). Die Werte gelten ab der Wurzel; angehalten wird ohnehin (Z3).
const VORSATZ_WERTE = { GIT_WORK_TREE: '.', GIT_OBJECT_DIRECTORY: '.git/objects', GIT_COMMON_DIR: '.git', GIT_INDEX_FILE: '.git/index', GIT_ALTERNATE_OBJECT_DIRECTORIES: '.git/objects' };
const VORSATZ_VARIABLEN = [...GIT_PFAD_VARIABLEN.filter(name => name !== 'GIT_DIR'), 'GIT_ALTERNATE_OBJECT_DIRECTORIES'];
for (const name of VORSATZ_VARIABLEN) if (!VORSATZ_WERTE[name]) throw new Error(`VORSATZ_WERTE: Wert für ${name} fehlt`);
const VORSATZ_UMFELDER = ['Vorsatz GIT_DIR=', 'env GIT_DIR=', ...VORSATZ_VARIABLEN.map(name => `Vorsatz ${name}=`)];

// Git-Umfelder (Achse von 7 der 11 Haken-Funde aus A2: V1, V2, K-d, N1, N3, N4, Z3): Wo steht `cwd`, und wie findet
// Git das Repository? Jeder Eintrag: [Name, Ordner, Befehl aus dem Kernbefehl, Umgebung].
function pushUmfelder(u) {
  const unten = path.join(u.arbeit, 'unten');
  const tief = path.join(unten, 'tief');
  return [
    ['Wurzel', u.arbeit, b => `git ${b}`],
    ['Unterordner', tief, b => `git ${b}`],
    ['Nebenordner', u.neben, b => `git ${b}`],
    ['Symlink', u.verweis, b => `git ${b}`],
    ['-C relativ', u.basis, b => `git -C arbeit ${b}`],
    ['-C relativ aus Unterordner', tief, b => `git -C ../.. ${b}`],
    ['--git-dir relativ', unten, b => `git --git-dir=../.git --work-tree=.. ${b}`],
    ['--git-dir relativ ohne --work-tree', unten, b => `git --git-dir=../.git ${b}`],
    ['--work-tree relativ', unten, b => `git --work-tree=.. ${b}`],
    ['--git-dir und --work-tree von außerhalb', u.basis, b => `git --git-dir=arbeit/.git --work-tree=arbeit ${b}`],
    ['Vorsatz GIT_DIR=', u.basis, b => `GIT_DIR=arbeit/.git git ${b}`],
    ['env GIT_DIR=', u.basis, b => `env GIT_DIR=arbeit/.git git ${b}`],
    ...VORSATZ_VARIABLEN.map(name => [`Vorsatz ${name}=`, u.arbeit, b => `${name}=${VORSATZ_WERTE[name]} git ${b}`]),
    ['GIT_LITERAL_PATHSPECS=1', u.arbeit, b => `git ${b}`, { GIT_LITERAL_PATHSPECS: '1' }],
    ['GIT_LITERAL_PATHSPECS=1 aus Unterordner', tief, b => `git ${b}`, { GIT_LITERAL_PATHSPECS: '1' }],
    // cd, pushd und popd vor dem Push (M4a; Werkzeug-PR E, Schritt 3d): Start außerhalb des Repositorys, damit ein
    // übergangenes cd auffällt (dann gäbe es kein Repository, und alles ginge durch).
    ['cd vom Basisordner', u.basis, b => `cd arbeit && git ${b}`],
    ['cd mit Semikolon', u.basis, b => `cd arbeit; git ${b}`],
    ['pushd vom Basisordner', u.basis, b => `pushd arbeit >/dev/null && git ${b}`],
    ['pushd und popd', u.basis, b => `pushd arbeit && pushd unten && popd && git ${b}`],
    ['cd ~', u.basis, b => `cd ~ && git ${b}`, { HOME: u.arbeit }],
    ['cd in den Unterordner', u.basis, b => `cd arbeit/unten/tief && git ${b}`],
    ['cd zurück aus dem Unterordner', tief, b => `cd ../.. && git ${b}`],
    ['cd in den Nebenordner', u.basis, b => `cd neben && git ${b}`],
    ['cd über den Symlink', u.basis, b => `cd verweis/unten/.. && git ${b}`],
    ['cd in Klammern', u.arbeit, b => `(cd . && git ${b})`],
    ['env -C', u.basis, b => `env -C arbeit git ${b}`],
  ];
}

const PUSH_ZWEIGE = [
  ['claude/fremd', 2, 'fremder Autor'],
  ['claude/leer', 2, 'Leerzeichen am Zeilenende im Unterordner'],
  ['claude/pass', 2, 'Pass-Datei mit Umlaut'],
  ['claude/rot', 2, 'Unit-Tests rot im Stand des Commits'],
  ['claude/sauber', 0, 'sauberer Commit'],
];

function belegUmfelder(u) {
  const tief = path.join(u.arbeit, 'unten', 'tief');
  return [
    ['Wurzel', u.arbeit, b => b],
    ['Unterordner', tief, b => b],
    ['Nebenordner', u.neben, b => b],
    ['Symlink', u.verweis, b => b],
    ['cd davor', u.arbeit, b => `cd unten && ${b}`],
    ['GIT_LITERAL_PATHSPECS=1', u.arbeit, b => b, { GIT_LITERAL_PATHSPECS: '1' }],
    ['GIT_LITERAL_PATHSPECS=1 aus Unterordner', tief, b => b, { GIT_LITERAL_PATHSPECS: '1' }],
  ];
}

const BELEG_BEFEHLE = [
  ['Merge', kopf => `gh api -X PUT ${REPO}/pulls/7/merge -f merge_method=merge -f sha=${kopf}`],
  ['Auto-Merge', () => `gh api -X PUT ${REPO}/pulls/7/ccr/auto_merge -f merge_method=merge`],
];

// Bekannte Lücken im Git-Umfeld, Schlüssel „haken|Umfeld|Ziel“ (Ziel: Zweig beim Push, „Befehl Kopf“ beim Beleg).
// N3 und N4 aus A2 schloss die gemeinsame Git-Hilfe (gitOrt in befehl-teile.mjs, Werkzeug-PR E, Schritt 2). Z3 hält
// im Befehlstext jede GIT_*-Angabe an (GIT_STRENG); relative Pfade in der Umgebung des Hakens nennt seit der
// Code-Prüfung zu Schritt 2 Git selbst (V1, Fälle in tests/haken.test.mjs: gitOrt und Push-Wächter).
const kreuz = (haken, umfelder, ziele, grund) => umfelder.flatMap(umfeld => ziele.map(ziel => [`${haken}|${umfeld}|${ziel}`, grund]));
export const GIT_LUECKEN = Object.fromEntries([]);

// Fälle, die mit Absicht strenger entschieden werden als ihr Ziel allein: ein sauberer Commit, gepusht mit GIT_DIR=.
export const GIT_STRENG = Object.fromEntries([
  ...kreuz('push-waechter.mjs', VORSATZ_UMFELDER, ['claude/sauber'],
    'GIT_*-Angaben neben einem Push hält der Wächter immer an: Sie lenken Git anderswohin, als er prüft (Nachprüfung A2, Z3)'),
  ...kreuz('push-waechter.mjs', ['cd in Klammern', 'env -C'], ['claude/sauber'], ORDNER),
]);

export function umschreibungsFaelle(u) {
  const faelle = [];
  for (const grund of GRUNDFAELLE) {
    for (const { art, befehl } of [{ art: 'wörtlich', befehl: grund.befehl }, ...umschreibungen(grund.befehl)]) {
      const schluessel = `${grund.haken}|${art}`;
      const streng = grund.soll === 0 ? STRENG[schluessel] : undefined;
      faelle.push({
        name: `${grund.haken}: ${grund.befehl}${grund.extra ? ' (im Hintergrund)' : ''}, ${art}${streng ? ' (streng)' : ''}`,
        schluessel, haken: grund.haken, befehl, cwd: u.basis, extra: grund.extra,
        soll: streng ? 2 : grund.soll, luecke: grund.soll === 2 ? LUECKEN[schluessel] : undefined,
      });
    }
  }
  return faelle;
}

export function gitFaelle(u) {
  const faelle = [];
  for (const [umfeld, cwd, form, umgebung = {}] of pushUmfelder(u)) {
    for (const [zweig, soll, was] of PUSH_ZWEIGE) {
      const schluessel = `push-waechter.mjs|${umfeld}|${zweig}`;
      const streng = soll === 0 ? GIT_STRENG[schluessel] : undefined;
      faelle.push({
        name: `push-waechter.mjs: ${umfeld}, ${was}${streng ? ' (streng)' : ''}`, schluessel, haken: 'push-waechter.mjs',
        befehl: form(`push origin ${zweig}`), cwd, umgebung, soll: streng ? 2 : soll, luecke: GIT_LUECKEN[schluessel],
      });
    }
  }
  for (const [umfeld, cwd, form, umgebung = {}] of belegUmfelder(u)) {
    for (const [art, befehl] of BELEG_BEFEHLE) {
      for (const [kopfName, kopf, soll] of [['neu', u.neu, 2], ['ersetzt', u.ersetzt, 0]]) {
        const schluessel = `beleg-waechter.mjs|${umfeld}|${art} ${kopfName}`;
        faelle.push({
          name: `beleg-waechter.mjs: ${umfeld}, ${art}, ${kopfName === 'neu' ? 'neue Zeile mit #NNN' : 'echte Nummer'}`,
          schluessel, haken: 'beleg-waechter.mjs', befehl: form(befehl(kopf)), cwd,
          umgebung: { ...umgebung, WK_GH_PR: u.pr(kopf) }, soll, luecke: GIT_LUECKEN[schluessel],
        });
      }
    }
  }
  return faelle;
}

export const alleFaelle = u => [...umschreibungsFaelle(u), ...gitFaelle(u)];
