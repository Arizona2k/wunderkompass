#!/usr/bin/env node
// Text-Wächter (PreToolUse, Bash). Prüft Texte, die an GitHub gehen, bevor sie dort stehen (Werkzeug-PR A3): jeden
// schreibenden gh-api-Aufruf unter repos/<besitzer>/<name>/(pulls|issues) mit einem Feld title, body, commit_title oder
// commit_message, auch verschachtelt (comments[][body]). Das sind PR-Titel und -Texte, Kommentare, Reviews,
// Antworten und die Texte eines Squash-Merge.
//   1. Form (CLAUDE.md, „GitHub nur über gh api“): Text nur als Datei mit -F feld=@/absoluter/pfad. Text direkt auf der
//      Befehlszeile (-f oder -F ohne @), @- (Standardeingabe), --input, relative Pfade, ~ und $ im Pfad halten an,
//      ebenso eine Datei, die fehlt oder im selben Aufruf geschrieben wird (ihr Pfad steht dann zweimal im Befehl;
//      vorher geprüft hätte der Wächter den alten Inhalt).
//   2. Inhalt: keine Modellnamen (fable, opus, sonnet, haiku als ganze Wörter, ohne Groß- und Kleinschreibung); jeder
//      Suitenname in `--suite <satz> <namen>` muss dem Runner im Satz bekannt sein (scripts/suiten-im-text.mjs).
//      Ausgenommen ist nur die vorgeschriebene Abschlusszeile „Co-Authored-By: …“ im Text eines Squash-Merge
//      (commit_message): Sie gehört wie bei jedem Commit an sein Ende (nach-merge, Schritt 4).
// gh pr|issue create|edit|comment|review halten an: Sie gehen hier nicht und liefen am Wächter vorbei. Ebenso curl und
// wget an api.github.com/repos/<besitzer>/<name>/(pulls|issues): GitHub nur über gh api (Code-Prüfung A2, K1; der
// Beleg-Wächter hält sie bei merge und dispatch an).
// Exit 2 hält an, der Grund geht an Claude. Ein unerwarteter Fehler hält an, wenn ein Text-Aufruf erkannt wurde;
// sonst lässt der Wächter durch (er soll keine fremden Befehle stören). Den Befehl zerlegt befehl-teile.mjs.
// Die Prüfung steckt in `pruefen` (Tests rufen sie direkt auf); den Hauptteil macht `hakenStarten`.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { anhalten, befehlLesen, DURCH, ghApi, ghStellen, hakenStarten, Halt, MODELLNAMEN, pfadLesen, SKRIPT_HINWEIS, skriptMit, skriptStelle, suchText } from './befehl-teile.mjs';
import { suitenAufrufe, suitenPruefen } from '../../scripts/suiten-im-text.mjs';

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TEXT_ENDPUNKT = /^repos\/[^/]+\/[^/]+\/(pulls|issues)(\/|$)/;
const TEXTFELD = /(^|\[)(title|body|commit_title|commit_message)\]?$/;
const LESEN = new Set(['GET', 'HEAD']);
const GH_TEXTBEFEHLE = new Set(['create', 'edit', 'comment', 'review']);
const ABSCHLUSSZEILE = /^Co-Authored-By: /;

function stopp(grund) {
  throw new Halt(`Text-Wächter: ${grund}\n(CLAUDE.md, „GitHub nur über gh api“; Regel: keine Modellkennungen in PR-Titeln, PR-Texten und Kommentaren.)`);
}

