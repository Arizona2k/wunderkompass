#!/usr/bin/env node
// Beleg-Wächter (PreToolUse, Bash). Hält GitHub-Aufrufe an, die einen ungeprüften Stand weitergeben würden:
//   1. Handstart der Vollprüfung (gh api … actions/workflows/<workflow>/dispatches -f ref=<branch>): nur, wenn für den
//      gepushten Stand des Branch die ganze Prüfkette grün belegt ist (scripts/beleg.mjs: lokaler Beleg aus
//      `pnpm run check` oder grüner Pflicht-Check auf GitHub). Anlass: zweimal Vollprüfung ohne lokale Prüfkette,
//      beide Male späte Funde (Technik-Prüfung Schriften, 01.12.2026, D1). Ist der Branch lokal weiter: erst pushen.
//   2. Merge (gh api -X PUT …/pulls/<n>/merge -f sha=<volle SHA>): nur, wenn alle Läufe auf GitHub für diese SHA fertig
//      und grün sind. Den Pflicht-Check erzwingt GitHub selbst, die Engine-Schnellprüfung nicht; CLAUDE.md verlangt,
//      dass ein roter Lauf vor dem Merge geklärt wird.
//   3. Auto-Merge einschalten (…/pulls/<n>/ccr/auto_merge, jede Methode außer GET und DELETE): nur, wenn alle Läufe
//      außer dem Pflicht-Check fertig und grün sind; der Pflicht-Check darf noch laufen, aber nicht rot sein (CLAUDE.md:
//      „Auto-Merge darum erst einschalten, wenn auch die Engine-Schnellprüfung grün ist“). Grenze: Nach dem Einschalten
//      prüft niemand einen späteren Push; GitHub wartet dann nur auf den Pflicht-Check. Darum danach nicht mehr pushen.
// Je Prüfung zählt nur ihr neuester Lauf: Ein Handstart legt auf derselben SHA eine zweite Check-Suite an. Merge und
// Auto-Merge verlangen außerdem mindestens einen Lauf „Engine-Schnellprüfung“: Steht nur der Pflicht-Check da, hat die
// Schnellprüfung noch nicht begonnen (Schlussprüfung, K6).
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
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { befehlTeile } from './befehl-teile.mjs';

const PFLICHT_CHECK = 'Required quality checks';
const SCHNELLPRUEFUNG = 'Engine-Schnellprüfung';
const GRUEN = new Set(['success', 'skipped', 'neutral']);
const LESEN = new Set(['GET', 'HEAD']);
// Endpunkte, die der Wächter kennen muss, und Befehle, die auf merge oder dispatch hindeuten.
const RELEVANT = /merge|dispatch/i;
const VERDAECHTIG = /merge|dispatch|%[0-9a-f]{2}/i;
const GRAPHQL_MERGE = /mergePullRequest|enablePullRequestAutoMerge|enqueuePullRequest|mergeBranch/i;
// Unterbefehle von gh (gh 2.89, `gh help`). Was davor steht, sind Schalter samt Wert (gh -R o/r pr merge 5).
const GH_BEFEHLE = new Set(['accessibility', 'agent-task', 'alias', 'api', 'attestation', 'auth', 'browse', 'cache', 'co', 'codespace',
  'completion', 'config', 'copilot', 'extension', 'gist', 'gpg-key', 'help', 'issue', 'label', 'licenses', 'org', 'pr', 'preview',
  'project', 'release', 'repo', 'ruleset', 'run', 'search', 'secret', 'ssh-key', 'status', 'variable', 'version', 'workflow']);
// Schalter von gh api (`gh api --help`).
const KURZ_MIT_WERT = new Set(['X', 'F', 'f', 'H', 'q', 'p', 't']);
const KURZ_OHNE_WERT = new Set(['i', 'h']);
const LANG_MIT_WERT = new Set(['--method', '--raw-field', '--field', '--header', '--jq', '--template', '--input', '--hostname', '--cache', '--preview']);
const LANG_OHNE_WERT = new Set(['--include', '--paginate', '--silent', '--slurp', '--verbose', '--help']);
// Höchstens drei Anfragen je Aufruf (Kopf oder Branch, zwei Seiten Läufe), zusammen unter den 120 s des Hakens in
// .claude/settings.json. Ob Claude Code einen Haken nach Ablauf seiner Frist anhält oder durchlässt, ist nicht geprüft.
const ZEIT_JE_ANFRAGE = 15_000;

function stopp(grund) {
  process.stderr.write(`Beleg-Wächter: ${grund}\n(CLAUDE.md, „GitHub nur über gh api“ und Arbeitsablauf; docs/fehler-nicht-wiederholen.md.)\n`);
  process.exit(2);
}

