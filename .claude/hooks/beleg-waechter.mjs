#!/usr/bin/env node
// Beleg-Wächter (PreToolUse, Bash). Hält GitHub-Aufrufe an, die einen ungeprüften Stand weitergeben würden:
//   1. Handstart der Vollprüfung (gh api … actions/workflows/<workflow>/dispatches -f ref=<branch>): nur, wenn für den
//      gepushten Stand des Branch die ganze Prüfkette grün belegt ist (scripts/beleg.mjs: lokaler Beleg aus
//      `pnpm run check` oder grüner Pflicht-Check auf GitHub). Anlass: zweimal Vollprüfung ohne lokale Prüfkette,
//      beide Male späte Funde (Technik-Prüfung Schriften, 01.12.2026, D1). Ist der Branch lokal weiter: erst pushen.
//   2. Merge (gh api -X PUT …/pulls/<n>/merge -f sha=<volle SHA>): nur, wenn alle Läufe auf GitHub für diese SHA fertig
//      und grün sind, der PR nach test-live geht (seine Basis lässt sich ändern), keinen Platzhalter #NNN neu bringt,
//      sein Titel keinen Zustand trägt und die Vollprüfung grün ist (alle drei unten). Den Pflicht-Check erzwingt
//      GitHub selbst, die Engine-Schnellprüfung nicht; CLAUDE.md verlangt, dass ein roter Lauf vor dem Merge geklärt wird.
//   3. Auto-Merge einschalten (…/pulls/<n>/ccr/auto_merge, jede Methode außer GET und DELETE): nur, wenn alle Läufe
//      außer dem Pflicht-Check fertig und grün sind, der PR nach test-live geht, kein Platzhalter #NNN neu kommt, der
//      Titel keinen Zustand trägt und die Vollprüfung grün ist; der Pflicht-Check darf noch
//      laufen, aber nicht rot sein (CLAUDE.md: „Auto-Merge darum erst einschalten, wenn auch Engine-Schnellprüfung und
//      Vollprüfung grün sind“). Grenze: Nach dem Einschalten prüft niemand einen späteren Push; GitHub wartet dann nur auf den
//      Pflicht-Check. Darum danach nicht mehr pushen.
//   4. Branches ändern sich nur mit git push, den der Push-Wächter prüft (Werkzeug-PR E, Schritt 3g; Nebenfund der
//      Code-Prüfung, 01.12.2026). Streng angehalten wird jeder schreibende Aufruf an git/refs und git/ref (Branch
//      anlegen, verschieben, löschen), branches/… (umbenennen, Schutz), contents/… (Commit auf einen Branch),
//      rulesets, pulls/<n>/update-branch und das Repository selbst (Standardbranch, Löschen); dazu dieselben Ziele
//      über GraphQL, curl, wget oder ein Skript und gh repo edit, rename, delete, sync, archive und gh pr update-branch.
//      Lesen bleibt frei, außer mit curl und wget (die Methode liest der Wächter dort nicht; lesen geht mit gh api).
//   5. gh alias set und import: Ein Kurzname versteckt einen gh-Aufruf, den kein Wächter liest (Code-Prüfung E).
// Je Prüfung zählt nur ihr neuester Lauf: Ein Handstart legt auf derselben SHA eine zweite Check-Suite an. Merge und
// Auto-Merge verlangen außerdem mindestens einen Lauf „Engine-Schnellprüfung“: Steht nur der Pflicht-Check da, hat die
// Schnellprüfung noch nicht begonnen (Schlussprüfung, K6).
// Platzhalter für die PR-Nummer (Werkzeug-PR A4): In CHANGELOG, STATUS und BACKLOG steht `PR #NNN`, solange es den PR
// nicht gibt. Merge und Auto-Merge halten an, solange der PR eine neue Zeile damit bringt; in Backticks zählt er nicht
// (so steht die Regel selbst da). Anlass: In „Zurück im Spiel“ stand eine erwartete Nummer schon an elf Stellen, bevor
// es den PR gab. Verglichen wird lokal (git diff <Basis des PR>...<Kopf>), nicht über `patch` aus …/pulls/<n>/files:
// GitHub gibt dort 30 Dateien je Seite und lässt `patch` bei langen Zeilen ganz weg (PR #135); fehlt ein Stand lokal,
// hält der Wächter an. Die Basis ist die Spitze von test-live beim letzten Push; ein Merge von test-live in den Branch
// bringt darum keine fremden Zeilen mit.
// Titel mit Zustand (PR #151): Der Titel eines früh geöffneten Entwurfs endete auf „(Entwurf)“ und blieb nach
// ready_for_review stehen; beim Merge wurde er zum Text des Merge-Commits (Einstellung merge_commit_message PR_TITLE).
// Merge und Auto-Merge halten darum an, wenn der Titel, den GitHub jetzt nennt, auf „(Entwurf)“, „(Entwurf, …)“,
// „(Zwischenstand …)“, „(WIP)“ oder „(Draft)“ endet, mit „[Entwurf]“, „Entwurf:“, „WIP“ oder „Draft“ beginnt oder
// #NNN außerhalb von Backticks enthält. Kein eigener Aufruf: Der PR ist für den Platzhalter schon geladen. Bei einem
// Squash mit eigenem Titel (/nach-merge, Schritt 4) zählt der PR-Titel nicht für den Commit; angehalten wird
// trotzdem, denn GitHub zeigt den Titel weiter. Grenzen: Den eigenen commit_title eines Squash liest dieser Wächter
// nicht (der Text-Wächter nur auf Modell- und Suitennamen). Bei Auto-Merge zählt der Titel beim Einschalten; ein
// späteres Umbenennen prüft niemand, wie einen späteren Push (Schlussprüfung PR #152, B1 und B2).
// Vollprüfung als Pflicht (Werkzeug-PR „Vollprüfung als Pflicht“, 15.12.2026; Vorausdenken PR #153, 9.2): Vorher lief
// sie von Hand nur nach Ermessen (Kartenaufbau, Startseite, Testhilfen), und späte Funde kamen erst am Phasenende.
// Merge und Auto-Merge verlangen darum für jede Gruppe aus tests/browser/shards.mjs einen Lauf „Vollprüfung (<Browser>
// <Gruppe>)“ mit Ergebnis success, entweder auf dem Kopf selbst oder auf einem früheren Stand desselben Branch, der sich
// vom Kopf nur in Übertrags-Pfaden unterscheidet (uebertragbar in scripts/beleg.mjs: Unterlagen, Anleitungen,
// Haken, Unit-Tests und Haken-Proben). Frühere Stände sind die erfolgreichen Handstarte von quality.yml auf dem Branch des PR
// (actions/workflows/…/runs), die neuesten zuerst, höchstens VORGAENGER_HOECHSTENS an ihren Läufen geprüft; es zählen
// nur erfolgreiche Handstarte und von ihnen die Läufe ihres Commits. Frei bleibt ein PR, der gegenüber seiner Basis nur
// Übertrags-Pfade ändert (git diff --name-only <Basis>...<Kopf>, lokal wie beim Platzhalter). Grenzen: Ein früherer
// Stand zählt nur, wenn er lokal vorhanden ist; nach einem Merge von test-live in den Branch zählen dessen Änderungen
// mit, und es braucht eine neue Vollprüfung.
// Gesamtfrist: Merge und Auto-Merge fragen GitHub bis zu acht Mal und rufen git oft auf. Jeder Aufruf bekommt darum
// höchstens die Restzeit bis FRIST; ist sie um, hält der Wächter an. Überschreitet ein Haken die 120 s aus
// .claude/settings.json, lässt Claude Code den Befehl still durch (geprobt mit Claude Code 2.1.337, 07.12.2026,
// Bauplan A2). Die Vollprüfung von Hand (1.) fragt GitHub über scripts/beleg.mjs mit dessen eigenen Fristen.
//
// Erkannt wird nach einer Positivliste (Code-Prüfung, 01.12.2026, Idee 1): Schreibt ein gh-api-Aufruf an einen
// Endpunkt mit „merge“ oder „dispatch“ und passt zu keiner der drei Formen oben, hält der Wächter an. Gelesen wird wie
// gh selbst (gh 2.89, mit GH_DEBUG=api nachgeprüft): Schalter auch vor dem Unterbefehl (gh -X PUT api …), gebündelte
// Kurzschalter (-iXPUT, -if ref=…), %-kodierte Endpunkte. Streng angehalten werden außerdem gh pr merge und
// gh workflow run (CLAUDE.md: GitHub nur über gh api), --input bei Merge und Vollprüfung, Platzhalter ({owner}),
// alles, was erst zur Laufzeit feststeht ($…) und den Endpunkt, die Methode, die SHA oder den Branch betrifft, und
// curl oder wget an GitHub mit merge oder dispatch in der Adresse (Schlussprüfung, V1: Der Proxy meldet curl selbst an).
// Exit 2 hält den Aufruf an, der Grund geht an Claude. Unerwartete Fehler halten an, wenn ein solcher Aufruf erkannt
// wurde oder der Befehl verdächtig aussieht; sonst lässt der Wächter alles durch. Den Befehl zerlegt befehl-teile.mjs.
// Die Prüfung steckt in `pruefen(eingabe, umgebung)` (Tests rufen sie direkt auf, mit einem Ersatz-gh im PATH der
// Umgebung); den Hauptteil macht `hakenStarten`.
import { execFileSync } from 'node:child_process';
import { anhalten, befehlLesen, DURCH, ghApi, ghStellen, gitOrt, hakenStarten, Halt, pfadLesen, SKRIPT_HINWEIS, skriptMit, skriptStelle, suchText } from './befehl-teile.mjs';

