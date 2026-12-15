// Gegenproben zu den Unterlagen-Tests (tests/unterlagen.test.mjs). Lauf: node scripts/gegenprobe.mjs unterlagen
const CL = 'Unterlagen: CHANGELOG ohne Modellnamen';
const KOPF = 'Helfer: Modell und Stufe in jeder Anleitung';
const PNPM = 'Unterlagen: jedes `pnpm run';
const SUITE = 'Unterlagen: jeder Suitenname';
const PFAD = 'Unterlagen: Pfade, Dateinamen und Kurzbefehle';
const PFADREGEL = 'Unterlagen: die Pfadregeln selbst';
const LINK = 'BACKLOG: jeder Link auf eine Datei';
const VERLINKT = 'BACKLOG: jeder Bericht, dessen Entscheidungstabelle';
const TABELLE = 'BACKLOG: Erkennen der Entscheidungstabelle';
const VORSCHLAG = 'Berichte: jeder Vorschlag';
const ERKENNEN = 'Berichte: Erkennen von Vorschlägen';
const DECKEL = 'Fehlerliste: höchstens 25 000 Bytes';
const DECKELREGEL = 'Fehlerliste: der Deckel selbst';
const VERWEIS = 'Fehlerliste: jeder Verweis auf einen Titel';
const VERWEISREGEL = 'Fehlerliste: Verweise erkennen';
const IDEEN = 'BACKLOG: Ideen-Sammlung mit höchstens 30 Ideen';
const IDEENREGEL = 'BACKLOG: der Deckel der Ideen-Sammlung selbst';
const CHANGELOG_DECKEL = 'CHANGELOG: jeder neue Eintrag höchstens 2500 Bytes';
const CHANGELOGREGEL = 'CHANGELOG: der Deckel selbst';
const FEHLERLISTE = 'docs/fehler-nicht-wiederholen.md';
const TEST = 'tests/unterlagen.test.mjs';
const MODELL_BERICHT = 'docs/entwurf/2026-12-07-modell-pruefung-helfer.md';
const ALTLISTE = 'tests/fixtures/unterlagen-altberichte.json';

export const tests = ['tests/unterlagen.test.mjs'];

