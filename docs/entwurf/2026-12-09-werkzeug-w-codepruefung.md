# Code-Prüfung Werkzeug-PR W (PR #151), 09.12.2026

Bericht des `code-pruefer` (opus/high), ungekürzt. Geprüfter Stand: Kopf-SHA zu Beginn 06f2ac3, am Ende db0cdc6. Dazwischen kam nur ein Unterlagen-Commit (CHANGELOG.md und STATUS.md). Code und Tests sind auf beiden Ständen gleich. Seine Proben lagen im Scratchpad und gehen mit dem Chat verloren; die Ergebnisse stehen unten. Was daraus wurde, steht am Ende.

## 1. Ergebnis

Mit Änderungen: Es gibt nichts Blockierendes. Vor dem Merge sollte geklärt werden, ob der Vercel-Build `git` hat, denn der Build ruft es jetzt auf. Der Rest kann später kommen.

## 2. Befunde

### Vor dem Merge beheben oder belegen

**V1: Der Build braucht jetzt `git` (Vercel nicht gemessen).**
- Wo: `build/start-paket.ts` ruft in `generateBundle` `teileAbgleich(ordnung(arbeitsordner(root)), nachgeladenCss(...))` auf.
- `arbeitsordner().liste()` in `scripts/css-reihenfolge.mjs` (um Zeile 99) startet `execFileSync('git', ['ls-files','--cached','--others','--exclude-standard', ...CODE_ORDNER])`.
- Bisher brauchte `vite build` kein git. Fehlen im Vercel-Build `git` oder `.git` (flacher Clone ist egal, ein Tarball-Deploy nicht), endet der Build von `test-live` mit einem Fehler aus `execFileSync`, nicht mit einer verständlichen Meldung des Abgleichs.
- Lokal und in der CI ist `.git` da (actions/checkout). Für Vercel ist das eine Annahme, nicht gemessen. Eine Build-Probe in einer Kopie war wegen der Build-Sperre nicht erlaubt.
- Vorschlag: Fehlt git, auf ein Durchsuchen der Code-Ordner mit `fs.readdirSync` zurückfallen, oder den Abgleich mit klarer Meldung überspringen, wenn `git rev-parse` scheitert. Sonst den Stand einmal auf `vorschau` bauen lassen und das Vercel-Protokoll ansehen, bevor er nach `test-live` geht.

### Später (vor Schritt 3a)

**S1: Der Stilvergleich nimmt für beide Stände die Ansichten und den Pass des neuen Stands.**
- Wo: `scripts/stilvergleich.mjs`. `lesen()` nutzt für alt und neu dieselben `ANSICHTEN` aus `tests/browser/rundgang.mjs` und `createSave()` aus dem Arbeitsordner.
- Die Ansicht „Pass“ klickt `.kern-pass` (`tests/browser/rundgang.mjs:43`).
- Fall: Benennt 3a die Hülle um (etwa `.kern-pass` zu einem neuen Kopfknopf), findet der neue Stand den Knopf, der alte nicht, oder umgekehrt. Der Vergleich endet dann mit Exit 2 statt mit einem Stilunterschied, genau in dem PR, für den das Werkzeug gebaut ist.
- Vorschlag: Selektoren, die beide Stände kennen (Rolle oder Name statt Klasse). Oder die `ANSICHTEN` je Stand aus dessen eigenem Ordner laden. Mindestens die Grenze in den Kopf des Skripts schreiben.

### Klein