const PFLICHT_CHECK = 'Required quality checks';
const SCHNELLPRUEFUNG = 'Engine-Schnellprüfung';
const GRUEN = new Set(['success', 'skipped', 'neutral']);
const LESEN = new Set(['GET', 'HEAD']);
// Endpunkte, die der Wächter kennen muss, und Befehle, die auf merge oder dispatch hindeuten.
const RELEVANT = /merge|dispatch/i;
// Ziele, die einen Branch, seinen Schutz, die Regeln oder den Standardbranch ändern (Kopfkommentar, 4): als Pfad nach
// pfadLesen und als Stichwort im Text (Programm erst zur Laufzeit, curl, Skripte).
const BRANCH_PFAD = /^repos\/[^/]+\/[^/]+(\/(git\/refs?|branches|contents|rulesets)(\/.*)?|\/pulls\/[^/]+\/update-branch)?$/i;
const BRANCH_TEXT = /git\/refs?\b|\/branches\/|\/contents\/|\/rulesets\b|update-branch|default_branch/i;
const VERDAECHTIG = new RegExp(`merge|dispatch|%[0-9a-f]{2}|${BRANCH_TEXT.source}`, 'i');
const GRAPHQL_MERGE = /mergePullRequest|enablePullRequestAutoMerge|enqueuePullRequest|mergeBranch/i;
const GRAPHQL_BRANCH = /createRef|updateRefs?\b|deleteRef|createCommitOnBranch|(create|update|delete)BranchProtectionRule|(create|update|delete)RepositoryRuleset|updateRepository\b|updatePullRequestBranch|updatePullRequest\b/i;
// gh-Unterbefehle, die einen Branch oder das Repository ändern (gh 2.89, `gh repo --help`, `gh pr --help`).
const GH_REPO_AENDERN = new Set(['edit', 'rename', 'delete', 'sync', 'archive', 'unarchive']);
const BRANCH_WEG = 'Branches ändern sich nur mit git push (Push-Wächter, CLAUDE.md „Git“); Schutz, Regeln und Standardbranch ändert der Nutzer auf GitHub.';
// Fristen (Kopfkommentar, Gesamtfrist): je Anfrage an GitHub, je git-Aufruf und für die ganze Prüfung, mit Abstand
// unter den 120 s des Hakens in .claude/settings.json. WK_BELEG_FRIST_MS in der Umgebung kann die Gesamtfrist nur
// verkürzen (für den Test), nie verlängern.
const ZEIT_JE_ANFRAGE = 15_000;
const ZEIT_JE_GIT = 10_000;
const FRIST = 100_000;
// Höchstens so viele Vorgänger mit grüner Vollprüfung werden an ihren Läufen geprüft (je bis zu zwei Anfragen).
const VORGAENGER_HOECHSTENS = 2;
const VOLLPRUEFUNG = 'Vollprüfung';
const WORKFLOW = 'quality.yml';
const PLATZHALTER_DATEIEN = ['CHANGELOG.md', 'STATUS.md', 'BACKLOG.md'];
const PLATZHALTER = /#NNN\b/;
// Zustand oder Platzhalter im PR-Titel (Kopfkommentar, PR #151): „(Entwurf)“, „(Entwurf, …)“, „(Zwischenstand …)“,
// „(WIP)“, „(Draft)“ am Ende; „[Entwurf]“, „[WIP]“, „[Draft]“, „Entwurf:“, „WIP“, „Draft“ am Anfang; #NNN irgendwo
// (Backticks nimmt titelPruefen vorher heraus). „(Entwurf für 3b2)“ ist Inhalt, darum nach „Entwurf“ nur ein Komma;
// „Draft-PRs …“ und „WIP-Grenze …“ auch, darum nach „WIP“ und „Draft“ am Anfang nur Leerzeichen, „:“, „]“ oder Ende.
const TITEL_ZUSTAND = /\((?:Entwurf(?:,[^)]*)?|Zwischenstand[^)]*|WIP|Draft)\)\s*$|^\s*(?:\[(?:Entwurf|WIP|Draft)\]|Entwurf\s*:|\[?(?:WIP|Draft)(?=[\s:\]]|$))|#NNN\b/i;

