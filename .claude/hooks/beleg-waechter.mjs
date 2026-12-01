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
//      „Auto-Merge darum erst einschalten, wenn auch die Engine-Schnellprüfung grün ist“).
// Streng angehalten werden gh pr merge und gh workflow run (CLAUDE.md: GitHub nur über gh api) sowie Schreibweisen,
// in denen Endpunkt, Methode, SHA oder Branch erst zur Laufzeit feststehen ($…): bitte ausschreiben.
// Exit 2 hält den Aufruf an, der Grund geht an Claude. Unerwartete Fehler halten an, wenn ein solcher Aufruf erkannt
// wurde; sonst lässt der Wächter alles durch. Den Befehl zerlegt befehl-teile.mjs.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { befehlTeile } from './befehl-teile.mjs';

const PFLICHT_CHECK = 'Required quality checks';
const GRUEN = new Set(['success', 'skipped', 'neutral']);
const OPTIONEN_MIT_WERT = new Set(['-X', '--method', '-f', '--raw-field', '-F', '--field', '-H', '--header', '-q', '--jq', '-t', '--template', '--input', '--hostname', '--cache', '-p', '--preview']);
const FELDER = new Set(['-f', '--raw-field', '-F', '--field']);
const SCHLUESSEL = /\/merge\b|auto_merge|dispatches|mergePullRequest|enablePullRequestAutoMerge/;

function stopp(grund) {
  process.stderr.write(`Beleg-Wächter: ${grund}\n(CLAUDE.md, „GitHub nur über gh api“ und Arbeitsablauf; docs/fehler-nicht-wiederholen.md.)\n`);
  process.exit(2);
}

