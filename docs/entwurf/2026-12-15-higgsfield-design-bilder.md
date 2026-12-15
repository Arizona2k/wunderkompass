# Design-Bilder mit Higgsfield (Testphase 15. bis 17.12.2026)

Stand: 15.12.2026. Anlass: Der Nutzer hat am 14.12.2026 um 23:58 Uhr einen Testzugang zu Higgsfield freigeschaltet („nutz es richtig aus … sei sehr kreativ und stylisch“). Das ist eine ausdrückliche spätere Weisung. Sie geht der Regel „Kostenlos … keine Testzugänge“ und der Entscheidung vom 30.11.2026 („Higgsfield nein“, BACKLOG) für diese drei Tage vor.

## Rahmen

- **Zeit:** Die freien Erzeugungen enden am 17.12.2026 um 23:54 Uhr deutscher Zeit (`expires_at` 2026-12-17T22:54:08Z). Ohne Kündigung bucht Higgsfield am 17.12. 94,01 EUR ab, danach 129 $ im Monat. **Gekündigt hat der Nutzer selbst (Bild aus dem Higgsfield-Konto, geschickt am 15.12.2026, 01:04 Uhr: „Kündigung geplant für 17. Dezember“, Zugang bis 17.12.2026, 22:54 UTC); es wird nichts abgebucht.**
- **Nur freie Erzeugungen:** Claude erzeugt immer mit `use_unlim: true` und nie mit Guthaben (10 Credits bleiben unberührt).
- **Gleichzeitig:** höchstens 2 Aufträge (gemessen: „max 2 concurrent job(s)“).
- **Rechte** (Nutzungsbedingungen, „Last updated: October 23, 2026“, Abschnitt 4.4, gelesen am 15.12.2026): Higgsfield beansprucht kein Eigentum und schränkt die Nutzung nicht ein. Die Rechte an erzeugten und heruntergeladenen Bildern überdauern die Kündigung. Einschränkungen:
  - Kein Bild ist einzigartig (4.4).
  - Herkunftszeichen dürfen nicht entfernt werden (5.5, 6.4). Darum bleibt je Bild das Original mit seinen Metadaten im Repository, und auf der Seite steht sichtbar „KI-Illustration“.
  - Keine Darstellung von Kindern (5.1). Ohnehin gilt bei uns: keine echten Menschen als foto-ähnliches KI-Bild.
  - Eingaben und Bilder darf Higgsfield zum Training nutzen (4.4). Darum stehen in den Aufträgen keine persönlichen Daten, nur Bildbeschreibungen.

## Was Higgsfield kann und was nicht

Layout, Farben, Schriften, Abstände und Bewegung sind Code. Die baut Claude weiter selbst, kostenlos, im Plan 3b1/3b2. Higgsfield liefert **Bilder**. Dafür lohnt es sich:

1. **Ein Maskottchen**, das Kinder durch die Seite begleitet: Begrüßung, leere Zustände, Lob am Spielende, Pass, „Was ist neu?“. Es braucht etwa 12 Posen im selben Stil.
2. **Weltbilder** für die sechs Wissenswelten (`WORLD_CATEGORIES` in `app/world-index.ts`; `VISION.md` nennt noch sieben) als Kopfbilder der Bereiche, wie Seiten eines gezeichneten Atlas.
3. **Stempel für den Entdeckerpass**, je Welt und für besondere Erfolge.
4. **Bilder für Lernreisen, Spiele und Labore**, wo heute nur ein Symbol steht.

Nicht dafür: Fotos auf Wissenskarten. Dort gilt weiter „immer zuerst freie Originale“; ein KI-Bild ersetzt kein Foto und zeigt keine echten Menschen. Videos und Stimmen lassen wir aus: Sie sprengen das Größenbudget und Offline, und Texte ändern sich laufend.

## Stil

Grundlage ist die Stilprobe C „Kompass“: Kartenpapier `#EDF1EA`, Tinte `#15314A`, Petrol `#0B6B73`, Orange `#D9650A` nur als Akzent, Wald `#2E7A55`, Wasser `#1F6FA8`; feine Höhenlinien und Routen wie auf einer Landkarte. Keine Schrift im Bild (Texte setzt die Seite selbst, damit sie vorlesbar und übersetzbar bleiben).

Für alle Aufträge gilt ein fester Stilsatz, damit alle Bilder zusammenpassen. Wurde ein Maskottchen gewählt, geht sein erstes Bild als Vorlage (`image_references`) in jeden weiteren Auftrag.

**Entschieden am 15.12.2026** (der Nutzer um 01:07 Uhr: „Design Style egal was nutz es richtig aus mit den Helfern“; Stil und Maskottchen wählt Claude):