// gh [schalter] api [schalter] <endpunkt> [schalter] → { methode, endpunkt, felder, dateiFelder, eingabe, unbekannt }
function ghApi(woerter, apiStelle) {
  let methode = '';
  let endpunkt = null;
  let eingabe = false;
  let anzahlFelder = 0;
  let nurNamen = false;
  const felder = {};
  const dateiFelder = new Set();
  const unbekannt = [];
  const setze = (schalter, wert) => {
    if (schalter === 'X' || schalter === '--method') methode = wert.toUpperCase();
    else if (schalter === '--input') eingabe = true;
    else if (['f', 'F', '--raw-field', '--field'].includes(schalter)) {
      anzahlFelder += 1;
      const gleich = wert.indexOf('=');
      const name = gleich > 0 ? wert.slice(0, gleich) : wert;
      felder[name] = gleich > 0 ? wert.slice(gleich + 1) : '';
      if ((schalter === 'F' || schalter === '--field') && felder[name].startsWith('@')) dateiFelder.add(name);
    }
  };
  for (let i = 1; i < woerter.length; i++) {
    if (i === apiStelle) continue;
    const wort = woerter[i];
    if (nurNamen || wort === '-' || !wort.startsWith('-')) {
      if (endpunkt === null) endpunkt = wort;
      continue;
    }
    if (wort === '--') { nurNamen = true; continue; }
    if (wort.startsWith('--')) {
      const gleich = wort.indexOf('=');
      const name = gleich > 0 ? wort.slice(0, gleich) : wort;
      if (LANG_MIT_WERT.has(name)) setze(name, gleich > 0 ? wort.slice(gleich + 1) : (woerter[++i] ?? ''));
      else if (!LANG_OHNE_WERT.has(name)) unbekannt.push(name);
      continue;
    }
    // Kurzschalter, auch gebündelt, wie pflag sie liest: -iXPUT, -iX PUT, -if ref=…, -X=PUT.
    for (let j = 1; j < wort.length; j++) {
      const zeichen = wort[j];
      if (KURZ_OHNE_WERT.has(zeichen)) continue;
      if (!KURZ_MIT_WERT.has(zeichen)) { unbekannt.push(`-${zeichen}`); break; }
      const rest = wort.slice(j + 1);
      setze(zeichen, rest ? rest.replace(/^=/, '') : (woerter[++i] ?? ''));
      break;
    }
  }
  if (!methode) methode = eingabe || anzahlFelder ? 'POST' : 'GET';
  return { methode, endpunkt, felder, dateiFelder, eingabe, unbekannt };
}

