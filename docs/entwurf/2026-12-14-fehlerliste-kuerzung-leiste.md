# Fehlerliste: Kürzung für die Lehren aus „Leiste frei vom Home-Balken“ (14.12.2026)

PR #155 bringt drei Lehren in `docs/fehler-nicht-wiederholen.md`. Die Liste stand vorher bei 39 286 von höchstens 40 000 Bytes. Damit Platz ist, sind in drei alten Zeilen Einzelheiten aus dem Anlass gekürzt. Kein Gegenmittel und kein Test fällt weg. Gestrichen ist nur der folgende Wortlaut:

| Zeile | Gestrichen |
|---|---|
| „Roter Engine-Lauf, den lokal nichts nachstellt“ | Ort der Regexe „(`foldSearch`, `words`; ohne Rekursion)“, „React erholte sich (#520)“ und zum Firefox-Bug 2096645 „Wettlauf um die Stapelgrenze, trifft jedes Regex“ |
| „Sperrklinke sieht ein neues Werkzeug nicht“ | Orte der zwei Funde: `scripts/stilvergleich.mjs` und `scripts/rundgang/rundgang.mjs` |
| „Wartende Hilfe, die nach ihrem Zeitlimit trotzdem handelt …“ | Wortlaut vorher: „`scheduleRouteRestoreNachLaden` stellte nach dem Limit Rollen und Fokus her; nach dem Neuladen in einem Spiel rollten `useHashRoute` und der Spielraum, wer zuletzt kam, gewann.“ |

Neu in der Liste:

- **Abstand auf `body`, die Dialog-Sperre nimmt ihn weg** (Abschnitt App-Code).
- **Zugeklappter Inhalt gilt als sichtbar** (Abschnitt Browser-Tests).
- In „Teil oder Foto ohne Platz“: Die Handy-Regel der Vorlese-Leiste in `kern.css` gewann nie gegen `globals.css`.

Danach: 39 962 Bytes. Die nächste neue Zeile braucht eine Verdichtung; geplant ist sie im nächsten Werkzeug-PR („Fehlerliste entlasten“, BACKLOG, Technik und Prüfung, bei „Vollprüfung als Pflicht vor dem Zusammenführen“).
