# Schlussprüfung „Spieltitel nach dem Neuladen“ (08.12.2026)

Bericht des `schluss-pruefer` (Stufe `high`) zum PR „Spieltitel bleibt nach dem Neuladen im Bild“, geprüfter Kopf `2dc363e` (nur lesen und einzelne Unit-Tests, keine Browser-Läufe, weil parallel die Prüfkette lief). Gekürzt auf Befunde und Begründung; was daraus wurde, steht unten.

## Ergebnis

Bereit mit kleinen Punkten. Die Korrektur in `app/hash-route.ts` stimmt und macht auf keinem Weg etwas kaputt. Nichts blockiert; vor dem Merge sind Texte, Unterlagen und der Beleg für den neuen Kopf zu richten.

## Befunde

### Vor dem Merge beheben (alle klein)

- **V1. Sätze über die Proben stimmen nicht.** `probe-zurueck.mjs` setzt das Halte-Skript nach dem Neuladen und geht mit `goBack()` ins Spiel; dabei lädt kein neues Dokument, „gehalten“ ist dort dasselbe wie „natürlich“. Die Probe verlässt das Spiel über die Leiste zur Welt-Übersicht, nicht „auf einer Karte“ (CHANGELOG). „Die übrigen Wege gemessen“: Es sind zwei von sieben.
- **V2. „Grün“ ohne Stand, Beleg gilt nicht für den kommenden Kopf.** Die ungebremsten grünen Läufe liefen auf `a2fcb61+geändert`, die gebremsten auf `fc9bd42` und `fc9bd42+geändert`. Der neue Testschritt aus der Code-Prüfung (V1) liegt in `tests/browser/`, kein Übertrags-Pfad: Der lokale Beleg auf `2dc363e` gilt für den neuen Kopf nicht. Vorschlag: Stände im PR-Text nennen, den Schritt in drei Engines und gegen einen Build ohne den Effekt fahren, Beleg für den Kopf neu.
- **V3. Messwerte „folgen“, aber `STATUS.md` sagt nicht, wer sie nachträgt.** Der Diff streicht „Messwerte offen: PR #143“ und setzt keine neue Zeile.
- **V4. BACKLOG nicht nachgezogen:** der Vorrat der Fehlerliste (drei von vier Paaren verbraucht, netto nur 55 Bytes gewonnen, 64 Bytes unter dem Deckel); „Kurzer Ruck beim Neuladen im Spiel“ (den ersten Roller nimmt der PR weg: streichen oder „neu messen“); „Vor → Zurück ohne Neuladen, Knopf fehlt“ (dasselbe Bild auf dem Schwesterweg, mit dem neuen Punkt aus Code-Prüfung K2 und Idee 1 verbinden, in der Wege-Tabelle nennen).
- **V5. Zahl stimmt nicht:** Bericht „zwei Anlässe gekürzt“, PR-Text und CHANGELOG „drei“. Gezählt: drei Paare zusammengelegt, zwei Anlässe und ein Beispiel gekürzt. Kein Gegenmittel ging verloren (89 → 87 Einträge, jede Zeile unter 1000 Bytes).
- **V6. PR-Text nennt den Eintrag falsch:** In „Was ist neu?“ heißt er „Zurück aus dem Spiel“ (`app/kern/neuigkeiten.ts`).
- **V7. Die neue Regel der Fehlerliste hat keinen Träger:** „Rollt eine Ansicht selbst (`grep -rn scrollIntoView app`), sagt die Wege-Tabelle, wer danach rollt“ steht in keiner Helfer-Anleitung und in keinem Kurzbefehl; die eigene Wege-Tabelle hielt sie zuerst nicht ein (K2).

### Später / BACKLOG

- **S1.** `bilderBisZumSpielraum` gibt nach 3 s auch ohne Spielraum frei; auf einem ausgelasteten Runner liefe der Schritt dann wie ungebremst und wäre mit und ohne Fehler grün. Vorschlag: Grund der Freigabe merken und melden.
- **S2.** `nachher.titel >= 0` prüft nur den oberen Rand; ergänzen: kleiner als die Bildhöhe.
- **S3.** Nicht gemessen: normale Bewegung (`html{scroll-behavior:smooth}`, Tests laufen mit `reducedMotion`), 390 px, die Zeile „Neuladen mit gemerkter Rollstelle, ohne Spielknopf“ (Verhaltensänderung, nur aus dem Code).
- **S4.** Dritter Roller fehlt in der Wege-Tabelle: die eigene Wiederherstellung des Browsers (`history.scrollRestoration` nirgends gesetzt); ihre Stelle stammt aus der laufenden Aufgabe, darum harmlos.