function stopp(grund) {
  throw new Halt(`Beleg-Wächter: ${grund}\n(CLAUDE.md, „GitHub nur über gh api“ und Arbeitsablauf; Befehle im Kurzbefehl /pr; docs/fehler-nicht-wiederholen.md.)`);
}

// Umgebung der gerade laufenden Prüfung, für gh und git (gesetzt in `pruefen`). Prüfungen laufen nie gleichzeitig: Der
// Haken prüft einen Befehl je Prozess, die Tests warten jede Prüfung ab.
let UMGEBUNG = process.env;
// Ende der Gesamtfrist (Date.now()-Wert), gesetzt in `pruefen`.
let ENDE = Infinity;

// Gesamtfrist in ms: FRIST; WK_BELEG_FRIST_MS kann sie nur verkürzen. Ausgelagert, damit der Test beide Grenzen ohne
// Warten prüft (Code-Prüfung PR #158, K1).
export function gesamtfrist(umgebung) {
  const kuerzer = Number(umgebung.WK_BELEG_FRIST_MS);
  return kuerzer > 0 ? Math.min(kuerzer, FRIST) : FRIST;
}

// Zeit für den nächsten Aufruf: höchstens `je`, höchstens die Restzeit bis `ende`; ist sie um, hält der Wächter an.
// Bei genau 0 auch: `timeout: 0` hieße für execFileSync „ohne Frist“.
export function fristBis(ende, je, jetzt = Date.now()) {
  const rest = ende - jetzt;
  if (rest <= 0) stopp(`Die Prüfung braucht länger als ${Math.round(FRIST / 1000)} s; der Haken hat höchstens 120 s, danach ließe Claude Code den Befehl still durch. Im Zweifel halte ich an; bitte noch einmal versuchen.`);
  return Math.min(je, rest);
}

function frist(je) {
  return fristBis(ENDE, je);
}

// Liefert { art, … } für einen Aufruf, der geprüft werden muss, sonst null.
function erkennen(woerter, roh) {
  const programm = woerter[0] ?? '';
  if (programm.includes('$') && VERDAECHTIG.test(roh)) {
    stopp(`Das Programm steht erst zur Laufzeit fest („${programm}“), und der Befehl enthält merge, dispatch oder ein Branch-Ziel. Bitte gh ausschreiben.`);
  }
  if (programm === 'curl' || programm === 'wget') {
    // Steht die Adresse ganz oder teilweise in einer Variable (U=…; curl -X PUT $U), reicht github.com und das
    // Stichwort irgendwo im Befehl (Nachprüfung, N1). GraphQL und der Standardbranch stehen im Inhalt, nicht in der
    // Adresse: gesucht im Aufruf selbst, mit einer Variable darin im ganzen Befehl.
    const variable = woerter.some(wort => wort.includes('$'));
    const inhalt = variable ? roh : woerter.join(' ');
    const github = /github\.com/i.test(inhalt);
    const trifft = muster => woerter.some(wort => /github\.com/i.test(wort) && muster.test(pfadLesen(wort) ?? wort)) || (github && variable && muster.test(roh));
    if (trifft(RELEVANT) || (github && GRAPHQL_MERGE.test(inhalt))) {
      stopp(`${programm} an einen GitHub-Endpunkt mit merge oder dispatch kann ich nicht prüfen. GitHub nur über gh api, in einer Form aus dem Kurzbefehl /pr.`);
    }
    // Auch Lesen: Die Methode liest der Wächter bei curl und wget nicht; lesen geht mit gh api (Schritt 3g).
    // Dazu das Repository selbst (repos/o/r: umbenennen, löschen, Standardbranch; Code-Prüfung E, Paket B, B5).
    if (trifft(BRANCH_TEXT) || trifft(BRANCH_PFAD) || (github && (GRAPHQL_BRANCH.test(inhalt) || /default_branch/i.test(inhalt)))) {
      stopp(`${programm} an Branches, Inhalte, Regeln oder Einstellungen eines GitHub-Repositorys kann ich nicht prüfen. GitHub nur über gh api; lesen geht damit. ${BRANCH_WEG}`);
    }
  }
  if (programm !== 'gh') return null;
  // Jedes Wort, das ein Unterbefehl sein kann, einmal als Unterbefehl lesen: In gh -t api api … ist das erste „api“
  // der Wert von -t (Schlussprüfung, K1). Eine Lesart, die einen Fund liefert oder anhält, gilt.
  for (const stelle of ghStellen(woerter)) {
    const fund = lesart(woerter, stelle);
    if (fund) return fund;
  }
  return null;
}

