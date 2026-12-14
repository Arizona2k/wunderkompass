# Code-Prüfung PR #155 „Leiste frei vom Home-Balken“

Helfer: `code-pruefer` (opus / high), 14.12.2026. Geprüft wurde der Code von `23cb5427`. Während der Prüfung kam `01e1196b` dazu; der Commit ändert nur Unterlagen, die Prüfung gilt also auch für ihn. Alle Proben liefen in einer `git archive`-Kopie im Scratchpad sowie in Kopien von `neu-dist` und `alt/dist`. Im Repository wurde nichts gebaut oder geändert. Bericht leicht gekürzt, Wortlaut der Befunde unverändert.

## 1. Ergebnis

Der PR kann gemergt werden, nichts blockiert. Es gibt sechs kleine Befunde, alle „später“: Lücken im neuen Test, wirkungslose CSS-Änderungen in `globals.css` und eine Aussage im CHANGELOG, die nicht gemessen ist. Keiner davon ist ein Fehler, den Kinder sehen.

## 2. Befunde

**Blockierend:** keine. **Vor dem Merge beheben:** keine.

**K1. Kopf bis an den Rand: Kein Test wird rot.**
- Stelle: `app/kern/kern.css:330-331` (negative Ränder) und `tests/browser/kern-huelle.mjs`.
- Probe: Beide negativen Ränder im gebauten CSS entfernt (`kopfrand`); `schutzraender` bleibt grün.
- Folge: Quer läge die weiße Kopffläche dann 62 px vom Rand entfernt, und der Inhalt rückte doppelt ein.
- Was heute gilt: Das Verhalten stimmt, gemessen. Der Kopf reicht von 0 bis 874, auch bei offenem Pass, offener Suche und offener Hilfe. Es schützt nur kein Test.
- Vorschlag: In `schutzSeite` und nach jedem Dialog dieselbe Randprüfung wie für die Leiste: Kopf links ≤ 0,5 und rechts ≥ `view.width − 0,5`.

**K2. Mehrere neue Regeln haben keinen Test, der rot wird.** 21 Regeln wurden einzeln im gebauten CSS zurückgedreht. Davon machen 12 `schutzraender` rot: Vorlese-Leiste (Rangfolge, Abstand unten ab 768 px), Abstände auf `body` statt `.earth-app`, Kopf oben, Kopf ab 768 px, Leiste seitlich, Sprunglink oben und links, Pass-Breite und -Höhe, Höhe in `guide-dialog.css` und `.earth-app` links.

Grün bleiben 9:
- Breite und Höhe der Suche (Tailwind `sm:max-w-lg` begrenzt ab 640 px ohnehin auf 512 px);
- Breite in `guide-dialog.css` (Hilfe und Eltern sind in allen drei Fällen ohnehin schmaler);
- `.parent-guide` sowie die Höhe von `.passport-dialog,.help-dialog` in `globals.css` (siehe K3);
- `max-width` der Vorlese-Leiste;
- `.earth-app` unten bei quer ab 768 px.

Die Breitenregeln greifen erst quer bei etwa 640 bis 718 px mit seitlichem Rand. Vorschlag: ein vierter Fall, etwa Android quer 660 × 360 mit 32 px links, oder im Kommentar über `SCHUTZ_FAELLE` „ungemessen“ vermerken.

**K3. Wirkungslose Änderungen in `globals.css`.** Betroffen sind `app/globals.css:44` und `:45` (Höhe von `.passport-dialog,.help-dialog`) sowie `:50` (Breite und Höhe von `.parent-guide`).
- Den Pass überstimmt `pass-atlas.css` mit `!important`.
- Hilfe und Eltern überstimmt `.guide-dialog`: gleich stark, steht aber im nachgeladenen `guide-dialog-*.css` später in der Kaskade.
- Beleg: Wer diese Regeln zurückdreht, bleibt grün. Wer die Höhe in `guide-dialog.css` zurückdreht, wird rot.

Vorschlag: streichen oder mit dem Kommentar „wirkt nicht“ versehen.

**K4. Die Suche wird gemessen, bevor ihr Inhalt da ist.** Stelle: `tests/browser/kern-huelle.mjs:1312-1314`.
- Nach `dialog.waitFor()` und zwei Bildern ist die Suche noch nicht fertig gefüllt.
- iPhone quer: zuerst 256 px hoch, 600 ms später 336 px.
- Android quer: zuerst 252 px, nach „Kapiteltexte werden noch ergänzt …“ 304 px.

Beide Endstände liegen im sicheren Bereich, der Test misst aber einen Zwischenstand (Regel 8). Vorschlag: wie `inSucheTippen` warten, bis „Kapiteltexte werden noch ergänzt …“ verschwunden ist.

**K5. Kein Test auf waagrechten Überlauf, keine Untergrenze für gemessene Inhalte.** Stelle: `kern-huelle.mjs:1385-1390`.
- `schutzSeite` gibt `inhalte` nur aus und verlangt keine Mindestzahl.
- Die Breite der Seite (`scrollWidth`/`clientWidth`) prüft der Test nicht direkt; den alten Fehler fand er nur über die Lage des Pass-Dialogs.
- Gemessen ist der Ist-Stand richtig: In allen Fällen gilt `scrollWidth = clientWidth = innerWidth = visualViewport.width = view.width`, auch mit offenen Dialogen.

Vorschlag: nach jeder Seite und jedem Dialog `scrollWidth <= clientWidth && clientWidth === view.width` prüfen, dazu `inhalte > 0` und „Wort der Marke gemessen“.