// gh api [optionen] <endpunkt> [optionen] → { methode, endpunkt, felder, text }
function ghApi(woerter) {
  let methode = '';
  let endpunkt = '';
  let eingabe = false;
  const felder = {};
  for (let i = 2; i < woerter.length; i++) {
    const wort = woerter[i];
    const lang = wort.match(/^(--[a-z-]+)=(.*)$/s);
    const kurz = wort.match(/^(-[XfFHqtp])(.+)$/s);
    let option = wort;
    let wert = '';
    if (lang) [, option, wert] = lang;
    else if (kurz) { option = kurz[1]; wert = kurz[2].replace(/^=/, ''); }
    else if (OPTIONEN_MIT_WERT.has(wort)) { wert = woerter[i + 1] ?? ''; i += 1; }
    if (option === '-X' || option === '--method') methode = wert.toUpperCase();
    else if (option === '--input') eingabe = true;
    else if (FELDER.has(option)) {
      const gleich = wert.indexOf('=');
      if (gleich > 0) felder[wert.slice(0, gleich)] = wert.slice(gleich + 1);
    } else if (!option.startsWith('-') && !endpunkt) endpunkt = option;
  }
  if (!methode) methode = eingabe || Object.keys(felder).length ? 'POST' : 'GET';
  endpunkt = endpunkt.replace(/^https:\/\/api\.github\.com\//, '').replace(/^\/+/, '').replace(/\?.*$/s, '').replace(/\/+$/, '');
  return { methode, endpunkt, felder, text: woerter.join(' ') };
}

// Liefert { art, … } für einen Aufruf, der geprüft werden muss, sonst null.
function erkennen(woerter) {
  if (woerter[0] !== 'gh') return null;
  if (woerter[1] === 'pr' && woerter[2] === 'merge') stopp('„gh pr merge“ geht hier nicht und umgeht die Prüfung. Merge nur mit gh api -X PUT …/pulls/<n>/merge -f sha=<volle SHA> (CLAUDE.md).');
  if (woerter[1] === 'workflow' && woerter[2] === 'run') stopp('„gh workflow run“ umgeht die Prüfung. Vollprüfung von Hand nur mit gh api -X POST …/actions/workflows/quality.yml/dispatches -f ref=<branch> (CLAUDE.md).');
  if (woerter[1] !== 'api') return null;
  const aufruf = ghApi(woerter);
  const { methode, endpunkt, felder, text } = aufruf;
  if (!SCHLUESSEL.test(text)) return null;
  if (endpunkt === 'graphql') stopp('Merge oder Auto-Merge über GraphQL umgeht die Prüfung (und GraphQL geht hier nicht). Bitte die REST-Aufrufe aus CLAUDE.md nehmen.');
  if (methode !== 'GET' && (endpunkt.includes('$') || methode.includes('$') || !endpunkt)) {
    stopp(`Endpunkt oder Methode stehen erst zur Laufzeit fest („${text.slice(0, 120)}“). Bitte ausschreiben, damit ich den Aufruf prüfen kann.`);
  }
  const repo = endpunkt.match(/^repos\/([^/]+\/[^/]+)\//)?.[1] ?? null;
  if (/(?:^|\/)actions\/workflows\/[^/]+\/dispatches$/.test(endpunkt) && methode === 'POST') return { art: 'vollpruefung', repo, ref: felder.ref };
  const pr = endpunkt.match(/(?:^|\/)pulls\/([^/]+)\/(merge|ccr\/auto_merge)$/);
  if (pr?.[2] === 'merge' && methode === 'PUT') return { art: 'merge', repo, nummer: pr[1], sha: felder.sha };
  if (pr?.[2] === 'ccr/auto_merge' && methode !== 'GET' && methode !== 'DELETE') return { art: 'auto-merge', repo, nummer: pr[1] };
  return null;
}

function gh(endpunkt) {
  return JSON.parse(execFileSync('gh', ['api', endpunkt], { encoding: 'utf8', timeout: 20_000, stdio: ['ignore', 'pipe', 'pipe'] }));
}

function gitIn(ordner) {
  return (...args) => execFileSync('git', args, { cwd: ordner, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function laeufe(repo, sha, was) {
  try {
    return gh(`repos/${repo}/commits/${sha}/check-runs?filter=latest&per_page=100`).check_runs ?? [];
  } catch (fehler) {
    stopp(`${was}: Die Läufe für ${sha.slice(0, 7)} konnte ich bei GitHub nicht nachfragen (${String(fehler.message).split('\n')[0]}). Bitte noch einmal versuchen.`);
  }
}

const namen = liste => liste.map(run => `„${run.name}“ (${run.conclusion ?? run.status})`).join(', ');

function pruefeLaeufe(repo, sha, was, pflichtDarfLaufen) {
  const liste = laeufe(repo, sha, was);
  if (liste.length === 0) stopp(`${was}: Für ${sha.slice(0, 7)} gibt es auf GitHub noch keine Läufe. Erst die CI abwarten.`);
  const rot = liste.filter(run => run.status === 'completed' && !GRUEN.has(run.conclusion));
  if (rot.length) {
    stopp(`${was}: Auf GitHub ist für ${sha.slice(0, 7)} rot: ${namen(rot)}. Erst klären (Ursache, Gegenmittel, Lauf neu), dann noch einmal. Soll trotz rotem Lauf gemergt werden, entscheidet das der Nutzer auf GitHub selbst.`);
  }
  const offen = liste.filter(run => run.status !== 'completed' && !(pflichtDarfLaufen && run.name === PFLICHT_CHECK));
  if (offen.length) stopp(`${was}: Auf GitHub läuft für ${sha.slice(0, 7)} noch: ${namen(offen)}. Erst abwarten.`);
}

async function pruefen(fund, ordner) {
  if (!fund.repo) stopp('Den Endpunkt bitte mit repos/<Besitzer>/<Name>/… ausschreiben.');
  if (fund.art === 'merge') {
    const was = `Vor dem Merge von PR #${fund.nummer}`;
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
  if (ref.includes('$')) stopp(`${was}: „ref=${ref}“ steht erst zur Laufzeit fest. Bitte den Branch ausschreiben.`);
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
if (typeof befehl !== 'string' || !/\bgh\b/.test(befehl)) process.exit(0);

let funde;
try {
  funde = befehlTeile(befehl).map(erkennen).filter(Boolean);
} catch {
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