// Liefert die Textdateien eines Aufrufs ({ feld, datei }) oder hält an; null, wenn der Aufruf keine Texte schreibt.
// Jede Stelle, die ein Unterbefehl sein kann, wird einmal als solcher gelesen (ghStellen); eine Lesart mit Fund gilt.
function textAufruf(woerter, befehl) {
  const programm = woerter[0] ?? '';
  // Das Programm steht erst zur Laufzeit fest ($GH api …); feste Werte löst befehlTeile auf (Werkzeug-PR E, Schritt 3).
  if (programm.includes('$') && /\b(pulls|issues)\b/.test(suchText(befehl)) && /\b(title|body|commit_title|commit_message)=/.test(suchText(befehl))) {
    stopp(`Das Programm steht erst zur Laufzeit fest („${programm}“), und der Befehl schreibt wohl Text an GitHub. Bitte gh ausschreiben.`);
  }
  if ((programm === 'curl' || programm === 'wget') && (woerter.some(wort => /github\.com/i.test(wort) && TEXT_ENDPUNKT.test(pfadLesen(wort) ?? ''))
    || (woerter.some(wort => wort.includes('$')) && /github\.com/i.test(suchText(befehl)) && /\/(pulls|issues)\b/.test(suchText(befehl))))) {
    stopp(`${programm} an PRs oder Issues auf GitHub kann ich nicht prüfen. GitHub nur über gh api, Texte mit -F title=@<datei> -F body=@<datei> (CLAUDE.md).`);
  }
  const stellen = ghStellen(woerter);
  for (const stelle of stellen) {
    if ((woerter[stelle] === 'pr' || woerter[stelle] === 'issue') && woerter.slice(stelle + 1).some(wort => GH_TEXTBEFEHLE.has(wort))) {
      stopp(`„gh ${woerter[stelle]} …“ geht hier nicht und umgeht die Prüfung. Texte an GitHub nur mit gh api und -F title=@<datei> -F body=@<datei> (CLAUDE.md).`);
    }
  }
  for (const stelle of stellen.filter(stelle => woerter[stelle] === 'api')) {
    const fund = apiLesart(woerter, stelle, befehl);
    if (fund) return fund;
  }
  return null;
}

function apiLesart(woerter, stelle, befehl) {
  const { methode, endpunkt, felder, dateiFelder, eingabe, unbekannt } = ghApi(woerter, stelle);
  if (endpunkt === null || LESEN.has(methode)) return null;
  const pfad = pfadLesen(endpunkt);
  const namen = Object.keys(felder);
  const textfelder = namen.filter(name => TEXTFELD.test(name));
  if (pfad === null || (!TEXT_ENDPUNKT.test(pfad) && pfad.includes('$'))) {
    if (textfelder.length || eingabe) stopp(`Den Endpunkt kann ich nicht lesen („${endpunkt}“), der Aufruf schreibt aber Text. Bitte ausschreiben.`);
    return null;
  }
  if (!TEXT_ENDPUNKT.test(pfad)) return null;
  if (eingabe) stopp(`--input an „${pfad}“ kann ich nicht prüfen. Texte bitte als -F title=@<datei> und -F body=@<datei> übergeben.`);
  if (methode.includes('$') || namen.some(name => name.includes('$'))) stopp(`Methode oder Feldname stehen erst zur Laufzeit fest („${pfad}“). Bitte ausschreiben.`);
  if (unbekannt.length) stopp(`Den Schalter ${unbekannt.join(', ')} kenne ich nicht („${pfad}“). Bitte die Schreibweise aus CLAUDE.md nehmen oder den Wächter erweitern.`);
  const dateien = [];
  for (const feld of textfelder) {
    if (!dateiFelder.has(feld)) stopp(`Text für „${feld}“ steht direkt auf der Befehlszeile. Erst mit dem Datei-Werkzeug als Datei außerhalb des Repositorys schreiben, dann -F ${feld}=@/absoluter/pfad (CLAUDE.md).`);
    const datei = felder[feld].slice(1);
    if (datei === '-') stopp(`„${feld}“ kommt aus der Standardeingabe (@-); die kann ich nicht prüfen. Bitte als Datei übergeben.`);
    if (datei.includes('$') || !datei.startsWith('/')) stopp(`Pfad für „${feld}“ ist nicht ausgeschrieben („${datei}“). Bitte einen absoluten Pfad ohne $ und ~.`);
    if (befehl.split(datei).length - 1 >= 2) stopp(`Die Datei für „${feld}“ (${datei}) wird im selben Aufruf geschrieben oder geändert; geprüft würde der alte Inhalt. Erst schreiben, dann in einem eigenen Aufruf senden.`);
    if (!existsSync(datei)) stopp(`Die Datei für „${feld}“ fehlt (${datei}).`);
    dateien.push({ feld, datei });
  }
  return dateien.length ? { pfad, dateien } : null;
}

