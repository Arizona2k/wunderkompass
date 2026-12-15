# Bilder des Nutzers: Startseite am breiten Bildschirm (15.12.2026)

Der Nutzer schickte am 15.12.2026 ab 12:34 Uhr Bildschirmfotos der Test-Seite am Rechner, ohne Text. Hier steht, was Claude darauf sieht, wie es das bewertet und wohin es gehört. Gemessen ist noch nichts: Vor dem Umbau wird jede Stelle bei 1280, 1440 und 1920 px nachgestellt (`design-pruefer`).

Der runde dunkle Knopf mit drei Strichen am rechten Rand (auf mehreren Bildern an derselben Stelle des Bildschirms) gehört nicht zur Seite: Kein Element der App steht ab 768 px fest am Rand (`position: fixed` gibt es nur für die Leiste am Handy, den Sprunglink und den Vorleser). Vermutlich eine Browser-Erweiterung.

## 1. Seitenfuß (12:34 Uhr)

- „Was ist neu?“, „Für Eltern“ und der Satz „Wissen entdecken. Zusammenhänge verstehen.“ stehen in der Mitte; der Offline-Teil steht links, sein Knopf „Für offline vorbereiten“ rechts, und „Auf dem Gerät installieren“ hängt allein unter dem Text. Drei Ausrichtungen in einem Fuß, zwei gleich laute Knöpfe ohne Ordnung.
- Ursache: `.offline-learning` in `app/kern/kern.css` ist erst unter 768 px zentriert; der Installier-Knopf steht im Textblock (`app/learning-offline.tsx`).
- Vorschlag: Der Offline-Teil steht auf jeder Breite in der Mitte wie am Handy, Überschrift, ein Satz, darunter beide Knöpfe nebeneinander („Für offline vorbereiten“ zuerst). Der Zustand „vorbereitet“ und der Fortschrittsbalken bleiben in der Mitte.
- Wohin: kleiner Design-PR nach PR #159 (BACKLOG, Aus den Prüfungen von PR #159, (d), „Titel am Handy höher“).

## 2. Startseite oben (12:35 Uhr)

- Der Pfeil „→“ der Startfrage steht weit rechts neben der Frage, mitten im leeren Raum zwischen Frage und Foto; er wirkt verloren und nicht wie Teil des Links.
- Die Frage ist sehr groß (drei Zeilen), Foto und Frage haben viel Abstand; „Foto & Quelle“ steht klein unter dem Foto.
- „Weiter entdecken: Grasfrosch“ darunter nennt dasselbe Tier wie die große Frage: Das Kind sieht zweimal den Grasfrosch.
- Vorschlag: Pfeil direkt hinter das letzte Wort oder als runder Knopf am Foto; Frage etwas kleiner, damit sie in zwei Zeilen passt; ist die Startfrage dieselbe Karte wie „Weiter entdecken“, eine andere Startfrage wählen (Regel in `discovery-central.tsx`, mit Test).
- Wohin: Design-Schritt Startseite mit dem Startbild aus dem Bildvorrat ([Einsatzplan](2026-12-15-bildvorrat-einsatzplan.md), Zeile „Startseite, großes Bild“).

## 3. „Sechs Welten entdecken“ (12:35 Uhr)

- Die Bilder füllen ihre Fläche nicht gleich: Elefant, Pyramiden und Golden Gate stehen als Streifen in einer höheren Fläche, Marie Curie als schmales Hochformat mit grauen Seiten, das Fahrrad als Zeichnung, „Wissenschaft & Weltall“ als brauner Kreis und ein Punkt (Jupiter und Erde maßstabsgetreu), der ohne Erklärung leer wirkt. Das verstößt gegen „Bilder einheitlich in Größe, Ausschnitt, Rahmen“ (`CLAUDE.md`).
- Vorschlag: alle sechs Kacheln mit einer Bildart. Entweder sechs Fotos mit `cover` und gleichem Seitenverhältnis (Jupiter als echtes Foto, das Fahrrad als Foto einer Kette) oder sechs Welt-Bilder aus dem Bildvorrat (W29 bis W34, „alle sechs oder keine“, [Einsatzplan](2026-12-15-bildvorrat-einsatzplan.md)). Entscheidung mit Screenshots beider Wege an den Nutzer.
- Wohin: Design-Schritt Welten (Welt-Kacheln und Köpfe der Weltseiten zusammen).

