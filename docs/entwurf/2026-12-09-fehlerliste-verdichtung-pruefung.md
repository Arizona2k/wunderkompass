# Technik-Prüfung der verdichteten Fehlerliste (09.12.2026)

Auftrag an den `technik-pruefer` (Punkt 3 seiner Anleitung, Kürzung prüfen): `docs/fehler-nicht-wiederholen.md` in Commit `0a7830d9` gegen `origin/test-live` (18bbaf6), mit dem alten Wortlaut aus dem [Verdichtungsbericht](2026-12-09-fehlerliste-verdichtung.md). Bericht unten, sprachlich gekürzt; die Pfade sind relativ zum Repository.

## Ergebnis

Die Verdichtung ist sauber: Kein Test, keine Datei, kein Befehl, kein Schalter und keine Zahl fällt weg, alles Gestrichene steht am Verweisziel. Ein Verweis von außen hat aber sein Kennwort verloren („Übertrag“), und eine zusammengelegte Zeile hat kaum noch Platz unter der Grenze von 1000 Bytes.

## Befunde

### Bald

1. **Das Wort „Übertrag“ fehlt in der Liste, zwei Stellen verweisen aber genau damit auf sie.** `.claude/skills/sichern/SKILL.md:14` („Übertragsregel, `docs/fehler-nicht-wiederholen.md`“) und `BACKLOG.md:533` („mit Übertrag nach der Regel in `docs/fehler-nicht-wiederholen.md`“). Alte Zeile 86 begann mit „Gegenmittel, Übertrag: …“; in der neuen Liste ergibt `grep -c Übertrag` 0. Vorschlag: „Übertrag:“ in die neue Zeile 80 setzen.
2. **Die neue Zeile 80 hat 958 Bytes, nur 42 Bytes Luft bis 1000.** Beim nächsten Vorfall wird das Gegenmittel in derselben Zeile stärker; die Zeile müsste dann gleich wieder geteilt werden. Vorschlag: den Teil zur Lauf-Sperre in eine eigene Zeile ziehen oder die Zeile mit gut 150 Bytes Luft verdichten; bei Zusammenlegungen höchstens etwa 850 Bytes je Zeile.

### Klein

3. **Zählung bei den Zusammenlegungen uneinheitlich:** Zeile 52 zählt vier verschiedene Fehler als „viermal“, Zeile 80 bleibt bei „dreimal“ (alt 85 dreimal und alt 86 einmal ergäben viermal), Zeile 72 bleibt bei „sechsmal“ (sechs Lücken und ein Fehlalarm), Zeile 63 hat keine Zählung. Der Kopf meint mit „zählt mit“ die Wiederholung desselben Fehlers. Vorschlag: bei verschiedenen Arten „vier Fälle“ statt „viermal“.
4. **Die Zusammenlegungen sind vertretbar, aber nur Zeile 80 hat wirklich dieselbe Ausfallart.** Zeile 52: vier Arten, gemeinsam ist der Ort des Gegenmittels (Regel 8 in `tests/browser/harness.mjs`, dort stehen alle vier). Zeile 63: zwei Arten, dieselbe Hilfe und derselbe Test. Zeile 72: Lücke und Fehlalarm, dasselbe Gegenmittel (zuerst ein Fall im Test, wie `CLAUDE.md`, Abschnitt Haken). Der Bericht sollte „gleiches Gegenmittel bzw. gleicher Ort“ sagen.
5. **Zeilennummern im Auftrag:** Die neuen Zeilen heißen 52, 63, 72 und 80; 66, 77 und 85 waren die alten. Der Bericht selbst nennt durchgehend alte Nummern, wie angekündigt.
6. **Missverständlicher Satz im Bericht:** „Titel bleiben gleich (das Skript bricht sonst ab)“; drei Titel wurden erweitert. Besser: „Titel nicht zusammengelegter Zeilen bleiben gleich“.
7. **Drei Sätze lesen sich nach dem Kürzen schief** (inhaltlich am Verweisziel gedeckt): Zeile 53 „rollen dabei mitten in eine Messung“ (es fehlt „ihren Knopf ins Bild“; Regel 5 im Harness); Zeile 74 ist von der Anweisung „wer einen Haken prüft, probt …; auch ein strengerer Teil braucht einen Fall“ zur Beschreibung geworden (`docs/haken-proben.md:73` und `:76`); Zeile 96 „messen ohne Abbruch“ (es fehlt „erwarteten“; Anleitung des `code-pruefer`, Punkt 4).