function inhaltPruefen({ pfad, dateien }) {
  const funde = [];
  for (const { feld, datei } of dateien) {
    const text = readFileSync(datei, 'utf8');
    const zeilen = text.split('\n').map((zeile, i) => [i + 1, zeile])
      .filter(([, zeile]) => !(feld === 'commit_message' && ABSCHLUSSZEILE.test(zeile)))
      .filter(([, zeile]) => MODELLNAMEN.test(zeile));
    for (const [nr, zeile] of zeilen.slice(0, 5)) funde.push(`${feld}, Zeile ${nr}: Modellname („${zeile.trim().slice(0, 120)}“)`);
    for (const meldung of suitenPruefen(suitenAufrufe(text), WURZEL)) funde.push(`${feld}: ${meldung}`);
  }
  if (funde.length) {
    stopp(`Text an „${pfad}“ angehalten:\n${funde.map(f => `  ${f}`).join('\n')}\nModellnamen umschreiben (z. B. „Schlussprüfung“, „Helfer-Modelle“; „Haiku“ als Gedicht heißt „Kurzgedicht“). Suitennamen: \`node tests/browser/run.mjs --suite <satz> --liste <namen>\` zeigt, was es gibt.`);
  }
}

export function pruefen(eingabe) {
  try {
    pruefeBefehl(eingabe?.tool_input?.command);
    return DURCH;
  } catch (fehler) {
    if (fehler instanceof Halt) return anhalten(fehler.message);
    throw fehler;
  }
}

function pruefeBefehl(befehl) {
  if (typeof befehl !== 'string') return;
  let aufrufe = [];
  try {
    const { teile, skripte } = befehlLesen(befehl);
    aufrufe = teile.map(woerter => textAufruf(woerter, befehl)).filter(Boolean);
    // Streng: gh oder api.github.com mit pulls oder issues und einem Textfeld in einem Skript (Werkzeug-PR E, 3c).
    const skript = skriptMit(skripte, befehl, text => (/\bgh\b/i.test(text) || /api\.github\.com/i.test(text))
      && /\b(pulls|issues)\b/.test(text) && /\b(title|body|commit_title|commit_message)\b/.test(text));
    if (skript) stopp(`${skriptStelle(skript)} geht wohl Text an GitHub (gh, pulls oder issues, ein Textfeld). Das kann ich nicht prüfen. Bitte gh api direkt aufrufen, Texte mit -F title=@<datei> -F body=@<datei> (CLAUDE.md). ${SKRIPT_HINWEIS}`);
  } catch (fehler) {
    if (fehler instanceof Halt) throw fehler;
    if (/\b(pulls|issues)\b/.test(suchText(befehl)) && /\b(title|body|commit_title|commit_message)=/.test(suchText(befehl))) {
      stopp(`Den Befehl konnte ich nicht zerlegen (${String(fehler?.message).split('\n')[0]}), und er schreibt wohl Text an GitHub. Im Zweifel halte ich an.`);
    }
    return;
  }
  for (const aufruf of aufrufe) {
    try {
      inhaltPruefen(aufruf);
    } catch (fehler) {
      if (fehler instanceof Halt) throw fehler;
      stopp(`unerwarteter Fehler (${String(fehler?.message).split('\n')[0]}). Im Zweifel halte ich an; bitte den Wächter verbessern, nicht umgehen.`);
    }
  }
}

// Ein Absturz außerhalb der Prüfung (etwa beim Lesen der Eingabe) lässt durch, wie vorher: Der Wächter soll fremde
// Befehle nicht stören. Erkannte Text-Aufrufe hält `pruefeBefehl` selbst an.
export const haken = { name: 'Text-Wächter', pruefen, beiFehler: 0 };
await hakenStarten(import.meta.url, haken);
