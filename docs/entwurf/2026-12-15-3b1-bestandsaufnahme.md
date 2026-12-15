# Bestandsaufnahme für 3b1: Stufen-Baustein

Stand 15.12.2026, Commit `2a632ba7` (Branch von PR #159). Erstellt von einem Such-Helfer (Explore, nur lesen) im Auftrag von Claude, als Vorarbeit für 3b1 nach dem [Bauplan der Hülle](2026-12-09-huelle-bauplan.md), Abschnitt 3b1, und der [Stufen-Tabelle](2026-12-09-stufen-tabelle-3b1.md). Zeilennummern gelten für diesen Stand.

## 0. Grundlagen

- **Plan** (`docs/entwurf/2026-12-09-huelle-bauplan.md`, Z. 42–49): `StufenWahl` wird der einzige Weg, eine Stufe zu wählen (`lockLevel` in `world-models.tsx` bleibt draußen); Altwert-Tabelle in `stufe.ts`, alte Formen werden gelesen, nie gelöscht; Bestandsliste als Unit-Test; Pass-Beleg mit Fixtures; `stufeWaehlen` in `harness.mjs` und Sperrklinke gegen `nth()`-Klicks; Frage 5 (b): Ein neuer Ort startet mit der gemeinsamen Stufe, eine Wahl dort gilt nur dort.
- **Tabelle:** Labor `easy/medium/hard` und Zahlen `0/1/2` → Entdecker/Profi/Experte; `history-evidence` wird nicht gespeichert; „Ort“ bei Reisen = Reise; Altersangaben auf den Knöpfen fallen weg; Antwortschlüssel bleiben roh, `StufenWahl` muss beim Schreiben den rohen Altwert zurückschreiben.
- **`app/kern/stufe.ts`:** `STUFEN` (5), `STUFE_SCHLUESSEL='kern:stufe'` (7), `istStufe` (10), `stufeAusAltwert` (13–18: easy/0 → entdecker, medium/1 → profi, hard/2 → experte, sonst null), `leseStufe` (26: `gameSessions['kern:stufe'].stufe`, sonst `settings.difficulty==='tricky'` → profi, sonst entdecker), `mitStufe` (31), `quizStufe` (37), `STUFEN_NAME` (39), `nochNichtSatz` (45).
- **`app/kern/stufen-wahl.tsx`:** Props `{stufe, spielt=stufe, onStufe, hinweis?, ohneZurueck=false}` (34); `div.stufen-wahl[data-stufe]` (42); `.stufen-zeile` „Stufe: Name“ mit `button.kern-knopf.stufen-aendern` (aria-label „Stufe ändern“, aria-expanded, Text „Ändern“, 43–45); offen `div.stufen-knoepfe` (role group, Titel „Welche Stufe willst du spielen?“), Knöpfe `button.stufen-knopf` mit aria-pressed (49–53); `p.stufen-hinweis` (55); `button.stufen-zurueck` „Zu schwer? Zurück zu Entdecker“ (56). `stufeWechseln` (26) setzt mit `flushSync` den Fokus auf `.stufen-wahl .stufen-aendern` im nächsten `article`; die Karte darf beim Wechsel nicht neu eingehängt werden (24–25).

## 1. Labor

- **Wahl:** `app/research-guide.tsx:27`: `section.lab-challenge` („Alle Stufen sind frei wählbar. Schwieriger heißt: …“), `div.research-levels` (role group, aria-label „Forschungsstufe“), Knöpfe `button.secondary-button` mit aria-pressed, Inhalt Name und Text; danach `<InquiryQuestion key={level}>`.
- **Daten:** `app/research-catalog.ts`: `ResearchLevel` (23), `RESEARCH_LEVELS` (24: Leicht „Erkennen und verstehen“, Mittel „Vergleichen und erklären“, Schwer „Übertragen und Modellgrenzen prüfen“), `RESEARCH_QUESTIONS[id].medium/.hard` (26); die Leicht-Frage ist `q` in `research-labs.tsx:22–32`.
- **Speichern:** `research-guide.tsx:26` `useSavedModel<ResearchLevel>('researchLevel','easy',['easy','medium','hard'])`; unbekannt → `easy` (`restoreModelValue`).
- **Antwortschlüssel:** `research-guide.tsx:30` (`answer` auf Leicht, sonst `researchAnswer-<level>`), `:31` `researchHardTaskRevision`, `:33` `priorResearchSelection` und `researchAnswerOrder`; `app/research-task-answers.mjs:6,13` erwarten den Rohwert `hard`; `app/research-task-compatibility.json`: 11 Labore mit Schwer-Altfragen.
- **Ort:** `research-labs.tsx:47` `<SavedGame id={'lab:'+lab.id} family="extra">`; „Modell zurücksetzen“ behält u. a. `researchLevel`. `earth-explorer.tsx:350`: `ResearchLabs` bekommt nur `sessions` und `onSave={local.lab}`, weder `progress` noch `onStufe`. `use-local-progress.ts:34` setzt `lastActivity` mit. `learning-journeys.tsx:64` hängt Labore auch als `lab:<id>` (family world) ein, ohne Stufe.
- **Übersicht:** `research-labs.tsx:46` „frei wählbare Forschungsstufen“.
- **CSS nur für die Wahl:** `app/research.css:18–21, 58, 59` (global über `globals.css:9–10`).
- **Browser-Tests:** `research.mjs:51` (`.research-levels button` mit `nth`), `:57` (deepEqual der ganzen Labor-Sitzung nach Neuladen), `:58` (`researchLevel` bleibt nach „Modell zurücksetzen“); `research-transfer.mjs:12` (Pass mit `researchLevel:'hard'`, `researchAnswer-hard`); `learning-task-offline.mjs:16` (in `offline-cold.mjs:22`, `offline-resilience.mjs:24`).
- **Unit-Tests:** `research.test.mjs:63`, `research-transfer-compatibility.test.mjs:29`.

## 2. Reisen

- **Wahl:** `app/journey-inquiry.tsx:13`: „Alle Stufen sind freiwillig. Du kannst jederzeit wechseln und weiterreisen.“; `div.journey-levels` (role group, aria-label „Denkstufe“), Knöpfe `button.secondary-button` mit `data-route-focus={c.id+'-level-'+i}`, aria-pressed, `onSave(key+'level',i)`; danach `div.journey-task[data-task-level]`; `LEVELS` (8): Entdecken/Erklären/Übertragen.
- **Speichern:** Schlüssel `chapter:<N>:level` (10), nur Zahl in [0,1,2], sonst 0 (kein Klemmen); kein `useSavedModel`, geschrieben nur beim Klick (also ist „nie gewählt“ erkennbar).
- **Antwortschlüssel:** `answer:<L>` (11), `taskRevision:<L>` und `priorJourneySelection` (12); `app/journey-task-answers.mjs:4,6`; `app/journey-task-compatibility.json`: 15 Einträge (14 × Stufe 2, dazu `inside:4:1`).
- **Ort:** `learning-journeys.tsx:56–57` (`journey:<id>`); `earth-explorer.tsx:344` `local.worldState(…,{type:'journey',id})`; kein `progress`, kein `onStufe`.
- **Übersicht:** `learning-journeys.tsx:55` „alle Denkstufen frei wählbar“, „5 Kapitel · 3 Denkstufen“.
- **CSS:** `app/journeys.css:1–2` (nachgeladen).
- **Browser-Tests:** `journeys.mjs:173, 185, 194, 195, 218, 231, 271, 306` (`.journey-levels button` mit `nth`, Tastatur, Touch-Höhe, aria-pressed nach Kaltstart); `engine-journeys.mjs:34, 57`; `journey-zoom.mjs:34`; `umbruch.mjs:209–210`; `backup.mjs:46`; `journey-reading.mjs:11, 18`; `journey-inquiry-loader.mjs:9`; `journey-transfer.mjs:10`; `learning-task-offline.mjs:17, 41`.
- **Unit-Tests:** `journeys.test.mjs:44–46`, `journey-transfer-compatibility.test.mjs:23`.

## 3. Denkbausteine

Alle hängen in `app/kern/karte/bausteine.tsx:27, 30, 36, 45` im `SavedGame` `topic:<id>` (family world, `wissenskarte.tsx:60`) und bekommen nur `id` und `onRead`; `Bausteine` selbst hat `actions` mit `progress` und `onStufe`.

| Baustein | Datei | Speicher | Wahl heute | Antwortschlüssel | Tests |
|---|---|---|---|---|---|
| Forscherblick | `science-thinking.tsx` | `scienceThinkingLevel` 0–2 (19) | `.science-thinking-levels`, aria-label „Denkstufe zum Modell“, Vermuten/Erklären/Übertragen (13, 23) | `scienceThinkingAnswer:<stage-id>` (32) | `science-originals.mjs:101, 113` |
| Personen-Belege | `people-evidence.tsx` | `peopleEvidenceLevel` 0–2 (24) | `.people-evidence-levels`, „Denkstufe zur Forscherspur“, mit Alter „Etwa 6–8 Jahre“ usw. (15, 30) | `peopleEvidenceAnswer:<age>` (35) | `people-learning.mjs:61`, `retained-people-learning.mjs:90` |
| Tier-Werkstatt | `animal-inquiry.tsx` | `animalInquiryLevel` 0–2 (16, Hook vor `if(!data)`) | `.animal-inquiry-levels`, „Denkweg in der Tierforscher-Werkstatt“, mit Alter (25–26) | `animalInquiryAnswer:<level>` (40) | `animal-learning.mjs:147–150, 185, 191, 192`; Unit `animal-learning.test.mjs:28` |
| Bronze-Fundkarten | `bronze-evidence.tsx` | `bronzeEvidenceLevel` 0–2 (17) | `.model-buttons`, „Freiwillige Denkstufe“, `i+1 · Label` (23) | keine | – |
| Khipu, Mohenjo-daro | `history-evidence.tsx` | nur `useState(0)` (25) | `.model-buttons`, „Freiwillige Denkstufe“ (30) | keine | `history-learning.mjs:42` (Tab von Stufe 2 auf 3 mit `:focus-visible`); Unit `wissenskarte.test.mjs:172–175` |

CSS nur für die Wahl: `science-thinking.css:3–5, 9`; `people-evidence.css:8, 10`; `animal-inquiry.css:8–13`; `article-workshop.css:14, 20`. `.model-buttons` und `history-evidence.css` sind gemeinsam, nicht stufenspezifisch.

## 4. Speicher- und Ort-Mechanik

- `app/saved-games.tsx:6` `SavedGame` legt den Ort fest; `:13` `useSavedGame`; **`:23` schreibt den Anfangswert schon beim Einhängen in den Pass.**
- `useSavedModel` (26–31) → `app/game-state.ts:14–22` `restoreModelValue`: nicht typgleich → Standard; Array-Limit verfehlt → Standard; Zahl außerhalb → geklemmt und gerundet (5 → 2, −1 → 0, 1,6 → 2).
- `tests/model-restoration.test.mjs:5–6` erlaubt in `saved-games.tsx` nur die Importe `react`, `react/jsx-runtime` und `./game-state`.

## 5. Heutige Nutzung

- **`StufenWahl`:** `classic-reason-game.tsx:37`, `knowledge-challenge-game.tsx:36`, `world-games.tsx:62`, `kern/karte/wissenskarte.tsx:250` (mit `stufeWechseln` 255), `progress-panel.tsx:20` (Satz „Spiele, Labore und Reisen folgen Schritt für Schritt.“ nachführen).
- **`leseStufe`:** `earth-explorer.tsx:56, 261, 285, 345, 348, 400`; `wissenskarte.tsx:30, 109`. **`mitStufe`:** `use-local-progress.ts:25`; `earth-explorer.tsx:300` (`onStufe:local.stufe`, `world-types.ts:29`).
- **CSS der `StufenWahl`:** `kern/kern.css:782–818, 837–859, 893`; `karte.css:126`.

## 6. Testhilfen

- `stufeWaehlen` gibt es noch nicht in `harness.mjs`, aber in `tests/browser/karte-hilfen.mjs:244–253` (`stufeWaehlen(scope, stufe, {touch})`, `stufenWahl(scope)` mit `.first()`), benutzt in `wissenskarte.mjs` und `karte-stufen.mjs`.
- Eigene Abläufe statt der Hilfe: `spiel-auswahl.mjs:47, 91, 131, 191, 581–589`; `connected-discoveries.mjs:77, 84`; `playground.mjs:70`; `pass-spielstaende.mjs:98, 116, 187`.
- Vorbelegen über `kern:stufe`: `wissenskarte.mjs:639, 848`; `karte-stufen.mjs:191`; `spiel-auswahl.mjs:121`. Alter darf nicht vorkommen: `pass-spielstaende.mjs:134`, `wissenskarte.mjs:728`.
- Vorbild für die Sperrklinke: `tests/browser-suites.test.mjs:130–151` („Kartenfragen nur über karte-hilfen.mjs“).
- `history-learning` und `science-originals` haben keine eigene Suite; sie laufen über `article-atlas.mjs` (`core`, `offline-cold`) und `offline-resilience`.
- Weitere Unit-Tests: `stufe.test.mjs`, `pass-spielstaende.test.mjs:57–131`, `challenge.test.mjs:114, 138`, `stilvergleich.test.mjs:65–71`.

## 7. Fixtures

`gespeicherte-antworten*.json` und `journey-task-identities.json` enthalten Fragen und Antworten, aber **keine gespeicherte Labor-, Reise- oder Denkbaustein-Stufe**. Den Pass-Beleg aus Plan Punkt 4 gibt es also noch nicht.

## 8. Wo der Umbau am leichtesten bricht

1. **Schreiben beim Einhängen** (`saved-games.tsx:23`): Labore und Denkbausteine legen `easy` bzw. 0 schon beim Öffnen in den Pass. Ein alter Pass unterscheidet darum „nie gewählt“ nicht von „Entdecker gewählt“; Frage 5 (b) setzt alte Wahlen sonst leicht falsch. Reisen schreiben nur beim Klick. Zahlen außerhalb werden in den Denkbausteinen geklemmt, in den Reisen fallen sie auf 0; die Tabelle muss beides abbilden. Ein Import aus `kern/stufe` in `saved-games.tsx` bricht `model-restoration.test.mjs`.
2. **Antwortschlüssel am Rohwert** (Labor und Reisen): Wer beim Schreiben `experte` statt `hard` bzw. 2 speichert oder die Stufe nur aus `kern:stufe` liest, macht alte Antworten unsichtbar. Labore und Reisen bekommen heute weder `progress` noch `onStufe` (`earth-explorer.tsx:344, 350`).
3. **Browser-Tests mit `nth()` und Tastaturwegen** auf die alten, dauerhaft sichtbaren Gruppen (Liste in 1 bis 3). `StufenWahl` braucht zwei Schritte (Ändern, dann Stufe) und klappt danach zu. In der Sperrklinken-Liste des Plans fehlen `animal-learning`, `retained-people-learning`, `engine-journeys`, `backup`, `journey-reading`, `research-transfer`, `learning-task-offline`. Hat eine Karte schon eine `StufenWahl` (`wissenskarte.tsx:250`) und bekommt ein Denkbaustein eine zweite, findet `stufeWechseln` womöglich die falsche Zeile, und `stufenWahl` in `karte-hilfen` nimmt die erste.

Daneben nachzuführen: Satz in `progress-panel.tsx:20`; Übersichtstexte `research-labs.tsx:46`, `learning-journeys.tsx:55`; Altersangaben `people-evidence.tsx:15`, `animal-inquiry.tsx:26`; Stufen-CSS in `research.css`, `journeys.css`, `science-thinking.css`, `people-evidence.css`, `animal-inquiry.css`, `article-workshop.css:14, 20`.