// Werkzeug-PR A3: Modellnamen im CHANGELOG, Kopfzeilen der Helfer (07.12.2026); A5: siehe unten.
export const fehler = [
  { kennung: 'a3-changelog-modellname', name: 'Modellname im sichtbaren Text des CHANGELOG', datei: 'CHANGELOG.md',
    alt: '# CHANGELOG\n', neu: '# CHANGELOG\n\n- Schlussprüfung mit Opus nachgeholt.\n', erwartet: [CL] },
  { kennung: 'a3-kopf-stufe-geaendert', name: 'Stufe in der Kopfzeile weicht von CLAUDE.md und Einsatzplan ab', datei: '.claude/agents/bild-recherche.md',
    alt: 'effort: medium\n', neu: 'effort: high\n', erwartet: [KOPF] },
  { kennung: 'a3-kopf-effort-fehlt', name: 'Kopfzeile effort fehlt', datei: '.claude/agents/spieltester.md',
    alt: 'effort: high\n', neu: '', erwartet: [KOPF] },
  { kennung: 'a3-kopf-claude-anders', name: 'CLAUDE.md nennt eine andere Stufe als die Anleitung', datei: 'CLAUDE.md',
    alt: '| sonnet / medium |', neu: '| sonnet / high |', erwartet: [KOPF] },
  { kennung: 'a3-kopf-einsatzplan-anders', name: 'Einsatzplan nennt ein anderes Modell als die Anleitung', datei: 'docs/helfer-einsatzplan.md',
    alt: '| sonnet / medium |', neu: '| opus / medium |', erwartet: [KOPF] },

  // Werkzeug-PR A5, Teil 1: Skripte, Suiten, Pfade und Kurzbefehle in den Unterlagen (07.12.2026).
  { kennung: 'a5-pnpm-run-unbekannt', name: 'CLAUDE.md nennt ein Skript, das package.json nicht hat', datei: 'CLAUDE.md',
    alt: '`pnpm run typecheck` / `pnpm run lint`', neu: '`pnpm run typecheck` / `pnpm run linting`', erwartet: [PNPM] },
  { kennung: 'a5-suite-im-aufruf', name: 'Unbekannte Suite in einem Aufruf von run.mjs', datei: '.claude/skills/pruefen/SKILL.md',
    alt: 'firefox umbruch umbruch-karten umbruch-reisen`', neu: 'firefox umbruch umbruch-karten umbruch-reise`', erwartet: [SUITE] },
  { kennung: 'a5-suite-in-prosa', name: 'Unbekannte Suite in Backticks nach „Suiten“', datei: 'STATUS.md',
    alt: 'CI-Suiten `umbruch`, `umbruch-karten`', neu: 'CI-Suiten `umbruch`, `umbruch-karte`', erwartet: [SUITE] },
  { kennung: 'a5-pfad-fehlt', name: 'Pfad unter einem Ordner des Repositorys gibt es nicht', datei: 'CLAUDE.md',
    alt: '`scripts/beleg.mjs`', neu: '`scripts/belege.mjs`', anzahl: 2, erwartet: [PFAD] },
  { kennung: 'a5-kurzbefehl-fehlt', name: 'Kurzbefehl ohne Ordner in .claude/skills/', datei: 'CLAUDE.md',
    alt: '`/weiter` (Wiedereinstieg)', neu: '`/weitermachen` (Wiedereinstieg)', erwartet: [PFAD] },
  { kennung: 'a5-dateiname-fehlt', name: 'Dateiname ohne Ordner, den es in Git nicht gibt', datei: 'CLAUDE.md',
    alt: '`stable-ids.json`', neu: '`stabile-ids.json`', erwartet: [PFAD] },
  { kennung: 'a5-regex-ausnahme-zu-breit', name: 'Ausnahme für reguläre Ausdrücke schluckt jeden Kurzbefehl', datei: TEST,
    alt: String.raw`if (/^\/.+\/[a-z]*$/.test(code)) continue;`, neu: String.raw`if (/^\//.test(code)) continue;`, erwartet: [PFADREGEL] },
  { kennung: 'a5-anfang-ungeprueft', name: 'Unbekannter erster Teil eines Pfads wird nicht gemeldet', datei: TEST,
    alt: '} else if (!FREIE_ANFAENGE.has(erster)) funde.push', neu: '} else if (false) funde.push', erwartet: [PFADREGEL] },
  { kennung: 'a5-freie-anfaenge-erweitert', name: 'Liste der freien Anfänge um einen Tippfehler-Ordner erweitert', datei: TEST,
    alt: "'actions']);", neu: "'actions', 'test']);", erwartet: [PFADREGEL] },
  { kennung: 'a5-dateiname-ungeprueft', name: 'Dateinamen ohne Ordner werden nicht geprüft', datei: TEST,
    alt: 'if (DATEINAME.test(wort) && !git.namen.has(wort)', neu: 'if (false && !git.namen.has(wort)', erwartet: [PFADREGEL] },
  // Teil 2: BACKLOG-Links und verlinkte Berichte.
  { kennung: 'a5-backlog-link-kaputt', name: 'Link im BACKLOG führt ins Leere', datei: 'BACKLOG.md',
    alt: 'docs/entwurf/2026-11-23-technik-pruefung.md', neu: 'docs/entwurf/2026-11-23-technik-pruefung-alt.md', erwartet: [LINK] },
  { kennung: 'a5-backlog-bericht-fehlt', name: 'Bericht mit „BACKLOG“ in der Entscheidungstabelle ist nicht mehr verlinkt', datei: 'BACKLOG.md',
    alt: 'docs/entwurf/2026-12-01-fleisch-paket-2-entscheidungen-3.md', neu: 'docs/entwurf/2026-12-01-fleisch-paket-2-entscheidungen.md', erwartet: [VERLINKT] },
  { kennung: 'a5-trennzeile-egal', name: 'Tabelle ohne Trennzeile zählt als Entscheidungstabelle', datei: TEST,
    alt: String.raw` || !/^\|[\s:|-]+$/.test(zeilen[i + 1].trim())) continue;`, neu: ') continue;', erwartet: [TABELLE] },
  { kennung: 'a5-tabellenende-egal', name: 'Text nach der Tabelle zählt noch zur Tabelle', datei: TEST,
    alt: "j < zeilen.length && zeilen[j].startsWith('|'); j++", neu: 'j < zeilen.length; j++', erwartet: [TABELLE] },
  // Teil 3: Vorschläge der Helfer in „Was daraus wurde“.
  { kennung: 'a5-vorschlag-ohne-zeile', name: '„Was daraus wurde“ nennt eine Idee nicht', datei: 'docs/entwurf/2026-12-07-messung-code-pruefer-xhigh-a1.md',
    alt: '| Idee 2: Schlüssel über alles, was den Inhalt bestimmt |', neu: '| Schlüssel über alles, was den Inhalt bestimmt |', erwartet: [VORSCHLAG] },
  { kennung: 'a5-abschnitt-fehlt', name: 'Bericht mit Vorschlägen ohne Abschnitt „Was daraus wurde“', datei: MODELL_BERICHT,
    alt: '## Was daraus wurde\n\nEntschieden von Claude', neu: '## Entscheidungen\n\nEntschieden von Claude', erwartet: [VORSCHLAG] },
  { kennung: 'a5-uebernommen-ohne-datei', name: '„übernommen“ ohne Datei', datei: MODELL_BERICHT,
    alt: '**übernommen** in `.claude/agents/technik-pruefer.md`, Punkt 11: „git merge-base --is-ancestor“.', neu: '**übernommen**, Punkt 11.', erwartet: [VORSCHLAG] },
  { kennung: 'a5-stichwort-umformuliert', name: 'Der übernommene Satz steht nicht mehr in der Anleitung', datei: '.claude/agents/code-pruefer.md',
    alt: 'Quelle der Aktion in der gepinnten Fassung lesen', neu: 'Quelle der Aktion in der festen Fassung lesen', erwartet: [VORSCHLAG] },
  { kennung: 'a5-altliste-zu-jung', name: 'Altliste mit Berichten jünger als ihr Stand', datei: ALTLISTE,
    alt: '"stand": "2026-12-06"', neu: '"stand": "2026-11-29"', erwartet: [VORSCHLAG] },
  { kennung: 'a5-altliste-waechst', name: 'Ein fertiger Bericht kommt auf die Altliste', datei: ALTLISTE,
    alt: '"berichte": [\n', neu: '"berichte": [\n    "docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md",\n', erwartet: [VORSCHLAG] },
  { kennung: 'a5-bereich-ohne-mitte', name: '„Ideen 1–3“ deckt die Idee 2 nicht', datei: TEST,
    alt: '      if (bereich) for (let n = Number(teile[i - 2]) + 1; n <= zahl; n++) ziel.add(n);\n', neu: '', erwartet: [ERKENNEN] },
  { kennung: 'a5-keine-zaehlt', name: '„Keine.“ zählt als Vorschlag', datei: TEST,
    alt: String.raw` || /^(?:[-*]|\d+[.)])?\s*(?:\*\*)?(keine|nichts)\b/i.test(text)) return 0;`, neu: ') return 0;', erwartet: [ERKENNEN] },
  { kennung: 'a5-befundzeilen-geprueft', name: 'Zeilen zu Befunden brauchen Datei und Stichwort', datei: TEST,
    alt: '    if (!v.Idee.size && !v.Anleitung.size) return; // Zeilen zu Befunden (B1, V2 …) prüft der Test nicht\n', neu: '', erwartet: [ERKENNEN] },
  { kennung: 'a5-nicht-uebernommen-geprueft', name: '„nicht übernommen“ zählt als „übernommen“', datei: TEST,
    alt: ' || /nicht übernommen/i.test(zeile)) return;', neu: ') return;', erwartet: [ERKENNEN] },
  { kennung: 'a5-titel-zu-breit', name: 'Jede Überschrift, die mit „Ideen“ anfängt, zählt', datei: TEST,
    alt: String.raw`(Ideen|Für meine Anleitung)(?:\s+(?:des|der|und)\b.*|\s*\(.*\))?$/;`, neu: '(Ideen|Für meine Anleitung)/;', erwartet: [ERKENNEN] },
  { kennung: 'a5-absaetze-als-einer', name: 'Vorschläge ohne Liste zählen nur einmal', datei: TEST,
    alt: String.raw`  return punkte || text.split(/\n\s*\n/).filter(teil => teil.trim()).length;`, neu: '  return punkte || 1;', erwartet: [ERKENNEN] },
  // Werkzeug-PR E, Schritt 5: Deckel der Fehlerliste, Pfade und Suiten darin, Suiten mit Zusatz in der Liste des Runners.
  { kennung: 'e5-fehlerliste-zu-gross', name: 'Fehlerliste über dem Deckel', datei: FEHLERLISTE,
    alt: '## Limits und Sichern\n\n', neu: `## Limits und Sichern\n\n${'- **Füllzeile** (Probe): x.\n'.repeat(1000)}`, erwartet: [DECKEL] },
  { kennung: 'e5-fehlerliste-zeile-zu-lang', name: 'Ein Eintrag über 1000 Bytes', datei: FEHLERLISTE,
    alt: '- **Haken mit fehlendem Import hält jeden Befehl an** (Bau Werkzeug-PR E, 07.12.2026): ', neu: `- **Haken mit fehlendem Import hält jeden Befehl an** (Bau Werkzeug-PR E, 07.12.2026): ${'x'.repeat(900)} `, erwartet: [DECKEL] },
  { kennung: 'e5-fehlerliste-unterpunkt', name: 'Eingerückter Unterpunkt unter einem Eintrag', datei: FEHLERLISTE,
    alt: '- **Haken mit fehlendem Import hält jeden Befehl an**', neu: '  - Unterpunkt zum Eintrag davor.\n- **Haken mit fehlendem Import hält jeden Befehl an**', erwartet: [DECKEL] },
  { kennung: 'e5-fehlerliste-pfad-falsch', name: 'Pfad in der Fehlerliste gibt es nicht', datei: FEHLERLISTE,
    alt: '`scripts/ci-paketspiegel.sh`', neu: '`scripts/ci-paketspiegel-alt.sh`', erwartet: [PFAD] },
  { kennung: 'e5-zeichen-statt-bytes', name: 'Deckel zählt Zeichen statt Bytes', datei: TEST,
    alt: "    const zeileBytes = Buffer.byteLength(zeile, 'utf8');\n", neu: '    const zeileBytes = zeile.length;\n', erwartet: [DECKELREGEL] },
  { kennung: 'e5-kopf-nicht-frei', name: 'Kopftext vor dem ersten Abschnitt gilt als Eintrag', datei: TEST,
    alt: " else if (inAbschnitt && zeile !== ''", neu: " else if (zeile !== ''", erwartet: [DECKEL, DECKELREGEL] },
  // Abarbeiten der Fehlerliste, D1 (15.12.2026): Verweise auf Titel der Liste.
  { kennung: 'd1-titel-umbenannt', name: 'Titel in der Fehlerliste umbenannt, ein Kommentar zeigt ins Leere', datei: FEHLERLISTE,
    alt: '„Eigene Kopie einer Testhilfe“', neu: '„Eigene Kopie einer Hilfe“', erwartet: [VERWEIS] },
  { kennung: 'd1-ins-archiv-ohne-geschuetzt', name: 'Eintrag zieht ins Archiv, ohne in „Geschützt“ genannt zu sein', datei: FEHLERLISTE,
    alt: '„Fremden Server beendet“ (`prozess-waechter.mjs`)', neu: '„Prozesse beenden“ (`prozess-waechter.mjs`)', erwartet: [VERWEIS] },
  { kennung: 'd1-zeilen-nicht-zusammengefuegt', name: 'Verweis über einen Zeilenumbruch wird übersehen', datei: TEST,
    alt: "    const text = inhalt.replace(/\\n\\s*(?:\\/\\/|#)\\s*/g, ' ');\n", neu: '    const text = inhalt;\n', erwartet: [VERWEISREGEL] },
  { kennung: 'd1-nur-liste-geprueft', name: 'Titel wird nicht mehr gegen die Liste geprüft', datei: TEST,
    alt: '      if (!liste.includes(titel)) funde.push(', neu: '      if (false) funde.push(', erwartet: [VERWEIS, VERWEISREGEL] },
  { kennung: 'e5-suite-mit-zusatz-unbekannt', name: 'Suite mit Zusatz „(ci, nur Chromium)“ gilt als unbekannt', datei: TEST,
    alt: '\\((?:smoke|ci|full)(?:, [^)]+)?\\)$/i', neu: '\\((?:smoke|ci|full)\\)$/i', erwartet: [SUITE] },
  // Werkzeug-PR D, Schritt 3: Deckel der Ideen-Sammlung und neuer CHANGELOG-Einträge, Links im Verlauf der Ideen.
  { kennung: 'd3-ideen-zu-viele', name: 'Mehr als 30 Ideen in der Ideen-Sammlung', datei: 'BACKLOG.md',
    alt: '## Ideen-Sammlung\n', neu: `## Ideen-Sammlung\n${'- *Füllidee* (Probe): x.\n'.repeat(31)}`, erwartet: [IDEEN] },
  { kennung: 'd3-ideen-zeichen-statt-bytes', name: 'Deckel der Ideen zählt Zeichen statt Bytes', datei: TEST,
    alt: "    const bytes = Buffer.byteLength(zeile, 'utf8');\n", neu: '    const bytes = zeile.length;\n', erwartet: [IDEENREGEL] },
  { kennung: 'd3-ideen-ohne-ende', name: 'Die Ideen-Sammlung endet nicht an der nächsten Überschrift', datei: TEST,
    alt: "i < zeilen.length && !zeilen[i].startsWith('## '); i++", neu: 'i < zeilen.length; i++', erwartet: [IDEENREGEL] },
  { kennung: 'd3-ideen-unterpunkt-egal', name: 'Unterpunkte unter einer Idee fallen nicht auf', datei: TEST,
    alt: "    if (/^\\s+\\S/.test(zeile)) funde.push(", neu: '    if (false) funde.push(', erwartet: [IDEENREGEL] },
  { kennung: 'd3-ideen-ohne-zahl', name: 'Die Zahl der Ideen wird nicht begrenzt', datei: TEST,
    alt: '  if (ideen > IDEEN_HOECHSTENS) funde.unshift(', neu: '  if (false) funde.unshift(', erwartet: [IDEENREGEL] },
  { kennung: 'd3-changelog-zeichen-statt-bytes', name: 'CHANGELOG-Deckel zählt Zeichen statt Bytes', datei: TEST,
    alt: "Buffer.byteLength(eintrag.trimEnd(), 'utf8')", neu: 'eintrag.trimEnd().length', erwartet: [CHANGELOGREGEL] },
  { kennung: 'd3-changelog-alte-zaehlen', name: 'Alte CHANGELOG-Einträge zählen mit', datei: TEST,
    alt: "text.split('\\n').slice(0, alt).join('\\n')", neu: 'text', erwartet: [CHANGELOG_DECKEL, CHANGELOGREGEL] },
  { kennung: 'd3-changelog-zu-lang', name: 'Neuer CHANGELOG-Eintrag über 2500 Bytes', datei: 'CHANGELOG.md',
    alt: '## 08.12.2026 – Weniger Papier, gleiche Strenge (Werkzeug-PR D, Arbeitsweise)\n\n', neu: `## 08.12.2026 – Weniger Papier, gleiche Strenge (Werkzeug-PR D, Arbeitsweise)\n\n${'Einzelheit. '.repeat(200)}\n\n`, erwartet: [CHANGELOG_DECKEL] },
  { kennung: 'd3-changelog-alt-umbenannt', name: 'Die feste alte Überschrift im CHANGELOG ist umbenannt', datei: 'CHANGELOG.md',
    alt: '## 08.12.2026 – Spieltitel bleibt nach dem Neuladen im Bild (kleine Fehlerkorrektur)', neu: '## 08.12.2026 – Spieltitel bleibt im Bild', erwartet: [CHANGELOG_DECKEL] },
  { kennung: 'd3-verlauf-nicht-gelesen', name: 'Links im Verlauf der Ideen zählen nicht', datei: TEST,
    alt: "for (const datei of ['BACKLOG.md', IDEEN_VERLAUF])", neu: "for (const datei of ['BACKLOG.md'])", erwartet: [VERLINKT] },
  { kennung: 'd3-links-vom-obersten-ordner', name: 'Links im Verlauf gelten vom obersten Ordner statt vom Ordner der Datei', datei: TEST,
    alt: 'posix.join(posix.dirname(datei), ', neu: "posix.join('.', ", erwartet: [LINK] },
  // Code-Prüfung zu Schritt 3: Absätze, Erledigtes, ### und Archive.
  { kennung: 'd3-ideen-absatz-egal', name: 'Ideen als Absatz ohne „- “ gehen am Deckel vorbei', datei: TEST,
    alt: '  if (andere > ANDERE_ZEILEN_HOECHSTENS) funde.unshift(', neu: '  if (false) funde.unshift(', erwartet: [IDEENREGEL] },
  { kennung: 'd3-ideen-absatz-im-backlog', name: 'Eine Idee als fetter Absatz in der Sammlung', datei: 'BACKLOG.md',
    alt: '## Ideen-Sammlung\n', neu: `## Ideen-Sammlung\n${'**Neue Idee (Probe):** Beschreibung.\n'.repeat(3)}`, erwartet: [IDEEN] },
  { kennung: 'd3-ideen-erledigt-bleibt', name: 'Erledigte Idee bleibt durchgestrichen in der Sammlung', datei: TEST,
    alt: "    if (zeile.includes('~~')) funde.push(", neu: '    if (false) funde.push(', erwartet: [IDEENREGEL] },
  { kennung: 'd3-ideen-ende-an-jeder-ueberschrift', name: 'Eine Gruppe „###“ beendet die Ideen-Sammlung', datei: TEST,
    alt: "i < zeilen.length && !zeilen[i].startsWith('## '); i++", neu: "i < zeilen.length && !zeilen[i].startsWith('#'); i++", erwartet: [IDEENREGEL] },
  { kennung: 'd3-ideen-grenze-verschoben', name: 'Eine Idee mit genau 700 Bytes gilt als zu lang', datei: TEST,
    alt: 'if (bytes > IDEE_BYTES) funde.push(', neu: 'if (bytes >= IDEE_BYTES) funde.push(', erwartet: [IDEENREGEL] },
  { kennung: 'd3-changelog-teilt-an-unterueberschrift', name: 'CHANGELOG-Eintrag wird an „###“ geteilt', datei: TEST,
    alt: "split(/^(?=## )/m)", neu: "split(/^(?=##)/m)", erwartet: [CHANGELOGREGEL] },
  { kennung: 'd3-archiv-nicht-gelesen', name: 'Stichwörter im Verlauf der Ideen zählen nicht', datei: TEST,
    alt: 'ziele.flatMap(pfad => [pfad, ...(ARCHIVE[pfad] ?? [])])', neu: 'ziele', erwartet: [VORSCHLAG, ERKENNEN] },
  { kennung: 'd3-verlauf-link-kaputt', name: 'Link im Verlauf der Ideen führt ins Leere', datei: 'docs/archiv/ideen-sammlung-verlauf.md',
    alt: '](../entwurf/2026-12-08-werkzeug-d-ideen-auswahl.md)', neu: '](../entwurf/2026-12-08-werkzeug-d-ideen.md)', erwartet: [LINK] },
];
