# Werkzeug-PR D: Nachprüfung der Korrekturen (technik-pruefer)

Stand 08.12.2026, Kopf `e06fb7b6`, Helfer `technik-pruefer` (Auftrag: prüfen, ob die Punkte „vor dem Merge“ aus der Technik-Prüfung alt gegen neu und aus der Schlussprüfung behoben sind, ob die zurückgeholten BACKLOG-Punkte vollständig sind und ob die neue Ausnahme für den roten Zwischenstand Widersprüche erzeugt). Bericht wörtlich, danach „Was daraus wurde“.

---

**Ergebnis:** Fast alles ist so behoben, wie die Tabellen sagen. Vor dem Merge bleiben drei kleine Punkte. Der wichtigste: Die neue Zwischenstand-Ausnahme in `/pruefen` widerspricht `/nach-merge`.

Stand: Kopf e06fb7b6 am Anfang und am Ende. Am Ende lag eine neue, unversionierte Datei `docs/archiv/alte-branches-2026-12-08.md` da (von dir, nicht von mir). Ich habe nichts geändert. Fehlerliste ganz gelesen (118 Zeilen, 34 272 Bytes).

## 1. Jeder Punkt „vor dem Merge“ behoben?

**Meine neun Punkte: in Ordnung**, am Wortlaut auf der Platte geprüft:
- `/sichern` Schritt 4 verweist auf „Übergabe beim Chatwechsel“.
- Fehlerliste Zeile 6 ist geändert.
- Abgleich der Anleitungen am Phasenende: `technik-pruefer.md` Punkt 3 und `/pruefen` Schritt 7.
- `CLAUDE.md:133` sagt wieder „nicht in den laufenden PR“.
- „vor dem Commit“ steht nur noch bei der `full`-Suite und bei Engine-Sonderverhalten, beide mit Datum 25.11.2026.
- `/pr` Schritt 1 hat den Ersatzweg und `convert_to_draft`; Arbeitsablauf 3 verweist darauf.
- Die Liste alt → neu hat jetzt die Zeilen 36, 40, 46, 49 und 53.
- `technik-pruefer.md:9` ist neu formuliert.
- Messwerte aus dem Bauplan sind in Liste Zeile 40 vermerkt, dazu ein Nachtrag im Modell-Bericht.

**Schlussprüfung V1 bis V3: in Ordnung, mit einer Lücke bei S1:**
- V2: Der PR-Text (Zeile 28) und das CHANGELOG nennen ff92e1df.
- V3: Die Zahlen im PR-Text stimmen. Geändert sind wirklich `beleg-waechter.mjs`, `text-waechter.mjs` und ein Kommentar in `session-start.sh`.
- **Befund (klein): S1 hat einen fünften Verweis übersehen.** `tests/ci-systempakete.test.mjs:2-3` sagt noch „BACKLOG, „Paketspiegel: hängende Einzelpakete““. Der Titel steht 0-mal im BACKLOG und nur im Verlauf. Der Verweis ist auf zwei Kommentarzeilen umbrochen, darum hat ein grep nach einer Zeile ihn nicht gefunden. Die Datei geht nicht in den Cache-Schlüssel ein (`paketcache.yml:20` nennt nur das Skript) und ist übertragbar. **Vorschlag:** jetzt auf „Verlauf der Ideen-Sammlung“ ändern. Beim BACKLOG-Punkt „Verweise als Test“ dazuschreiben, dass Verweise über Zeilenumbrüche in Kommentaren gehen können.

## 2. Neue BACKLOG-Punkte gegen Verlauf Zeile 160

Alle zehn Teile sind da, auch die vier Berichtslinks und die Stichwörter „ohne Änderung im PR rot“, „::notice::“, „Schalter-Abkürzungen beim Push“ und „Pfadschreibweisen“. Ein Punkt steht falsch:
- **Befund (klein), `BACKLOG.md:16`, Teil (1):** Alt war (1) eine Lücke mit Vorschlag: „`source`, `.`, `${P:=…}`, `${P=…}` und `unset P` dazwischen streng anhalten“. Neu steht (1) unter „Absichtliche Tricks, nur notiert“, und der Vorschlag fehlt. Alt galt nur (8) als Trick nach der Regel vom 07.12.2026. **Vorschlag:** (1) unter „Lücken“ zurück, samt Vorschlag. Oder, wenn das bewusst umgestuft wurde, den Vorschlag behalten und den Grund nennen.
- Kleinere Verluste ohne Folgen: „für alle Wächter“ bei (4), „die Fälle stehen schon in `tests/haken.test.mjs`“ bei (5), der Zweck bei (10). Bei „Bei Anlass“ verweist „Wortlaut im Verlauf“ auf den vollen Text, beim Haken-Punkt fehlt dieser Verweis.