## Geprüft und in Ordnung

- Neue Fassung ganz gelesen (115 Zeilen); Diff zeilen- und wortweise gegen `origin/test-live`.
- Backtick-Stellen alt gegen neu mit `comm -23`: Nur alt standen `/nach-merge`, `audit-ui.mjs` und `clientWidth`, alle drei nur im Anlass. Bei den Zitaten fehlen nur „Version:“, „entfällt“, „skipped“ und „Cache not found“; alle vier stehen wörtlich in `.claude/agents/schluss-pruefer.md` (Punkt 10).
- Zahlen mit Einheit (px, s, %, Bytes, Minuten, Buchstaben, Wörter, kB/s) als Mehrfachmenge alt und neu gleich.
- Kopfzeile: `CLAUDE.md`, „Fehler nur einmal“, enthält den gestrichenen Satz vollständig.
- Gestrichene Einzelheiten am Ziel nachgesehen: Regel 8 deckt die vier Teile von Zeile 52, Regel 6 „nach dem Zeichnen“, `/sichern` Schritt 5 den Sicherungs-Commit im Lauf, `scripts/beleg.mjs` den Pflicht-Check, `.claude/agents/karten-autor.md` die Spielnamen aus der App, die Anleitungen von `code-pruefer` und `schluss-pruefer` die Sätze zu „alle …“.
- Titel-Verweise von außen per `git grep` (u. a. `scripts/beleg.mjs`, `scripts/lauf-sperre.mjs`, `tests/browser/run.mjs`, `scripts/suiten-im-text.mjs`, `tests/browser/foto-ladeweg.mjs`, `tests/unterlagen.test.mjs`, `.claude/hooks/prozess-waechter.mjs`, `/sichern`, `/textrunde`, `BACKLOG.md`): alle treffen. Keiner der sechs alten Titel wird außerhalb von CHANGELOG, `docs/entwurf/` und Archiv zitiert. Die Anker der Gegenproben in `tests/gegenproben/unterlagen.mjs` gibt es weiter.
- Zahlen im Bericht: 36 489 → 33 936 Bytes, 121 → 115 Zeilen; 36 + 2 + 6 + 4 = 48 geänderte alte Zeilen, genau die Diff-Zeilen.

## Nicht geprüft

`pnpm test` und `node scripts/gegenprobe.mjs --betroffen origin/test-live` liefen in dieser Prüfung nicht.

## Ideen

1. **Kennwort-Verweise in den geplanten Test „Verweise als Test“ (BACKLOG) aufnehmen:** Form „(Wort, `docs/fehler-nicht-wiederholen.md`)“ wie in `/sichern`; das Wort oder sein Stamm muss in der Zieldatei stehen. Das hätte Befund 1 von selbst gefunden.
2. **Frühwarnung je Zeile in `tests/unterlagen.test.mjs`:** ein Hinweis ab 900 Bytes, wie beim Gesamthinweis ab 36 000.

## Für meine Anleitung

1. Punkt 3 (Kürzung prüfen): außer Backtick-Stellen auch Zitate „…“ und Zahlen mit Einheit per `comm -23` vergleichen; bei jedem Verweis auf die gekürzte Datei von außen (`git grep -n "<datei>"`) die Wörter in derselben Klammer im neuen Stand suchen, nicht nur Titel.

## Was daraus wurde

- Befunde 1, 2, 3, 6 und 7 umgesetzt (zweiter Commit dieses PR): „Übertrag:“ steht wieder in Zeile 80; die Zeile hat 868 Bytes (Lauf-Sperre knapper, Belegregel unverändert); Zeile 80 zählt „viermal“, Zeile 52 „vier Fälle“, Zeile 72 „sechs Lücken, ein Fehlalarm“; die drei Sätze sind wieder Anweisungen mit vollem Inhalt. Liste danach 33 932 Bytes.
- Befund 4 im Verdichtungsbericht: „dasselbe Gegenmittel oder denselben Ort des Gegenmittels“; Befund 5 nur Auftrag, nichts zu ändern.
- Idee 1: übernommen in `BACKLOG.md` beim Eintrag „Verweise als Test“ („Kennwort-Verweis“).
- Idee 2: übernommen in `tests/unterlagen.test.mjs`, Hinweis ab 900 Bytes je Zeile („ZEILE_HINWEIS“).
- Für meine Anleitung 1: übernommen in `.claude/agents/technik-pruefer.md`, Punkt 3 („Zahlen mit Einheit“, „Übertragsregel“).