- **K1:** Der Runner-Zusatz hat keinen Test. Gemeint sind `tests/browser/run.mjs:172–192` (`bauKennung`, `Stand: …`, `engineHinweise`). `tests/engine-fehler.test.mjs` prüft nur `engineHinweise` und die Sperrklinke auf `browsers.json`. Wirft `bauKennung` einmal (etwa weil `dist/index.html` fehlt), geht das im Fehlerzweig unter. Gelesen: Es fängt ab und gibt einen Ersatztext zurück, aber kein Test hält das fest. `browser.version()` ist synchron und wirft nicht (in der Playwright-Quelle nachgelesen).
- **K2:** `bauKennung` liest `dist/index.html` erst beim ersten Fehlschlag. Baut jemand während eines Laufs neu (die Bausperre verhindert das im Normalfall), nennt die Meldung den neuen Stand statt des geprüften. Vorschlag: einmal beim Start lesen.
- **K3:** Der Aufruf von `teileAbgleich` im Plugin hat keinen Test. Die Unit-Tests prüfen `teileAbgleich` und `nachgeladenCss` einzeln. Fiele der Aufruf in `generateBundle` weg, bliebe alles grün. In der eigenen Mutationsprobe (Kopie, `kopf/tests/gegenproben/probe-cr.mjs`) blieb diese Mutation grün.
- **K4:** Bei `bedingtMehr` (`scripts/css-reihenfolge.mjs:811–815`) blieb die Mutation der Präfixprüfung in Zeile 812 (meine Probe p8) grün. Kein Test unterscheidet „Breite beginnt mit“ von „gleich“.
- **K5:** Der Kopf (`scripts/css-reihenfolge.mjs:65–66`) sagt zu „Element gegen Klasse“: „heute kein solches Paar“. Das Skript gibt die Zahl nur aus und prüft sie nicht auf 0. Kommt ein solches Paar dazu, bleibt alles grün, und der Satz im Kopf ist falsch.
- **K6:** Die Aufschlüsselung der 542 Paare ohne Schlüssel steht im BACKLOG, aber in keiner Ausgabe des Werkzeugs. Sie lässt sich so nicht nachprüfen und veraltet still.
- **K7:** Die Laufzeiten in den Unterlagen sind teils ungemessen. `--sieger` brauchte bei mir rund 4 s, nicht „rund 2 s“ wie in `.claude/skills/pruefen/SKILL.md` (gemessen im Container neben der laufenden Prüfkette). „Rund 2 Minuten“ für den Stilvergleich und „20 s je Breite“ habe ich nicht gemessen.
- **K8:** `--neu` in `scripts/stilvergleich.mjs` gilt relativ zum Arbeitsordner, nicht zum Repository. Aus einem Unterordner gestartet, zeigt der Pfad woanders hin. Vorschlag: gegen die Wurzel des Repositorys auflösen.
- **K9:** `tests/fixtures/nachgeladen-paare.json` soll „nur kürzer werden“. Der Test vergleicht aber nur mit dem Ist-Stand und nicht mit der Fassung von `origin/test-live`. Ein neues Paar kann man still dazuschreiben. Vorschlag: wie bei `fokus-und-taste.json` gegen die Basis prüfen.
- **K10:** Die Sperrklinken (`tests/browser-tasten.test.mjs`, `tests/browser-warten.test.mjs`, `tests/browser-pass-schreiben.test.mjs`) lesen nur `tests/browser/`, nicht `scripts/stilvergleich.mjs` und nicht `scripts/rundgang/`. Heute halten sich die Skripte an die Regeln (siehe unten), aber nichts hält das fest.

## 3. Geprüft und in Ordnung

