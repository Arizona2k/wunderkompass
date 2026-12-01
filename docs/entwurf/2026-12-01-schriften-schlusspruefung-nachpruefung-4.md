# Schluss-Nachprüfung 4 (PR #127): Paketspiegel-Korrektur `393b044`

Helfer: `schluss-pruefer` (fable / high), 01.12.2026, 16:12 Uhr. Geprüft: nur Commit `393b044` (Spiegel-Probe, Unit-Test, Unterlagen). Bericht gekürzt übernommen, Einordnung unten.

## Ergebnis

Bereit mit kleinen Punkten. Die Korrektur ist richtig und auf GitHub im echten Ausfall belegt. Vor dem Merge fehlte nur der PR-Text. **Blockierend:** nichts.

## Befunde

**Wichtig**
- **W1: PR-Text nicht nachgezogen.**
  - Er nannte noch den Kopf `81a1f9d`, große Suiten und Firefox-Umbruch als „läuft noch“ oder „folgt“.
  - Es fehlten der rote PR-Lauf 46665612991 (beide Versuche), die Spiegel-Korrektur und der neue Kopf mit seinen Läufen.
  - Es fehlte der Satz, dass nach `81a1f9d` nur CI-Skript, Unit-Test und `.md` kamen.

**Klein**
- **K1: Hergang ungenau** in Fehlerliste, Skript-Kommentar (Zeilen 9–10) und BACKLOG („bei jedem der rund 180 Pakete 15 s“).
  - Im WebKit-Job 142721345246 gingen 34 von 62 „Ign“ auf Indexdateien von `apt-get update`, jede zweimal versucht. Das waren 12 Minuten.
  - Danach kamen 28 von 187 Paketen bis zum Abbruch.
  - Der Firefox-Job hatte nur 44 Pakete und lief trotzdem in die Grenze.
- **K2: Ein dauerhafter Probe-Fehler bliebe still.** Der Fehlerzweig endet mit 0 und einer normalen Logzeile. Vorschläge:
  - Meldung als `::warning title=Paketspiegel::…` ausgeben.
  - Fünfter Testfall ohne `WK_SPIEGEL_PROBE`, mit einem Ersatz-`curl` im `PATH`, das seine Argumente aufschreibt. Codename und Standardadresse (Zeilen 20–21) deckt der Test heute nicht.
- **K3:** Der BACKLOG-Eintrag zum Paketspiegel ließ die Entscheidung zu Option (b) offen.
- **K4:** `STATUS.md` sagte „noch ohne PR“ (Stand 14:03 Uhr).

## Antworten auf die Prüffragen (Kurzfassung)

1. **Probe richtig.**
   - Die Probe-Adresse ist genau die erste Datei, die apt holt.
   - Der Codename wird unter `set -euo pipefail` sicher ermittelt, Ersatz ist `noble`.
   - Eigene Proben gegen einen lokalen Server:
     - 200 → umsortiert;
     - 404 → unverändert;
     - 503 einmal → zweiter Versuch, umsortiert;
     - 503 dauernd → unverändert;
     - Tropf-Antwort → unverändert nach 10 s;
     - Port schweigt → unverändert nach 21 s;
     - 302 → zählt als Antwort.
   - Exit-Code überall 0.
2. **Liste im Fehlerfall brauchbar, live belegt** (Job 142738995276, WebKit auf `393b044`):
   - Probe zweimal Zeitüberschreitung, zusammen 21 s.
   - Liste unverändert, AWS-Spiegel `us-east-1.ec2` mit Priorität 1, 0 „Ign“.
   - Installation in 59 s (Firefox 75 s, Pflicht-Check 2:28 min).
3. **Unit-Test im Pflicht-Check grün** (Job 142738994698).
   - Mit dem alten Skript wird „antwortet nicht“ rot, nachgestellt.
   - Unter Windows ohne `bash` würde er scheitern; nötig ist nur Linux.
4. **Texte:** stimmen bis auf K1.

## Fragen

- **F1:** Lief der `technik-pruefer`?
- **F2:** Der Zweig „Spiegel antwortet“ mit der Standardadresse lief noch auf keinem GitHub-Rechner. Der erste Lauf nach der Rückkehr des Spiegels muss „Spiegelliste für apt“ mit `archive.ubuntu.com priority:1` zeigen.

## Ideen

1. apt-Wartezeit per `Acquire::https::Timeout "5";` begrenzen.
2. Installationsdauer in `/weiter` oder `/nach-merge` mitschreiben.

## Für meine Anleitung

1. Bei Korrekturen an CI-Skripten das Job-Log des ersten Laufs auf dem neuen Kopf lesen und sagen, welchen Zweig das Skript nahm.
2. Sätze über einen Ausfall je Job gegen das Log zählen, getrennt nach Phase (`apt-get update` gegen Pakete).

## Einordnung (Claude)

| Punkt | Entscheidung |
|---|---|
| W1 | Umgesetzt im PR-Text, vor dem Merge. |
| K1 | Fehlerliste schon in `b4cf720` nach dem Bericht des `technik-pruefer` neu gefasst, jetzt „10 bis 12 Minuten“ je Job. Den Skript-Kommentar schreibt der nächste Werkzeug-PR ohnehin neu (Rennen); ihn jetzt zu ändern, hieße eine neue Prüfkette ohne Nutzen. |
| K2 | Ins BACKLOG zum Rennen (`::warning` und Testfall für die Standardadresse), weil das Skript dort ohnehin umgebaut wird. |
| K3 | Erledigt in `b4cf720`: offener Punkt „Rennen statt festem Vorzug“; Option (b) erst bei einem vierten Ausfall mit dem Nutzer. |
| K4 | `STATUS.md` steht jetzt auf dem Stand nach dem Merge. |
| F1 | Ja, der `technik-pruefer` lief ([Bericht](2026-12-01-paketspiegel-technik-pruefung.md)). |
| F2 | Ins BACKLOG zum Rennen: erster Lauf nach der Rückkehr des Spiegels. |
| Idee 1 | Abgelehnt: Laut `technik-pruefer` merkt sich apt einen toten Spiegel nicht (rund 210 Wartezeiten), und gegen „langsam“ wirkt eine Zeitgrenze nicht. Das Rennen deckt beides. |
| Idee 2 | Schon umgesetzt: `/nach-merge` stellt die Jobdauer gegen die Zeitgrenze; die Frühwarnung im Install-Schritt steht beim Rennen im BACKLOG. |
| Anleitung 1 und 2 | Übernommen in `.claude/agents/schluss-pruefer.md`. |
