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
2. **Weltbilder** für die sieben Themenwelten (Tiere, Natur, Erde, Weltall, Menschen, Erfindungen, Geschichte) als Kopfbilder der Bereiche, wie Seiten eines gezeichneten Atlas.
3. **Stempel für den Entdeckerpass**, je Welt und für besondere Erfolge.
4. **Bilder für Lernreisen, Spiele und Labore**, wo heute nur ein Symbol steht.

Nicht dafür: Fotos auf Wissenskarten. Dort gilt weiter „immer zuerst freie Originale“; ein KI-Bild ersetzt kein Foto und zeigt keine echten Menschen. Videos und Stimmen lassen wir aus: Sie sprengen das Größenbudget und Offline, und Texte ändern sich laufend.

## Stil

Grundlage ist die Stilprobe C „Kompass“: Kartenpapier `#EDF1EA`, Tinte `#15314A`, Petrol `#0B6B73`, Orange `#D9650A` nur als Akzent, Wald `#2E7A55`, Wasser `#1F6FA8`; feine Höhenlinien und Routen wie auf einer Landkarte. Keine Schrift im Bild (Texte setzt die Seite selbst, damit sie vorlesbar und übersetzbar bleiben).

Für alle Aufträge gilt ein fester Stilsatz, damit alle Bilder zusammenpassen. Wurde ein Maskottchen gewählt, geht sein erstes Bild als Vorlage (`image_references`) in jeden weiteren Auftrag.

## Ablauf

1. Stilproben: vier Maskottchen, zwei Stile für ein Weltbild. **Der Nutzer wählt** (Richtung, „mehrere gute Wege“).
2. Ganzer Satz im gewählten Stil, in Paketen zu je 2 Aufträgen.
3. Jedes Bild kommt sofort ins Repository: das Original unverändert, dazu WebP in 320/640/960. Mit Nachweis: Modell, Datum, Auftragstext, „KI-Illustration“.
4. `design-pruefer` prüft die Bilder an Screenshots. Fehlt etwas, kommt es noch in der Testphase als neue Erzeugung dazu.
5. Der Einbau läuft ohne Zeitdruck in den nächsten PRs (3b1, 3b2), ohne Abhängigkeit von Higgsfield.

## Offen

- Wo die Originale liegen und wie groß sie sein dürfen (Repository-Größe). Vorschlag: Originale in `content/ki-illustrationen/`, nicht in `public/`, damit sie nicht ins Offline-Paket kommen.
- Ob Weltbilder die Fotos in den Welt-Kacheln ersetzen oder nur die Bereichsköpfe schmücken. Das entscheidet ein Screenshot-Vergleich mit dem `design-pruefer`.