## 4. „Eine Frage. Zwei Welten.“ und „Heute ausprobieren“ (12:35 Uhr)

- Gepard und Löwe stehen mit grauen Rändern links und rechts in ihren Flächen; die Namen „Gepard“ und „Löwe“ stehen weit unter den Fotos, getrennt durch „Foto & Quelle“.
- Rechts steht „Safari mit Forscheraugen“ mit drei Stationen und dem Knopf „Verbindung auf Lernroute verfolgen“. Dass der Knopf zur Verbindung links gehört (Gepard und Löwe sind Stationen der Safari), sieht man nicht; Überschrift und Knopf sagen zwei verschiedene Dinge.
- Vorschlag: Fotos mit `cover` in gleicher Höhe, Name direkt unter dem Foto, „Foto & Quelle“ darunter; rechts ein Satz wie „Gepard und Löwe triffst du auf dieser Lernroute.“ und der Knopf „Safari starten“ (Text über die Textrunde).
- Wohin: Design-Schritt Startseite, zusammen mit Punkt 2.

## 5. Unter dem Paar und „Spielen, untersuchen, weiterreisen“ (12:36 Uhr)

- Unter Gepard und Löwe steht noch einmal „Lernroute: Safari mit Forscheraugen“, gleich neben dem Knopf rechts, der dieselbe Lernroute öffnet: zwei Wege zum selben Ziel auf einem Bildschirm. Dazu ein Satz für Erwachsene („Erklärungen und Fachquellen findest du auf den beiden Wissenskarten.“).
- Die drei Bereichsbilder sind drei verschiedene Arten: Globus als Zeichnung in einem hellen Kasten, eine Wellenkurve als Schaubild, der Jaguar als Foto mit grauen Seiten. Die Texte darunter sind ungleich lang und teils für Erwachsene („3D-Modell · KI-unterstützt“, „Eigene Modellvorschau · KI-unterstützt“, „Relative Modellkurven, keine örtlichen Wasserhöhen.“). Die Namen Spielplatz, Forscherlabor und Lernreisen stehen erst darunter, weit weg vom Bild.
- Vorschlag: eine Lernroute-Verknüpfung statt zwei; die drei Bereichskacheln mit einer Bildart (aus dem Bildvorrat 19, 20, 21, [Einsatzplan](2026-12-15-bildvorrat-einsatzplan.md)), Name über oder direkt unter dem Bild, ein kurzer Satz für Kinder, was man dort tut; der Hinweis „KI-unterstützt“ bleibt, wo eine KI-Illustration steht, aber klein und einheitlich. Texte über die Textrunde.
- Wohin: Design-Schritt Startseite.

## 6. „Entdeckung des Tages“ und Fuß (12:36 Uhr)

- Die Weltkarte ist klein, der Punkt groß; rechts viel leerer Raum. Unter der Karte steht ein Satz für Erwachsene („Eigene Übersicht nach Natural Earth. Punkte zeigen ungefähre Orte, keine Gebietsgrenzen.“), so groß wie der Text daneben.
- Die Frage „Warum gehört die Pflege einer Lehmoberfläche zur Geschichte des ganzen Bauwerks?“ ist für 5- bis 10-Jährige schwer; ein Foto der Moschee (die Karte hat eines) zöge mehr als die Weltkarte.
- Vorschlag: das Kartenfoto statt der Weltkarte, die kleine Weltkarte als Ortsmarke daneben; der Nachweis-Satz klein und einheitlich wie „Foto & Quelle“; die Frage der Tagesentdeckung aus der Einstiegsfrage der Karte. Fuß wie Punkt 1.
- Wohin: Design-Schritt Startseite; die Fragen über die Textrunde.