„Bei Anlass“: Teile (a) bis (c) gegen Verlauf 33-35, 56 und 58 gelesen. In Ordnung.

## 3. Ausnahme für den roten Zwischenstand: Widersprüche

- **Befund (vor dem Merge), `.claude/skills/nach-merge/SKILL.md:10`:** „jeder rote Lauf auf einem Zwischenstand zählt als später Fund in den Messwerten, auch wenn der Kopf grün war“. Das hat keine Ausnahme und widerspricht direkt `/pruefen:16`. Es ist wieder die Fehlerart „Regel geändert, alter Wortlaut blieb stehen“, schon die vierte im selben PR. **Vorschlag:** In `/nach-merge` nur noch „zählt nach `/pruefen`, Schritt 2“, damit die Regel an einem Ort steht.
- **Befund (vor dem Merge, klein):** `.claude/skills/sichern/SKILL.md:10` und die Meldung in `.claude/hooks/push-waechter.mjs:753` sagen „Vor dem PR muss der Stand grün sein.“ Seit dem Entwurfs-PR ab dem ersten Commit ist der PR schon offen, wenn so ein Zwischenstand gepusht wird. **Vorschlag:** „vor dem Bereitstellen und dem Merge muss der Kopf grün sein“. `tests/haken.test.mjs:1205` prüft nur „Zwischenstand, Tests rot“ und bleibt grün.
- **Klein:** Die Ausnahme verlangt „rot sind genau die angekündigten Unit-Tests“. Wo man sie ankündigt, steht nirgends: Die Betreffzeile nennt keine Tests. ff92e1df hat es im Commit-Text getan („Rot ist nur der Deckel …“). **Vorschlag:** in `/sichern` Schritt 1 einen Halbsatz: „im Commit-Text nennen, welche Tests rot sind“.
- Kein Widerspruch zu: `CLAUDE.md` „Laufend sichern“, Arbeitsablauf 7 (genannt unter „späte Funde“, aber nicht gezählt), der Fehlerliste und der Anleitung des `schluss-pruefer`. Der Beleg-Wächter (`beleg-waechter.mjs:280`) prüft nur die SHA, die gemergt wird. Er hält also wegen ff92e1df nicht an.
- **Befund (vor dem Merge): Die Liste alt → neu nennt die neue Ausnahme nicht.** Zeile 47 sagt „Laufend sichern, Commits | bleiben“. Weil der Nutzer vor dem Merge diese Liste ansieht, gehört dort eine Zeile „neu“ hin: geänderte Zählung der Messwerte, `/pruefen` Schritt 2.

## 4. „Funde vor dem PR“

**In Ordnung.** Als Regel steht es nirgends mehr: nicht in `.claude/`, `.github/`, `tests/`, `scripts/`, `STATUS.md`, `BACKLOG.md` oder `docs/helfer-einsatzplan.md`. Treffer gibt es nur in alten Berichten unter `docs/entwurf/` und im alten CHANGELOG. `CLAUDE.md:68` sagt „Funde vor dem Merge“, und Liste Zeile 40 nennt den Grund. Verwandt, aber eine andere Sache: „vor dem PR … grün“, siehe Frage 3.

## 5. Zahlen

**In Ordnung:**
- `CLAUDE.md`: 27 194 Bytes und 159 Zeilen, wie in Liste Zeile 3.
- Alte Fassung: 53 319 Bytes, also „27,2 statt 53,3 kB“.
- Fehlerliste: 39 645 auf 34 272 Bytes, also „39,6 auf 34,3 kB“, gleich im PR-Text.
- Der CHANGELOG-Eintrag von D hat 1612 Bytes (Deckel 2500).
- STATUS Zeile 54 (offen: Funde vor dem Merge und Dauer) passt zu „folgt“ im CHANGELOG; späte Funde: „bisher keiner“.
- **Klein:** STATUS Zeile 53 sagt „Prüfkette, Technik-Prüfung … und Schlussprüfung laufen“. Alle drei sind fertig. Beim nächsten STATUS-Nachtrag ändern.