- **Stil „3D-Diorama auf Kartenpapier“**, angelehnt an die ChatGPT-Beispiele des Nutzers (01:12 Uhr), aber in den Kompass-Farben und ruhiger: ein Hauptmotiv je Bild, viel freie Fläche, Platz für die Überschrift. Fester Stilsatz (englisch, an jeden Auftrag angehängt): „Premium handcrafted 3D diorama illustration, tactile materials (paper, wood, brass, clay), soft studio daylight, subtle gloss, gentle depth of field. Bright warm atlas-paper background (#EDF1EA) with faint topographic contour lines. Colour palette: deep ink blue #15314A, petrol #0B6B73, forest green #2E7A55, water blue #1F6FA8, orange #D9650A only as a small accent. Sophisticated, friendly and inviting for curious children aged 5 to 10. No people, no text, no letters, no numbers, no logos, no UI.“
- Aus der Kritik am Beispiel: Ein Kompass im Bild trägt keine Buchstaben (im Beispiel stand „E“ statt „O“), und kein Bild ist so voll wie das Beispiel.
- **Maskottchen: eine junge Suppenschildkröte** mit Umhängetasche. Sie findet über weite Meere zurück, wohl mit Hilfe des Erdmagnetfelds; das passt zum Kompass und ist echtes Wissen.
- Schickt der Nutzer selbst Bilder aus ChatGPT, prüft Claude sie wie jedes KI-Bild und baut sie als „KI-Illustration“ ein, ohne seinen Namen.
- Vorarbeit der Helfer: [Bildvorrat, 58 Motive nach Nutzen](2026-12-15-bildvorrat-ideen.md) (`ideen-scout`), [Bildplätze in der App](2026-12-15-bildplaetze-bestandsaufnahme.md) (Bestandsaufnahme).

## Ablauf

1. Stilproben: Maskottchen und Weltbild. Die Wahl hat der Nutzer am 15.12.2026 an Claude gegeben (siehe „Entschieden“).
2. Ganzer Satz im gewählten Stil, in Paketen zu je 2 Aufträgen.
3. Jedes Bild kommt sofort ins Repository: das Original unverändert, dazu WebP in 320/640/960. Mit Nachweis: Modell, Datum, Auftragstext, „KI-Illustration“.
4. `design-pruefer` prüft die Bilder an Screenshots. Fehlt etwas, kommt es noch in der Testphase als neue Erzeugung dazu.
5. Der Einbau läuft ohne Zeitdruck in den nächsten PRs (3b1, 3b2), ohne Abhängigkeit von Higgsfield.

**Verlauf:** Runde 1 (flach gezeichnet, vor der Entscheidung): Schildkröte mit Rucksack, Kompass-Wesen, dazu Fuchs und Eule (Fuchs und Eule gesendet um 01:03 Uhr, fertig gegen 02:03 Uhr: rund eine Stunde Wartezeit). Alle vier sind Stilproben und kommen nicht ins Repository: Fuchs und Eule haben keine fachliche Verbindung zum Kompass, die Eule ist zu nah an Duolingo, und das Kompass-Wesen ist ein Ding mit Gesicht ([Bildvorrat](2026-12-15-bildvorrat-ideen.md), Punkt 2 und „Bekannten Figuren ähneln“). Runde 2 im gewählten Diorama-Stil: Schildkröte A1 (1:1) und Startbild (16:9), gesendet um 02:04 Uhr. `model: auto` nimmt dafür jetzt `gpt_image_2_6`; in Runde 1 war es `nano_banana_2_1`.

## Vor dem Einbau

- **Test „KI-Illustration nie im Kartenkopf“** (Idee 2 aus dem Bildvorrat-Bericht): Ein Unit-Test wird rot, wenn eine Datei aus `content/ki-illustrationen/` oder ihre WebP-Fassung in `app/world-photos.json` oder einer Kartenbild-Liste auftaucht, und verlangt je KI-Bild Auftragstext, Datum und die Kennzeichnung. Er kommt in den ersten PR, der ein Bild aus dem Vorrat einbaut.
- **Das Maskottchen führt zu seiner Karte** (Idee 1 aus dem Bildvorrat-Bericht): Antippen der Schildkröte öffnet die Karte der Suppenschildkröte, dort ein Satz zum Magnetsinn mit Verbindung zu `science-magnetism`. Vorher bestätigt der `fakten-pruefer`, welche Art in den Studien untersucht wurde (Unechte Karettschildkröte sicher, Suppenschildkröte zu belegen); sonst wird das Maskottchen umbenannt, bevor es eingebaut wird.

## Offen

- Wo die Originale liegen und wie groß sie sein dürfen (Repository-Größe). Vorschlag: Originale in `content/ki-illustrationen/`, nicht in `public/`, damit sie nicht ins Offline-Paket kommen.
- Ob Weltbilder die Fotos in den Welt-Kacheln ersetzen oder nur die Bereichsköpfe schmücken. Das entscheidet ein Screenshot-Vergleich mit dem `design-pruefer`.