## Fragen

- Reicht die Frist von `scheduleRouteRestoreNachLaden` (3 s ab dem ersten Effekt, samt Pass-Laden und Nachladen des Spiels) im neuen Schritt unter Last in Firefox und WebKit? Klären mit je drei gebremsten Läufen.
- `playground` (Satz `full`, nur Chromium) ist die einzige große Suite mit Neuladen im Spiel und „Wissen vertiefen“; nach der Lektüre hängt nichts am alten Verhalten, ein Lauf würde es belegen.
- Die Pixelwerte (−234, −207, −206, 179) sind nirgends gesichert.

## Geprüft und in Ordnung (Auszug)

Pass, IDs und Hash-Links unberührt; Wege gegen den Code (Kachel, Zurück und Vor, Neuladen frisch, alte und kaputte Spiel-Adressen, `#news/…` unverändert; Neuladen mit gemerktem Knopf in fester Reihenfolge, alle drei Knopfarten im `GameShell`); zweite Instanz von `useHashRoute` in `world-view.tsx` kein Rückschritt; kein Test hängt am alten Verhalten; die Testhilfe verfälscht keine anderen Schritte; Unit-Tests `route-view-restore`, `unterlagen`, `browser-tasten`, `browser-suites` grün (42 von 42); Suitennamen bekannt; keine Modellnamen; kein „Was ist neu?“ und kein `design-pruefer` mit tragender Begründung.

## Ideen

1. Proben, auf die sich ein PR-Text stützt, sichern ihre Ausgabe im Bericht (je Engine `y`, Titel, Fokus).
2. Die Entscheidung in `useHashRoute` als reine Funktion mit Unit-Test (Pfad, erstes Laden, Eintrag → nichts, Fokus oder Wiederherstellen).

## Für meine Anleitung

1. Prüfliste 2 und 5: Bei Roll- oder Fokus-Änderungen nach dem Laden je Weg alle Roller aufzählen und sagen, wer zuletzt rollt, auch `history.scrollRestoration` und `scroll-behavior: smooth`.
2. Proben mit `addInitScript` wirken nur bei einem neuen Dokument, nicht bei `goBack()`; am Ende auch die Arbeitskopie des Auftraggebers ansehen.

## Was daraus wurde

- V1: Bericht mit den Ausgaben der Proben, CHANGELOG und PR-Text berichtigt (Leiste zur Welt-Übersicht, „gehalten“ zählt dort nicht, zwei weitere Wege).
- V2: Stände der Läufe im Bericht und PR-Text; der neue Schritt ist gegen einen Build ohne den Effekt rot und mit der Korrektur in drei Engines grün; Prüfkette und Stresslauf laufen auf dem neuen Kopf neu.
- V3: Zeile „Messwerte offen“ in `STATUS.md`.
- V4: drei Stellen im BACKLOG nachgezogen, dazu der neue Punkt „Rollwege im Spiel aufräumen“.
- V5, V6: Zahlen und Name berichtigt.
- V7: Regel in die Anleitungen von `code-pruefer` und `schluss-pruefer` (siehe „Für meine Anleitung“).
- S1, S2: im Test umgesetzt (Hinweis im Log, wenn die Halte-Hilfe nur nach ihrer Frist freigab; Titel auch unten im Bild).
- S3, S4: im Bericht als nicht gemessen vermerkt; normale Bewegung und 390 px im BACKLOG-Punkt „Rollwege im Spiel aufräumen“.
- Fragen: je drei gebremste Läufe in Firefox und WebKit 6 von 6 grün, ohne Freigabe nach Frist; `playground` (Satz `full`) grün; beides im CHANGELOG; Pixelwerte im Protokoll des Chats nachgesehen und im Bericht vermerkt.
- Idee 1: übernommen in `.claude/skills/pruefen/SKILL.md` („Ihre Ausgabe (je Engine die Messwerte) gehört in den Bericht“); die Ausgaben dieser Proben stehen im Bericht.
- Idee 2: im BACKLOG-Punkt „Rollwege im Spiel aufräumen“.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/schluss-pruefer.md` („Zähl je Weg alle Roller auf“, „wirken nur bei einem neuen Dokument“).