function lesart(woerter, stelle) {
  const rest = woerter.slice(stelle + 1);
  if (woerter[stelle] === 'pr' && rest.includes('merge')) stopp('„gh pr merge“ geht hier nicht und umgeht die Prüfung. Merge nur mit gh api -X PUT …/pulls/<n>/merge -f sha=<volle SHA> (Kurzbefehl /pr).');
  // Ein gh-Alias versteckt einen api-Aufruf hinter einem Kurznamen (gh alias set mm 'api -X PUT …/merge'; danach
  // gh mm 7): Den Kurznamen liest kein Wächter. Aliase anlegen geht darum nicht (Code-Prüfung E, Paket A, S1; Paket B, S2).
  if (woerter[stelle] === 'alias' && rest.some(wort => wort === 'set' || wort === 'import')) {
    stopp(`„gh alias ${rest.find(wort => wort === 'set' || wort === 'import')}“ versteckt einen gh-Aufruf hinter einem Kurznamen, den kein Wächter liest. Bitte gh ausschreiben.`);
  }
  if (woerter[stelle] === 'workflow' && rest.includes('run')) stopp('„gh workflow run“ umgeht die Prüfung. Vollprüfung von Hand nur mit gh api -X POST …/actions/workflows/quality.yml/dispatches -f ref=<branch> (Kurzbefehl /pr).');
  const aendern = woerter[stelle] === 'repo' ? rest.find(wort => GH_REPO_AENDERN.has(wort)) : woerter[stelle] === 'pr' && rest.includes('update-branch') ? 'update-branch' : null;
  if (aendern) stopp(`„gh ${woerter[stelle]} ${aendern}“ ändert einen Branch oder das Repository am Push-Wächter vorbei. ${BRANCH_WEG}`);
  if (woerter[stelle] !== 'api') return null;

  const { methode, endpunkt, felder, dateiFelder, eingabe, unbekannt } = ghApi(woerter, stelle);
  const text = woerter.join(' ');
  const zitat = `„${text.slice(0, 140)}${text.length > 140 ? ' …' : ''}“`;
  if (endpunkt === null) {
    if (VERDAECHTIG.test(text)) stopp(`Den Endpunkt finde ich nicht (${zitat}). Bitte ausschreiben.`);
    return null;
  }
  const pfad = pfadLesen(endpunkt);
  const lesen = LESEN.has(methode);
  if (pfad === null) {
    if (!lesen) stopp(`Den Endpunkt kann ich nicht lesen (${zitat}, %-Kodierung). Bitte ausschreiben.`);
    return null;
  }
  if (pfad === 'graphql') {
    if (GRAPHQL_MERGE.test(text)) stopp('Merge oder Auto-Merge über GraphQL umgeht die Prüfung (und GraphQL geht hier nicht). Bitte die REST-Aufrufe aus dem Kurzbefehl /pr nehmen.');
    if (GRAPHQL_BRANCH.test(text)) stopp(`Diese GraphQL-Änderung trifft einen Branch, seine Regeln oder das Repository (und GraphQL geht hier nicht). ${BRANCH_WEG}`);
    if (eingabe || dateiFelder.has('query')) stopp('Eine GraphQL-Abfrage aus einer Datei kann ich nicht prüfen. Bitte die Abfrage ausschreiben (GraphQL geht hier ohnehin nicht).');
    return null;
  }
  if (lesen) return null;
  // Erst zur Laufzeit bekannt: frei nur hinter einem ausgeschriebenen repos/<Besitzer>/<Name>/<Bereich>/, und nur in
  // Bereichen ohne Merge, Vollprüfung und Branch-Ziele (issues/$N/comments ja, pulls/$N/…, actions/…, git/… nein).
  if (pfad.includes('$')) {
    const fest = pfad.slice(0, pfad.indexOf('$'));
    const bereich = fest.match(/^repos\/[^/]+\/[^/]+\/([a-z_-]+)\//)?.[1];
    if (!bereich || ['pulls', 'actions', 'git', 'branches', 'contents', 'rulesets'].includes(bereich) || RELEVANT.test(fest)) {
      stopp(`Der Endpunkt steht erst zur Laufzeit fest (${zitat}). Bitte ausschreiben, damit ich den Aufruf prüfen kann.`);
    }
    return null;
  }
  if (BRANCH_PFAD.test(pfad)) stopp(`Dieser Aufruf ändert einen Branch, seinen Schutz, die Regeln oder das Repository über die GitHub-API (${methode} ${pfad}), am Push-Wächter vorbei. ${BRANCH_WEG}`);
  if (!RELEVANT.test(pfad)) return null;
  if (methode.includes('$')) stopp(`Die Methode steht erst zur Laufzeit fest (${zitat}). Bitte ausschreiben.`);
  if (unbekannt.length) stopp(`Den Schalter ${unbekannt.join(', ')} kenne ich nicht (${zitat}). Bitte die Schreibweise aus dem Kurzbefehl /pr nehmen oder den Wächter erweitern.`);
  const repo = pfad.match(/^repos\/([^/]+\/[^/]+)\//)?.[1] ?? null;
  const pr = pfad.match(/^repos\/[^/]+\/[^/]+\/pulls\/([^/]+)\/(merge|ccr\/auto_merge)$/);
  if (pr?.[2] === 'ccr/auto_merge') return methode === 'DELETE' ? null : { art: 'auto-merge', repo, nummer: pr[1] };
  const merge = pr?.[2] === 'merge' && methode === 'PUT';
  const vollpruefung = /^repos\/[^/]+\/[^/]+\/actions\/workflows\/[^/]+\/dispatches$/.test(pfad) && methode === 'POST';
  if (!merge && !vollpruefung) {
    stopp(`Diesen Aufruf kenne ich nicht (${zitat}): Er schreibt (${methode}) an einen Endpunkt mit merge oder dispatch. Bitte eine Form aus dem Kurzbefehl /pr nehmen oder den Wächter erweitern.`);
  }
  // Mit --input gehen die Felder in die Adresse, der Inhalt kommt aus der Datei (gh api --help).
  if (eingabe) stopp(`${merge ? 'Merge' : 'Vollprüfung'} mit --input kann ich nicht prüfen, der Inhalt steht in der Datei. Bitte ${merge ? '-f sha=<volle SHA>' : '-f ref=<branch>'} ausschreiben.`);
  return merge ? { art: 'merge', repo, nummer: pr[1], sha: felder.sha } : { art: 'vollpruefung', repo, ref: felder.ref };
}

function gh(endpunkt) {
  return JSON.parse(execFileSync('gh', ['api', endpunkt], { env: UMGEBUNG, encoding: 'utf8', timeout: frist(ZEIT_JE_ANFRAGE), stdio: ['ignore', 'pipe', 'pipe'] }));
}

// Repository und Wurzel des Befehls (gitOrt, befehl-teile.mjs): Git-Aufrufe laufen ab der Wurzel, mit absoluten Pfaden
// und ohne GIT_*_PATHSPECS (Nachprüfung A2, N3).
// null: kein Repository. Ein anderer Git-Fehler hält an (Beleg-Wächter ließe einen unerwarteten Fehler sonst durch).
function gitOrtFuer(ordner, was) {
  try {
    return gitOrt(ordner, {
      umgebung: UMGEBUNG,
      ausfuehren: (programm, args, optionen) => execFileSync(programm, args, { encoding: 'utf8', timeout: frist(ZEIT_JE_GIT), maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'], ...optionen }),
    });
  } catch (fehler) {
    if (fehler instanceof Halt) throw fehler;
    return stopp(`${was}: ${String(fehler.message).split('\n')[0]}. Im Zweifel halte ich an.`);
  }
}

// Je Name nur der neueste Lauf (höchste ID). filter=latest wählt nur je Check-Suite, und ein Handstart der
// Vollprüfung legt auf derselben SHA eine zweite Suite mit eigenem Pflicht-Check an (Code-Prüfung, W1: SHA 81a1f9d
// hatte ihn einmal abgebrochen, einmal grün). Dieselbe Regel gilt in scripts/beleg.mjs.
function neuesteJeName(liste) {
  const je = new Map();
  for (const lauf of liste) {
    const alt = je.get(lauf.name);
    if (!alt || (lauf.id ?? 0) >= (alt.id ?? 0)) je.set(lauf.name, lauf);
  }
  return [...je.values()];
}

function laeufe(repo, sha, was) {
  const alle = [];
  try {
    for (let seite = 1; seite <= 2; seite++) {
      const antwort = gh(`repos/${repo}/commits/${sha}/check-runs?filter=latest&per_page=100&page=${seite}`);
      alle.push(...(antwort.check_runs ?? []));
      if (alle.length >= (antwort.total_count ?? 0) || (antwort.check_runs ?? []).length < 100) break;
    }
  } catch (fehler) {
    if (fehler instanceof Halt) throw fehler;
    stopp(`${was}: Die Läufe für ${sha.slice(0, 7)} konnte ich bei GitHub nicht nachfragen (${String(fehler.message).split('\n')[0]}). Bitte noch einmal versuchen.`);
  }
  return neuesteJeName(alle);
}

function prLesen(repo, nummer, was) {
  try {
    return gh(`repos/${repo}/pulls/${nummer}`);
  } catch (fehler) {
    if (fehler instanceof Halt) throw fehler;
    return stopp(`${was}: Den PR konnte ich bei GitHub nicht nachfragen (${String(fehler.message).split('\n')[0]}). Bitte noch einmal versuchen.`);
  }
}

// Neue Zeilen mit dem Platzhalter #NNN, die der PR in CHANGELOG, STATUS oder BACKLOG bringt (Kopfkommentar, A4).
function platzhalterPruefen(was, pr, kopf, ordner, nummer) {
  const basis = pr?.base?.sha;
  if (!/^[0-9a-f]{40}$/.test(basis ?? '')) stopp(`${was}: GitHub nannte keine Basis des PR. Ohne sie kann ich den Platzhalter #NNN nicht prüfen.`);
  const ort = gitOrtFuer(ordner, was);
  if (!ort) stopp(`${was}: ${ordner} liegt in keinem Git-Repository. Ob der PR den Platzhalter #NNN neu bringt, vergleiche ich lokal. Bitte im Arbeitsordner aufrufen.`);
  const { git } = ort;
  const fehlt = [basis, kopf].filter(sha => {
    try { git('cat-file', '-e', `${sha}^{commit}`); return false; } catch (fehler) { if (fehler instanceof Halt) throw fehler; return true; }
  });
  if (fehlt.length) {
    const refs = [pr.base?.ref, pr.head?.ref].filter(ref => /^[\w./-]+$/.test(ref ?? '')).join(' ') || '<basis> <branch>';
    stopp(`${was}: Der Stand ${fehlt.map(sha => sha.slice(0, 7)).join(' und ')} fehlt hier (${ordner}). Ob der PR den Platzhalter #NNN neu bringt, vergleiche ich lokal. Bitte erst holen: git fetch origin ${refs}`);
  }
  let diff;
  try {
    // Pfade ab der Wurzel des Repositorys, auch wenn der Aufruf in einem Unterordner läuft (sonst ist der Vergleich leer
    // und nichts hält an; Schlussprüfung A2, V1): git läuft ab der Wurzel (gitOrt). Das frühere :(top) entfiel als
    // doppelte Sicherung, die kein Test sehen konnte (Gegenprobe a4-platzhalter-im-unterordner, Werkzeug-PR E).
    diff = git('-c', 'core.quotepath=off', 'diff', '--no-color', '--no-ext-diff', '--no-renames', '--unified=0', '--src-prefix=a/', '--dst-prefix=b/', `${basis}...${kopf}`, '--', ...PLATZHALTER_DATEIEN);
  } catch (fehler) {
    if (fehler instanceof Halt) throw fehler;
    stopp(`${was}: Den Vergleich ${basis.slice(0, 7)}...${kopf.slice(0, 7)} konnte ich nicht lesen (${String(fehler.message).split('\n')[0]}). Im Zweifel halte ich an.`);
  }
  // Kopfzeilen (---/+++) stehen nur zwischen „diff --git“ und dem ersten @@; eine Zeile „++ …“ im Text wäre sonst
  // nicht von „+++ b/…“ zu unterscheiden.
  const funde = [];
  let datei = null;
  let imKopf = false;
  let zeile = 0;
  for (const text of diff.split('\n')) {
    if (text.startsWith('diff --git ')) { imKopf = true; datei = null; continue; }
    const abschnitt = text.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if (abschnitt) { imKopf = false; zeile = Number(abschnitt[1]); continue; }
    if (imKopf) {
      if (text.startsWith('+++ b/')) datei = text.slice(6);
      continue;
    }
    if (!text.startsWith('+')) continue;
    const inhalt = text.slice(1);
    if (PLATZHALTER.test(inhalt.replace(/`[^`]*`/g, ''))) funde.push(`${datei}, Zeile ${zeile}: „${inhalt.trim().slice(0, 80)}“`);
    zeile += 1;
  }
  if (funde.length) {
    stopp(`${was}: Der PR bringt den Platzhalter #NNN für die PR-Nummer in ${funde.length === 1 ? 'eine neue Zeile' : `${funde.length} neue Zeilen`}: ${funde.slice(0, 5).join('; ')}${funde.length > 5 ? '; …' : ''}. Bitte durch die echte Nummer ersetzen (PR #${nummer}), committen, pushen und die CI abwarten. In Backticks zählt er nicht.`);
  }
  // Basis und Kopf sind jetzt lokal belegt; die Vollprüfung vergleicht mit demselben Git.
  return git;
}

const namen = liste => liste.map(run => `„${run.name}“ (${run.conclusion ?? run.status})`).join(', ');

function pruefeLaeufe(repo, sha, was, pflichtDarfLaufen) {
  const liste = laeufe(repo, sha, was);
  if (liste.length === 0) stopp(`${was}: Für ${sha.slice(0, 7)} gibt es auf GitHub noch keine Läufe. Erst die CI abwarten.`);
  const rot = liste.filter(run => run.status === 'completed' && !GRUEN.has(run.conclusion));
  if (rot.length) {
    stopp(`${was}: Auf GitHub ist für ${sha.slice(0, 7)} rot: ${namen(rot)}. Erst klären (Ursache, Gegenmittel, Lauf neu), dann noch einmal. Soll trotz rotem Lauf gemergt werden, entscheidet das der Nutzer auf GitHub selbst.`);
  }
  if (!liste.some(run => run.name.startsWith(SCHNELLPRUEFUNG))) {
    stopp(`${was}: Für ${sha.slice(0, 7)} hat die „${SCHNELLPRUEFUNG}“ auf GitHub noch nicht begonnen (Läufe: ${namen(liste)}). Erst abwarten.`);
  }
  const offen = liste.filter(run => run.status !== 'completed' && !(pflichtDarfLaufen && run.name === PFLICHT_CHECK));
  if (offen.length) stopp(`${was}: Auf GitHub läuft für ${sha.slice(0, 7)} noch: ${namen(offen)}. Erst abwarten.`);
  return liste;
}

// Vollprüfung als Pflicht (Kopfkommentar). `liste`: die neuesten Läufe je Name auf dem Kopf (pruefeLaeufe).
async function vollpruefungPruefen(was, repo, pr, kopf, git, liste) {
  let erwartet, uebertragbar;
  try {
    const { SHARDS, shardsOf } = await import('../../tests/browser/shards.mjs');
    ({ uebertragbar } = await import('../../scripts/beleg.mjs'));
    erwartet = Object.keys(SHARDS).flatMap(engine => shardsOf(engine).map(gruppe => `${VOLLPRUEFUNG} (${engine} ${gruppe})`));
  } catch (fehler) {
    stopp(`${was}: tests/browser/shards.mjs oder scripts/beleg.mjs lässt sich nicht laden (${String(fehler?.message).split('\n')[0]}). Im Zweifel halte ich an.`);
  }
  if (!erwartet.length) stopp(`${was}: tests/browser/shards.mjs nennt keine Gruppe der Vollprüfung. Im Zweifel halte ich an.`);
  const dateien = (von, bis, dreiPunkte) => {
    try {
      return git('-c', 'core.quotepath=off', 'diff', '--name-only', '--no-renames', '-z', dreiPunkte ? `${von}...${bis}` : von, ...(dreiPunkte ? [] : [bis])).split('\0').filter(Boolean);
    } catch (fehler) {
      if (fehler instanceof Halt) throw fehler;
      return stopp(`${was}: Den Vergleich ${von.slice(0, 7)}${dreiPunkte ? '...' : '..'}${bis.slice(0, 7)} konnte ich nicht lesen (${String(fehler?.message).split('\n')[0]}). Im Zweifel halte ich an.`);
    }
  };
  const mehr = liste => liste.filter(datei => !uebertragbar(datei));
  const imPr = mehr(dateien(pr.base.sha, kopf, true));
  if (!imPr.length) return;
  const fehltAuf = laeufeDort => erwartet.filter(name => !laeufeDort.some(run => run.name === name && run.status === 'completed' && run.conclusion === 'success'));
  const fehlt = fehltAuf(liste);
  if (!fehlt.length) return;

  // Vorgänger: erfolgreiche Handstarte auf dem Branch des PR, die neuesten zuerst.
  const ref = pr?.head?.ref ?? '';
  const hinweise = [];
  if (/^[\w./-]+$/.test(ref)) {
    let starts = [];
    try {
      starts = gh(`repos/${repo}/actions/workflows/${WORKFLOW}/runs?event=workflow_dispatch&branch=${encodeURIComponent(ref)}&status=success&per_page=20`).workflow_runs ?? [];
    } catch (fehler) {
      if (fehler instanceof Halt) throw fehler;
      stopp(`${was}: Die Handstarte der Vollprüfung auf ${ref} konnte ich bei GitHub nicht nachfragen (${String(fehler.message).split('\n')[0]}). Bitte noch einmal versuchen.`);
    }
    const gesehen = new Set([kopf]);
    let geprueft = 0;
    for (const start of [...starts].sort((a, b) => (b.id ?? 0) - (a.id ?? 0))) {
      const sha = start.head_sha;
      if (start.status !== 'completed' || start.conclusion !== 'success' || !/^[0-9a-f]{40}$/.test(sha ?? '') || gesehen.has(sha)) continue;
      gesehen.add(sha);
      try {
        git('cat-file', '-e', `${sha}^{commit}`);
      } catch (fehler) {
        if (fehler instanceof Halt) throw fehler;
        hinweise.push(`${sha.slice(0, 7)} fehlt hier (git fetch origin ${ref})`);
        continue;
      }
      // Verglichen werden die Stände selbst, nicht der Weg dazwischen: Derselbe Code ist derselbe Code (wie in
      // scripts/beleg.mjs). Ein Merge von test-live dazwischen zählt so mit.
      const anders = mehr(dateien(sha, kopf, false));
      if (anders.length) {
        hinweise.push(`${sha.slice(0, 7)} unterscheidet sich vom Kopf in mehr als Übertrags-Pfaden (${anders.slice(0, 3).join(', ')}${anders.length > 3 ? ', …' : ''})`);
        continue;
      }
      if (geprueft++ >= VORGAENGER_HOECHSTENS) break;
      const dort = fehltAuf(laeufe(repo, sha, was));
      if (!dort.length) return;
      hinweise.push(`auf ${sha.slice(0, 7)} fehlt: ${dort.join(', ')}`);
    }
  } else {
    hinweise.push(`der Branch des PR („${ref}“) ist nicht lesbar`);
  }
  stopp(`${was}: Für ${kopf.slice(0, 7)} ist die Vollprüfung nicht grün belegt (fehlt: ${fehlt.join(', ')}). Der PR ändert mehr als Übertrags-Pfade (${imPr.slice(0, 3).join(', ')}${imPr.length > 3 ? ', …' : ''}). Bitte von Hand starten und abwarten (Kurzbefehl /pr, Schritt 5)${hinweise.length ? `; ältere Handstarte: ${hinweise.slice(0, 3).join('; ')}` : ''}.`);
}

// Gemergt wird nur nach test-live (CLAUDE.md, „Git“). Die Basis eines PR lässt sich ändern (PATCH …/pulls/<n> mit
// base=main); darum zählt die Basis, die GitHub jetzt nennt (Code-Prüfung E, Paket B, S1).
function zielPruefen(was, pr) {
  const ziel = pr?.base?.ref;
  if (ziel !== 'test-live') stopp(`${was}: Der PR geht nach „${ziel ?? '?'}“. Gemergt wird nur nach test-live; main ändert nur der Nutzer (CLAUDE.md, „Git“).`);
}

// Titel mit Zustand (Kopfkommentar, PR #151). Bei „Entwurf“ zählen nur die Klammer am Ende und „[Entwurf]“ oder
// „Entwurf:“ am Anfang: „Entwurf „Kniffliger spielen““ (#106) und „Bauplan-Entwurf“ sind Inhalte, kein Zustand. In
// Backticks zählt nichts, wie beim Platzhalter in den Dateien: „Beleg-Wächter hält `#NNN` im Titel an“ nennt die Regel.
function titelPruefen(was, pr, repo, nummer) {
  const titel = String(pr?.title ?? '');
  const fund = titel.replace(/`[^`]*`/g, '').match(TITEL_ZUSTAND);
  if (fund) {
    const warum = /#NNN/i.test(fund[0]) ? 'Der Platzhalter gehört durch die echte PR-Nummer ersetzt' : 'Den Zustand zeigt GitHub selbst';
    stopp(`${was}: Der Titel „${titel.slice(0, 100)}“ enthält „${fund[0].trim()}“. ${warum}, und der Titel wird zum Text des Merge-Commits. Bitte erst den Titel ändern (als Datei: gh api -X PATCH repos/${repo}/pulls/${nummer} -F title=@<datei>), dann noch einmal.`);
  }
}

async function fundPruefen(fund, ordner) {
  // Platzhalter wie {owner}/{repo} oder {branch} füllt gh aus dem Ordner, in dem es läuft; der Wächter läuft woanders.
  if (!fund.repo || /[{}]/.test(fund.repo)) stopp('Den Endpunkt bitte mit repos/<Besitzer>/<Name>/… ausschreiben (ohne Platzhalter).');
  if (fund.art === 'merge') {
    const was = `Vor dem Merge von PR #${fund.nummer}`;
    if (!/^\d+$/.test(fund.nummer)) stopp(`${was}: Bitte die PR-Nummer ausschreiben.`);
    if (!fund.sha) stopp(`${was}: „-f sha=<volle SHA des PR-Kopfs>“ fehlt (Kurzbefehl /pr).`);
    if (!/^[0-9a-f]{40}$/.test(fund.sha)) stopp(`${was}: „sha=${fund.sha}“ ist keine ausgeschriebene volle SHA. Bitte die 40 Zeichen einsetzen.`);
    const pr = prLesen(fund.repo, fund.nummer, was);
    const git = platzhalterPruefen(was, pr, fund.sha, ordner, fund.nummer);
    zielPruefen(was, pr);
    titelPruefen(was, pr, fund.repo, fund.nummer);
    const liste = pruefeLaeufe(fund.repo, fund.sha, was, false);
    await vollpruefungPruefen(was, fund.repo, pr, fund.sha, git, liste);
    return;
  }
  if (fund.art === 'auto-merge') {
    const was = `Vor dem Einschalten von Auto-Merge für PR #${fund.nummer}`;
    if (!/^\d+$/.test(fund.nummer)) stopp(`${was}: Bitte die PR-Nummer ausschreiben.`);
    const pr = prLesen(fund.repo, fund.nummer, was);
    const sha = pr?.head?.sha;
    if (!/^[0-9a-f]{40}$/.test(sha ?? '')) stopp(`${was}: GitHub nannte keinen Kopf des PR.`);
    const git = platzhalterPruefen(was, pr, sha, ordner, fund.nummer);
    zielPruefen(was, pr);
    titelPruefen(was, pr, fund.repo, fund.nummer);
    const liste = pruefeLaeufe(fund.repo, sha, was, true);
    await vollpruefungPruefen(was, fund.repo, pr, sha, git, liste);
    return;
  }
  // Vollprüfung von Hand: Sie läuft auf dem gepushten Stand des Branch.
  const was = 'Vor der Vollprüfung';
  const ref = (fund.ref ?? '').replace(/^refs\/heads\//, '');
  if (!ref) stopp(`${was}: „-f ref=<branch>“ fehlt. Bitte den Branch ausschreiben.`);
  if (/[${}]/.test(ref)) stopp(`${was}: „ref=${ref}“ steht erst zur Laufzeit fest. Bitte den Branch ausschreiben.`);
  let sha;
  try { sha = gh(`repos/${fund.repo}/branches/${ref}`).commit?.sha; } catch (fehler) {
    if (fehler instanceof Halt) throw fehler;
    stopp(`${was}: Den Stand von ${ref} auf GitHub konnte ich nicht nachfragen (${String(fehler.message).split('\n')[0]}). Gepusht? Sonst noch einmal versuchen.`);
  }
  if (!/^[0-9a-f]{40}$/.test(sha ?? '')) stopp(`${was}: GitHub nannte keinen Stand für ${ref}.`);
  const ort = gitOrtFuer(ordner, was);
  const wurzel = ort?.wurzel ?? null;
  const git = (...args) => ort.git(...args).trim();
  if (wurzel) {
    try {
      const head = git('rev-parse', 'HEAD');
      if (git('branch', '--show-current') === ref && head !== sha) {
        git('merge-base', '--is-ancestor', sha, head);
        stopp(`${was}: ${ref} ist lokal auf ${head.slice(0, 7)}, gepusht ist ${sha.slice(0, 7)}. Die Vollprüfung liefe auf dem gepushten Stand. Erst pushen.`);
      }
    } catch (fehler) {
      if (fehler?.status === undefined) throw fehler;
    }
  }
  let belegFuer;
  try {
    ({ belegFuer } = await import('../../scripts/beleg.mjs'));
  } catch (fehler) {
    stopp(`${was}: scripts/beleg.mjs lässt sich nicht laden (${String(fehler.message).split('\n')[0]}). Im Zweifel halte ich an.`);
  }
  const { belegt, grund } = belegFuer(sha, { ordner: wurzel ?? UMGEBUNG.CLAUDE_PROJECT_DIR ?? ordner, repo: fund.repo, umgebung: ort?.umgebung ?? UMGEBUNG });
  if (!belegt) stopp(`${was} auf ${ref}: ${grund}`);
}

export async function pruefen(eingabe, umgebung = process.env) {
  UMGEBUNG = umgebung;
  ENDE = Date.now() + gesamtfrist(umgebung);
  try {
    await pruefeBefehl(eingabe);
    return DURCH;
  } catch (fehler) {
    if (fehler instanceof Halt) return anhalten(fehler.message);
    throw fehler;
  } finally {
    UMGEBUNG = process.env;
    ENDE = Infinity;
  }
}

async function pruefeBefehl(eingabe) {
  const befehl = eingabe?.tool_input?.command;
  if (typeof befehl !== 'string') return;
  // Kein Vorfilter auf den rohen Text: g''h und g\h sind für die Shell gh (Code-Prüfung, k1).
  let funde;
  try {
    const { teile, skripte } = befehlLesen(befehl);
    // merge, dispatch und github.com sucht erkennen im Text ohne Anführungszeichen: ${GH} pr me""rge ging vorher durch
    // (Werkzeug-PR E, Schritt 3f, gefunden mit der Umschreibung „Anführungszeichen im Wort“).
    funde = teile.map(woerter => erkennen(woerter, suchText(befehl))).filter(Boolean);
    // Streng: gh oder GitHub mit merge, dispatch, workflow run (Werkzeug-PR E, Schritt 3c) oder einem Branch-Ziel
    // (Schritt 3g) in einem Skript.
    const skript = skriptMit(skripte, befehl, text => /\bgh\b|github/i.test(text)
      && (/merge|dispatch|\bworkflow\b\W+\brun\b/i.test(text) || BRANCH_TEXT.test(text) || GRAPHQL_BRANCH.test(text) || /\brepo\b\W+\b(edit|rename|delete|sync|archive|unarchive)\b/i.test(text)));
    if (skript) stopp(`${skriptStelle(skript)} steht ein Aufruf an GitHub mit merge, dispatch, workflow run oder einem Branch-Ziel. Den kann ich nicht prüfen. Bitte gh api direkt aufrufen, in einer Form aus dem Kurzbefehl /pr. ${SKRIPT_HINWEIS}`);
  } catch (fehler) {
    if (fehler instanceof Halt) throw fehler;
    if (VERDAECHTIG.test(suchText(befehl))) stopp(`Den Befehl konnte ich nicht zerlegen (${String(fehler?.message).split('\n')[0]}), und er enthält merge, dispatch oder ein Branch-Ziel. Im Zweifel halte ich an.`);
    return;
  }
  const ordner = eingabe.cwd || UMGEBUNG.CLAUDE_PROJECT_DIR || process.cwd();
  for (const fund of funde) {
    try {
      await fundPruefen(fund, ordner);
    } catch (fehler) {
      if (fehler instanceof Halt) throw fehler;
      stopp(`unerwarteter Fehler (${String(fehler?.message).split('\n')[0]}). Im Zweifel halte ich an; bitte den Wächter verbessern, nicht umgehen.`);
    }
  }
}

// Ein Absturz außerhalb der Prüfung lässt durch, wie vorher; erkannte Aufrufe hält `pruefeBefehl` selbst an.
export const haken = { name: 'Beleg-Wächter', pruefen, beiFehler: 0 };
await hakenStarten(import.meta.url, haken);