**K6. CHANGELOG: Die Aussage zur Pass-Bestätigung ist nicht gemessen; ein Name führt in die Irre.**
- `schutzraender` öffnet die Pass-Bestätigung nicht. Gerechnet stimmt die Aussage für die drei Fälle.
- `leisteOben` in `schutzSeite` ist ein ganzes Rechteck, in `schutzraender` dagegen eine Zahl. Besser zum Beispiel `leisteKasten`.

## 3. Geprüft und in Ordnung

- **Unit-Tests** in der Kopie von `23cb5427`: 792 von 792 grün, mit dem neuen Viewport-Test und den Sperrklinken.
- **Reihenfolge und Spezifität im Build:**
  - `:root` mit `--kern-schutz-*` steht vorn und gilt auch in den Portalen.
  - `.earth-app .speech-player` (0,2,0) schlägt alle drei `.speech-player`-Regeln aus `globals.css`.
  - Keine andere Regel setzt Abstand oder Rand auf `.earth-app` oder `.kern-kopf`.
  - Der Kopf ist direktes Kind von `.earth-app`.
- **Feste Teile unter `cover`:**
  - Es gibt nur Vorlese-Leiste, Leiste und Sprunglink, alle abgedeckt.
  - Dazu kommen die Radix-Dialoge mit Overlay `inset-0`; dass das Overlay bis an den Rand geht, ist gewollt.
  - Die Ortsliste am Globus bleibt im sicheren Bereich.
- **Weitere Ansichten:** `schutzSeite` lief auf Welten, Spiele, Labore, Labor Erdbeben, Reisen, Reise Wasser, Buch, Globus und Neuigkeiten in allen drei Fällen: alle grün, kein Überlauf.
- **Der neue Test:**
  - Am alten Build rot, am neuen grün.
  - Zehnmal vollständig grün, je rund 21 s.
  - `schutzSetzen` wird rot, wenn CDP nichts setzt.
  - Die Dialoge animieren beim Messen nicht.
  - Regeln 2, 3, 5 und 8 sind eingehalten.
- **Pass, IDs, Hash-Links, Offline:** nicht betroffen.

## 4. Nicht geprüft

- Echtes Safari und die Startbildschirm-App.
- Firefox und WebKit mit Schutzrändern: Playwright kann sie dort nicht nachstellen.
- Die Pass-Bestätigung, „Größere Schrift“ mit Rändern und der Stresslauf für `schutzraender`.
- Die Auswahllisten am Globus.

## Ideen

1. Eine kleine Unit-Prüfung „tote Regeln“: Jede Regel melden, deren Klasse ein nachgeladenes CSS mit gleichem Gewicht für dieselbe Eigenschaft wieder setzt (wie `.parent-guide` gegen `.guide-dialog`). Das hätte K3 und den alten Fehler der Vorlese-Leiste ohne Browser gezeigt.
2. Die Randprüfung von Leiste und Kopf in eine gemeinsame Hilfe „Fläche bis an den Rand“ ziehen und auch bei offenem Dialog aufrufen.

## Für meine Anleitung

1. Punkt 3, Mutationen ohne Bauen: CSS-Mutationen direkt im gebauten CSS einer hart verlinkten Kopie des Builds (`cp -al neu m-x`, Datei neu schreiben statt im Ort ändern); 21 Mutationen in rund 6 Minuten, ohne Build und ohne Bausperre.
2. Punkt 5, Dialoge: Bei Breiten- und Höhenregeln an Dialogen zuerst nachsehen, ob Tailwind (`sm:max-w-lg`), `!important` oder eine gleich starke Regel aus einem nachgeladenen CSS sie überstimmt.

## Was daraus wurde (Claude, 14.12.2026)

- K1 und K5: übernommen in `tests/browser/kern-huelle.mjs`: „async function flaecheBisRand“, „zu wenig gemessen“. Kopf und Leiste bis an den Rand, Seite nicht breiter als das Fenster, auch bei offenem Dialog; dazu eine Mindestzahl gemessener Inhalte mit dem Wort der Marke.
- K2: übernommen in `tests/browser/kern-huelle.mjs`: „Android klein quer“. Mutationsprobe: Ohne die Breitenregel in `guide-dialog.css` wird dieser Fall rot (Hilfe 1 px im Rand). Nur zum Teil erledigt (Schlussprüfung, V1): Seit der Mitte-Prüfung wird auch die Mitte der Vorlese-Leiste gemessen. Sechs Regeln ändern in den vier Fällen nichts und stehen als „ungemessen“ im Kommentar über `SCHUTZ_FAELLE` und im BACKLOG (Punkt 14); die Regeln in `globals.css` aus K3 sind zurückgenommen.
- K3: behoben. Die drei wirkungslosen Änderungen in `app/globals.css` sind zurückgenommen; wirksam bleiben die Regeln in `pass-atlas.css` und `guide-dialog.css`.
- K4: übernommen in `tests/browser/kern-huelle.mjs`: „Kapiteltexte werden noch ergänzt“.
- K6: übernommen in `tests/browser/kern-huelle.mjs`: „leisteKasten“, „Bestätigung „Pass neu beginnen““. Die Aussage im CHANGELOG ist damit gemessen.
- Idee 1: übernommen in `BACKLOG.md`: „deren Eigenschaft eine gleich starke Regel aus nachgeladenem CSS“.
- Idee 2: übernommen in `tests/browser/kern-huelle.mjs`: „auch bei offenem Dialog“. Die Hilfe gilt vorerst nur in `kern-huelle`; eine gemeinsame Hilfe in `harness.mjs` erst, wenn eine zweite Suite sie braucht.
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/code-pruefer.md`: „CSS-Mutationen gehen ohne Bauen“.
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/code-pruefer.md`: „Ändert ein PR Breite oder Höhe eines Dialogs“.