- **Unit-Satz:** ganz, 779 von 779 grün, auf 06f2ac3 in einer Kopie im Scratchpad (git init, `public` echt kopiert).
- **Gegenproben:** `css-reihenfolge`, `stilvergleich`, `engine-fehler` und `rundgang-werkzeug` zusammen 84 von 84 erkannt.
- **`--sieger` am echten Fall:** am Stand von PR #148 meldet es W1 und V1. Gegen `test-live` keine falsche Meldung.
- **`--nachgeladen`:** gibt genau den Inhalt der Fixture aus.
- **Plugin-Abgleich im echten Build:** ging im laufenden Build der Prüfkette ohne Meldung durch. Ob der Hash von `index-*.js` auf CSS reagiert, habe ich in der Vite-8-Quelle nachgelesen (`augmentChunkHash` mit `importedCss`) und mit dem `__EARTH_BUILD__`-Fingerabdruck verglichen: Die Kennung ist eindeutig genug. Das ist eine Annahme, nicht gemessen.
- **Stilvergleich gegen die Harness-Regeln** (gelesen, nicht gemessen):
  - kein festes Warten, kein `waitForTimeout` und kein `setTimeout` in `scripts/stilvergleich.mjs` und `scripts/rundgang/*.mjs`
  - Laden über `ladeanfragen` und `bildAbwarten`
  - auf beiden Seiten dieselben Bedingungen: reducedMotion, fester Zufall, `festeTagesentdeckung`, derselbe Pass als Init-Skript, `document.fonts.ready`, endliche Animationen beendet, useId-Kennungen ersetzt
  - Klassenwechsel nach dem Laden eines Bildes: keine Stelle in `app/`, `components/` oder `lib/` gefunden (gesucht nach `onLoad`, `decode()`, `.complete`)
- **Zahlen:** 17 Ansichten und die Zahlen 3477/1151 in den Unterlagen nachgezählt, sie stimmen.
- **`engineHinweise`:** Engine, Hauptversion unter `behobenAb` und Textmuster greifen richtig. Die Sperrklinke auf Firefox 159.0 in `browsers.json` kann rot werden (in der Gegenprobe gesehen).
- **Unterlagen gegen Code:** Die Aufrufe in `.claude/agents/design-pruefer.md`, `.claude/agents/technik-pruefer.md` (Punkt 10), `.claude/agents/stufen-pruefer.md`, `.claude/skills/pruefen/SKILL.md` und die Zeilen 66 und 100 in `docs/fehler-nicht-wiederholen.md` passen zu Schaltern und Ausgaben, bis auf die Laufzeit in K7.

## 4. Nicht geprüft

- Keine Browser-Läufe und kein eigener Build (Build-Sperre laut Auftrag). Stilvergleich und Rundgang habe ich nicht selbst laufen lassen. Ob der Stilvergleich auf einem unveränderten Stand 0 Unterschiede meldet (also wirklich stabil misst), ist nicht gemessen.
- Ob `git` im Vercel-Build da ist (V1).
- Den Bauplan `docs/entwurf/2026-12-09-huelle-bauplan-technik.md` habe ich nur so weit gelesen, wie er W betrifft.

## Ideen

1. Die Zahl „Element gegen Klasse“ (K5) als echte Prüfung auf 0 in `tests/css-reihenfolge.test.mjs`. Damit bleibt der Kopf wahr, und eine neue Art von Gleichstand, die heute keiner sieht, fällt sofort auf.
2. Im Stilvergleich die Ansichten je Stand aus dem eigenen Ordner laden oder nur Rollen und Namen als Selektoren nehmen (S1). Dann trägt das Werkzeug genau in den Hüllen-PRs, für die es gebaut ist, und endet nicht mit Exit 2.

## Für meine Anleitung

1. Eine Zeile unter Prüfliste 3 oder 5: „Bringt ein PR dem Build eine neue Abhängigkeit (git, Netz, ein Programm), prüf sie gegen die Vercel- und die CI-Umgebung, nicht nur den Container.“ Das hat hier gefehlt, V1 fand ich nur zufällig.
2. Ein Hinweis zum Vorgehen bei Build-Sperre: Nennt der Auftrag eine, sind auch `vite build`-Proben in einer Scratchpad-Kopie gesperrt (der Klassifizierer lehnte meine ab). Dann aus der Quelle der gepinnten Fassung nachlesen und es als „Annahme, nicht gemessen“ kennzeichnen. Heute steht unter Punkt 3 „bau darin“, ohne diese Ausnahme.

## Was daraus wurde

Entschieden von Claude am 09.12.2026, alles im selben PR.