// Endpunkt wie GitHub ihn sieht: ohne Adresse, Abfrage und Schrägstriche am Rand, %-Kodierung aufgelöst.
function pfadLesen(endpunkt) {
  const roh = endpunkt.replace(/^https?:\/\/api\.github\.com\//i, '').replace(/[?#].*$/s, '');
  try {
    return decodeURIComponent(roh).replace(/^\/+/, '').replace(/\/+$/, '');
  } catch {
    return null;
  }
}

// Liefert { art, … } für einen Aufruf, der geprüft werden muss, sonst null.
function erkennen(woerter, roh) {
  const programm = woerter[0] ?? '';
  if (programm.startsWith('$') && VERDAECHTIG.test(roh)) {
    stopp(`Das Programm steht erst zur Laufzeit fest („${programm}“), und der Befehl enthält merge oder dispatch. Bitte gh ausschreiben.`);
  }
  // Steht die Adresse ganz oder teilweise in einer Variable (U=…; curl -X PUT $U), reicht github.com und merge oder
  // dispatch irgendwo im Befehl (Nachprüfung, N1).
  if ((programm === 'curl' || programm === 'wget') && (woerter.some(wort => /github\.com/i.test(wort) && RELEVANT.test(pfadLesen(wort) ?? wort))
    || (woerter.some(wort => wort.includes('$')) && /github\.com/i.test(roh) && RELEVANT.test(roh)))) {
    stopp(`${programm} an einen GitHub-Endpunkt mit merge oder dispatch kann ich nicht prüfen. GitHub nur über gh api, in einer Form aus CLAUDE.md.`);
  }
  if (programm !== 'gh') return null;
  // Jedes Wort, das ein Unterbefehl sein kann, einmal als Unterbefehl lesen: In gh -t api api … ist das erste „api“
  // der Wert von -t (Schlussprüfung, K1). Eine Lesart, die einen Fund liefert oder anhält, gilt.
  for (let stelle = 1; stelle < woerter.length; stelle++) {
    if (!GH_BEFEHLE.has(woerter[stelle])) continue;
    const fund = lesart(woerter, stelle);
    if (fund) return fund;
  }
  return null;
}

function lesart(woerter, stelle) {
  const rest = woerter.slice(stelle + 1);
  if (woerter[stelle] === 'pr' && rest.includes('merge')) stopp('„gh pr merge“ geht hier nicht und umgeht die Prüfung. Merge nur mit gh api -X PUT …/pulls/<n>/merge -f sha=<volle SHA> (CLAUDE.md).');
  if (woerter[stelle] === 'workflow' && rest.includes('run')) stopp('„gh workflow run“ umgeht die Prüfung. Vollprüfung von Hand nur mit gh api -X POST …/actions/workflows/quality.yml/dispatches -f ref=<branch> (CLAUDE.md).');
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
    if (GRAPHQL_MERGE.test(text)) stopp('Merge oder Auto-Merge über GraphQL umgeht die Prüfung (und GraphQL geht hier nicht). Bitte die REST-Aufrufe aus CLAUDE.md nehmen.');
    if (eingabe || dateiFelder.has('query')) stopp('Eine GraphQL-Abfrage aus einer Datei kann ich nicht prüfen. Bitte die Abfrage ausschreiben (GraphQL geht hier ohnehin nicht).');
    return null;
  }
  if (lesen) return null;
  // Erst zur Laufzeit bekannt: frei nur hinter einem ausgeschriebenen repos/<Besitzer>/<Name>/<Bereich>/, und nur in
  // Bereichen ohne Merge und Vollprüfung (issues/$N/comments ja, pulls/$N/… und actions/… nein).
  if (pfad.includes('$')) {
    const fest = pfad.slice(0, pfad.indexOf('$'));
    const bereich = fest.match(/^repos\/[^/]+\/[^/]+\/([a-z_-]+)\//)?.[1];
    if (!bereich || bereich === 'pulls' || bereich === 'actions' || RELEVANT.test(fest)) {
      stopp(`Der Endpunkt steht erst zur Laufzeit fest (${zitat}). Bitte ausschreiben, damit ich den Aufruf prüfen kann.`);
    }
    return null;
  }
  if (!RELEVANT.test(pfad)) return null;
  if (methode.includes('$')) stopp(`Die Methode steht erst zur Laufzeit fest (${zitat}). Bitte ausschreiben.`);
  if (unbekannt.length) stopp(`Den Schalter ${unbekannt.join(', ')} kenne ich nicht (${zitat}). Bitte die Schreibweise aus CLAUDE.md nehmen oder den Wächter erweitern.`);
  const repo = pfad.match(/^repos\/([^/]+\/[^/]+)\//)?.[1] ?? null;
  const pr = pfad.match(/^repos\/[^/]+\/[^/]+\/pulls\/([^/]+)\/(merge|ccr\/auto_merge)$/);
  if (pr?.[2] === 'ccr/auto_merge') return methode === 'DELETE' ? null : { art: 'auto-merge', repo, nummer: pr[1] };
  const merge = pr?.[2] === 'merge' && methode === 'PUT';
  const vollpruefung = /^repos\/[^/]+\/[^/]+\/actions\/workflows\/[^/]+\/dispatches$/.test(pfad) && methode === 'POST';
  if (!merge && !vollpruefung) {
    stopp(`Diesen Aufruf kenne ich nicht (${zitat}): Er schreibt (${methode}) an einen Endpunkt mit merge oder dispatch. Bitte eine Form aus CLAUDE.md nehmen oder den Wächter erweitern.`);
  }
  // Mit --input gehen die Felder in die Adresse, der Inhalt kommt aus der Datei (gh api --help).
  if (eingabe) stopp(`${merge ? 'Merge' : 'Vollprüfung'} mit --input kann ich nicht prüfen, der Inhalt steht in der Datei. Bitte ${merge ? '-f sha=<volle SHA>' : '-f ref=<branch>'} ausschreiben.`);
  return merge ? { art: 'merge', repo, nummer: pr[1], sha: felder.sha } : { art: 'vollpruefung', repo, ref: felder.ref };
}

function gh(endpunkt) {
  return JSON.parse(execFileSync('gh', ['api', endpunkt], { encoding: 'utf8', timeout: ZEIT_JE_ANFRAGE, stdio: ['ignore', 'pipe', 'pipe'] }));
}

function gitIn(ordner) {
  return (...args) => execFileSync('git', args, { cwd: ordner, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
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
    stopp(`${was}: Die Läufe für ${sha.slice(0, 7)} konnte ich bei GitHub nicht nachfragen (${String(fehler.message).split('\n')[0]}). Bitte noch einmal versuchen.`);
  }
  return neuesteJeName(alle);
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
}

async function pruefen(fund, ordner) {
  // Platzhalter wie {owner}/{repo} oder {branch} füllt gh aus dem Ordner, in dem es läuft; der Wächter läuft woanders.
  if (!fund.repo || /[{}]/.test(fund.repo)) stopp('Den Endpunkt bitte mit repos/<Besitzer>/<Name>/… ausschreiben (ohne Platzhalter).');
  if (fund.art === 'merge') {
    const was = `Vor dem Merge von PR #${fund.nummer}`;
    if (!/^\d+$/.test(fund.nummer)) stopp(`${was}: Bitte die PR-Nummer ausschreiben.`);
    if (!fund.sha) stopp(`${was}: „-f sha=<volle SHA des PR-Kopfs>“ fehlt (CLAUDE.md).`);
    if (!/^[0-9a-f]{40}$/.test(fund.sha)) stopp(`${was}: „sha=${fund.sha}“ ist keine ausgeschriebene volle SHA. Bitte die 40 Zeichen einsetzen.`);
    pruefeLaeufe(fund.repo, fund.sha, was, false);
    return;
  }
  if (fund.art === 'auto-merge') {
    const was = `Vor dem Einschalten von Auto-Merge für PR #${fund.nummer}`;
    if (!/^\d+$/.test(fund.nummer)) stopp(`${was}: Bitte die PR-Nummer ausschreiben.`);
    let sha;
    try { sha = gh(`repos/${fund.repo}/pulls/${fund.nummer}`).head?.sha; } catch (fehler) {
      stopp(`${was}: Den Kopf des PR konnte ich bei GitHub nicht nachfragen (${String(fehler.message).split('\n')[0]}). Bitte noch einmal versuchen.`);
    }
    if (!/^[0-9a-f]{40}$/.test(sha ?? '')) stopp(`${was}: GitHub nannte keinen Kopf des PR.`);
    pruefeLaeufe(fund.repo, sha, was, true);
    return;
  }
  // Vollprüfung von Hand: Sie läuft auf dem gepushten Stand des Branch.
  const was = 'Vor der Vollprüfung';
  const ref = (fund.ref ?? '').replace(/^refs\/heads\//, '');
  if (!ref) stopp(`${was}: „-f ref=<branch>“ fehlt. Bitte den Branch ausschreiben.`);
  if (/[${}]/.test(ref)) stopp(`${was}: „ref=${ref}“ steht erst zur Laufzeit fest. Bitte den Branch ausschreiben.`);
  let sha;
  try { sha = gh(`repos/${fund.repo}/branches/${ref}`).commit?.sha; } catch (fehler) {
    stopp(`${was}: Den Stand von ${ref} auf GitHub konnte ich nicht nachfragen (${String(fehler.message).split('\n')[0]}). Gepusht? Sonst noch einmal versuchen.`);
  }
  if (!/^[0-9a-f]{40}$/.test(sha ?? '')) stopp(`${was}: GitHub nannte keinen Stand für ${ref}.`);
  const git = gitIn(ordner);
  let wurzel = null;
  try { wurzel = git('rev-parse', '--show-toplevel'); } catch { wurzel = null; }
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
  const { belegt, grund } = belegFuer(sha, { ordner: wurzel ?? process.env.CLAUDE_PROJECT_DIR ?? ordner, repo: fund.repo });
  if (!belegt) stopp(`${was} auf ${ref}: ${grund}`);
}

let eingabe;
try { eingabe = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const befehl = eingabe?.tool_input?.command;
if (typeof befehl !== 'string') process.exit(0);

// Kein Vorfilter auf den rohen Text: g''h und g\h sind für die Shell gh (Code-Prüfung, k1).
let funde;
try {
  funde = befehlTeile(befehl).map(woerter => erkennen(woerter, befehl)).filter(Boolean);
} catch (fehler) {
  if (VERDAECHTIG.test(befehl)) stopp(`Den Befehl konnte ich nicht zerlegen (${String(fehler?.message).split('\n')[0]}), und er enthält merge oder dispatch. Im Zweifel halte ich an.`);
  process.exit(0);
}
const ordner = eingabe.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
for (const fund of funde) {
  try {
    await pruefen(fund, ordner);
  } catch (fehler) {
    stopp(`unerwarteter Fehler (${String(fehler?.message).split('\n')[0]}). Im Zweifel halte ich an; bitte den Wächter verbessern, nicht umgehen.`);
  }
}
process.exit(0);