## Sonst gesehen

- PR #145 ist auf GitHub noch `draft: true`. Vor dem Merge braucht er `ready_for_review` (`/pr` Schritt 1).
- Die CI auf e06fb7b6 lief bei meiner Abfrage noch (Pflicht-Check und beide Engines `in_progress`).
- In meiner Anleitung, Punkt 3, liest sich der neue Halbsatz widersprüchlich: „ist der alte Stand der Vorgänger-Commit …, aber `origin/test-live` und nicht der Vorgänger-Commit, wenn …“. Ohne Eile, umformulieren zu „bei einem Commit der Vorgänger-Commit, über mehrere Commits `origin/test-live`“.

## Nicht geprüft

- Der Ausgang der CI auf e06fb7b6.
- `pnpm test` selbst (deine Angabe 723/723 übernommen).
- Die elf K-Zeilen der Auswahl-Tabelle einzeln. Gelesen habe ich nur die drei Teile, die zurückgeholt wurden.

## Ideen

1. Den Test „Verweise als Test“ so bauen, dass er Kommentarzeilen zusammenfügt, bevor er sucht (`//` und `#` am Zeilenanfang weg). Sonst bleibt genau der Fall unsichtbar, den hier alle drei Prüfungen übersehen haben (`tests/ci-systempakete.test.mjs:2-3`).
2. keine weitere

## Für meine Anleitung

1. Wenn eine neue Regel eine Ausnahme oder eine Zählweise ändert, auch in `/nach-merge`, in den Haken-Meldungen und in `/sichern` nach dem Gegenstück suchen (`grep -rn "<Kernwort der Regel>" .claude`). Hier stand dieselbe Zählregel in `/pruefen` und `/nach-merge`.
2. Beim Suchen nach alten Verweisen „BACKLOG, „Titel““ auch über Zeilenumbrüche suchen (`grep -rzoP 'BACKLOG, „[^“]*\n?[^“]*“'` oder nur den Titel ohne „BACKLOG“).

---

## Was daraus wurde

Stand 08.12.2026, Werkzeug-PR D (PR #145).

| Befund oder Vorschlag | Entscheidung |
|---|---|
| 1, fünfter Verweis (S1) | Behoben: `tests/ci-systempakete.test.mjs` nennt den Verlauf der Ideen-Sammlung (die Datei geht nicht in den Schlüssel des Paketcaches ein). |
| 2, Teil (1) als Trick einsortiert | Behoben: (1) steht wieder unter „Lücke“ mit dem Vorschlag; auch „für alle Wächter“ (4), „die Fälle selbst stehen schon in `tests/haken.test.mjs`“ (5), der Zweck bei (10) und der Verweis auf den Wortlaut im Verlauf sind zurück. |
| 3, `/nach-merge` widerspricht `/pruefen` | Behoben: `/nach-merge`, Schritt 1, verweist nur noch auf `/pruefen`, Schritt 2. |
| 3, „Vor dem PR muss der Stand grün sein“ | Behoben in `/sichern`, Schritt 1, und in der Meldung des Push-Wächters: „vor dem Bereitstellen und dem Merge muss der Kopf grün sein“. |
| 3, wo die roten Tests angekündigt werden | Behoben: `/sichern`, Schritt 1: der Commit-Text nennt die roten Tests; `/pruefen`, Schritt 2, verweist darauf. |
| 3, Liste alt → neu ohne die Ausnahme | Behoben: Zeile „Laufend sichern, Commits“ nennt die neue Zählung. |
| 5, STATUS Zeile 53 | Behoben. |
| Sonst: Entwurfs-PR, CI | Vor dem Merge: `ready_for_review` nach grüner CI auf dem neuen Kopf (`/pr`). |
| Sonst: Halbsatz in Punkt 3 der Anleitung | Behoben: „bei einem Commit der Vorgänger-Commit, über mehrere Commits `origin/test-live`“. |
| Idee 1 | BACKLOG, Punkt „Verweise als Test“: Kommentarzeilen vor dem Suchen zusammenfügen. |
| Idee 2 | Entfällt: Der Helfer meldete keine zweite Idee. |
| Für meine Anleitung 1 und 2 | Übernommen in `.claude/agents/technik-pruefer.md`, Punkt 3: „ihr Gegenstück auch in `/nach-merge`“ und „auch über Zeilenumbrüche suchen“. |