- V1: behoben. `codeDateien` in `scripts/css-reihenfolge.mjs` nimmt ohne Git die Dateien der Code-Ordner aus dem Dateisystem. Ein Unit-Test verlangt, dass beide Wege dieselben Dateien liefern, und prüft einen Ordner ohne `.git`; drei Gegenproben (`ohne-git-…`).
- S1: behoben, soweit es 3a braucht. Die Ansicht „Pass“ findet den Knopf über seinen Namen statt über die Klasse (`tests/browser/rundgang.mjs`); `ready` tat das schon. Die Grenze (beide Stände laufen mit den Ansichten des Arbeitsstands) steht im Kopf von `scripts/stilvergleich.mjs`. Probe: `--nur Pass` gegen den alten Build, 0 Unterschiede. Die Ansichten je Stand aus dessen Ordner zu laden, lohnt nicht: Der alte Stand bräuchte dann auch seine eigenen Hilfen.
- K1 und K2: behoben. `bauKennung` steht jetzt in `tests/browser/engine-fehler.mjs` und hat einen Unit-Test für Adresse, Einstiegsskript, fehlendes Skript und fehlende Datei. Der Runner liest den Stand einmal beim Start. Drei Gegenproben (`stand-…`).
- K3: behoben. Ein Test ruft `generateBundle` mit einem Schein-Bundle aus dem Modell der App auf: Es geht durch, ohne einen Teil hält es an. Zwei Gegenproben (`plugin-…`).
- K4: behoben. Ein neuer Fall hat vorn eine andere Bedingung; die Gegenprobe `sieger-bedingung-ohne-praefix` wird erkannt.
- K5: behoben, siehe Idee 1.
- K6: behoben. Die Selbstprüfung der Paarsuche gibt die Paare ohne Schlüssel je Art aus. Der BACKLOG nennt nur noch gerundete Zahlen und verweist auf diese Ausgabe.
- K7: behoben, nachgemessen ohne Last nebenher. `--sieger` brauchte dreimal 2,1 bis 2,2 s (die 4 s kamen von der laufenden Prüfkette), der Stilvergleich 133 s für 17 Ansichten in zwei Breiten, der Rundgang 29 s für 17 Ansichten in einer Breite. Eingetragen in `.claude/skills/pruefen/SKILL.md` und `.claude/agents/design-pruefer.md`.
- K8: behoben. Relative Pfade gelten in `scripts/stilvergleich.mjs` und `scripts/rundgang/rundgang.mjs` ab der Wurzel des Repositorys, wie `QA_DIST` im Harness.
- K9: anders gelöst. Die Voraussetzung stimmt nicht: Auch der Test zu `tests/fixtures/fokus-und-taste.json` vergleicht nur mit dem Ist-Stand. Für einen Vergleich mit test-live fehlt der CI die Basis, denn der Checkout der CI holt nur den einen Stand. Darum gilt für beide Listen dieselbe Regel für Prüfer („im Diff nur kürzer“), jetzt auch für die Paarliste in `.claude/agents/code-pruefer.md` und `.claude/agents/schluss-pruefer.md` und als Kommentar am Test.
- K10: behoben. `tests/browser-dateien.mjs` liefert den drei Sperrklinken alle Dateien aus `tests/browser/` und die Werkzeuge (`scripts/stilvergleich.mjs`, `scripts/rundgang/`). Ein Test prüft die Liste; drei Gegenproben (`werkzeug-…`).
- Idee 1: übernommen in `tests/css-reihenfolge.test.mjs`: „Element gegen Klasse“.
- Idee 2: teilweise übernommen, siehe S1: in `tests/browser/rundgang.mjs`: „Entdeckerpass öffnen“, Grenze in `scripts/stilvergleich.mjs`: „gemeinsamen Selektor“.
- Für meine Anleitung 1: übernommen in `.claude/agents/code-pruefer.md`: „Braucht der Build etwas Neues“.
- Für meine Anleitung 2: übernommen in `.claude/agents/code-pruefer.md`: „Verbietet dein Auftrag ausdrücklich das Bauen“.
