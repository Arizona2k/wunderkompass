# Spieltest PR #160 „Kartenkopf am Handy“ (spieltester, 15.12.2026)

Helfer: `spieltester`, sonnet / high, Rolle 7 Jahre, Handy 390 × 664 mit Touch, Stand b1d9f307. Kein Kindertest. Bilder lagen im Scratchpad und gehen mit dem Chat verloren. Rohtext unverändert bis auf die Überschriften; was daraus wurde, steht am Ende.

### 1. Auftrag

Rolle: 7 Jahre, liest langsam, tippt auf Bilder. Ziel: drei Tiere und zwei Dinge aus der Zeitreise ansehen, eine Frage beantworten, zurück. Gerät: Chromium 390 × 664 mit Touch, `deviceScaleFactor` 1. Stand: http://127.0.0.1:4308 (b1d9f307). Skripte und Bilder liegen unter `/tmp/claude-0/s/245646116875/scratchpad/kk/` (Kürzel `kk/`), im Repository habe ich nichts geändert.

### 2. Ergebnis

Das Ziel ist erreicht.
- Tiere: Elefant, Panda (über „Dazu passt“) und Löwe (über „Die Tierwelt“).
- Zeitreise: UNO und „Menschen landen auf dem Mond“.
- Dazu: Mondphasen-Karte, Wissenslinks, Route, Neuladen und „Für Eltern“.
- Der Kartenkopf (Name über dem Bild) funktioniert überall bis auf die Route (Befund 1).
- Die Prüfung wurde nicht in einem durchgehenden Lauf gespielt, sondern in vielen kurzen Skripten, die jeweils den Weg bis zur Karte neu abspielten. Gezählt waren das rund 60 Handlungen, weil die Wege mehrfach neu abgespielt wurden. Als Spielhandlungen im eigentlichen Sinn sind es etwa 30, der Rest sind Prüfwege wie Zurück, Neuladen und Eltern-Dialog.

### 3. Ablauf

Bilder liegen alle unter `/tmp/claude-0/s/245646116875/scratchpad/kk/`; die erste Zahl ist jeweils der Lauf-Kürzel mit Nummer.
1. Startseite (`a-01-start.png`): Frage „Was möchtest du heute verstehen?“, Suchzeile, darunter ein Bild. Der erste Bildschirm ist klar, das Bild ist halb sichtbar.
2. Suche „Elefant“, getippt (`b-02-treffer.png`): Der Dialog zeigt oben das Feld und einen Treffer. Ein Tipp auf den Treffer führt zur Karte.
3. Ankunft Elefant (`d-01-elefant-ankunft.png`, scrollY 0):
   - Zu sehen sind „Zurück“, „Die Tierwelt“, der Name in 2 Zeilen und das ganze Foto samt Fotonachweis.
   - Messwerte: Name 190–259 px, Foto 275–535 px, Leiste ab 600 px.
   - Das Kind sieht Bild und Namen und weiß, wo es ist. Nach 1,5 s hat sich nichts verschoben.
4. Frage (`f-01-falsch-rueckmeldung.png`, `f-02-richtig.png`): Erst falsch („Unter Wasser atmen wie ein Fisch“), dann richtig. Die Rückmeldung „Noch nicht ganz. Versuch es noch einmal!“ und danach „Richtig!“ ist sichtbar. Die Antworten waren bei jedem Laden neu gemischt.
5. „Dazu passt“ zu Panda (`g-01-dazu-passt.png`, `g-02-panda-0.3s.png`): Name 190–225 px, Foto darunter komplett sichtbar, scrollY 0. Zurück-Geste (`g-05-zurueck-1.8s.png`): Das Kind landet wieder bei „Dazu passt“ auf der Elefanten-Karte, 32 px weiter unten als zuvor (Befund 3).
6. „Mehr erfahren“ geöffnet, „Klima erkunden“ getippt (`k-01-klima-link.png` bis `k-05-zurueck-1.9.png`): Die Lernreise öffnet oben (`k-02-klima-0.4s.png`) mit „Alle Lernreisen“ und dem Namen des Kapitels. Zurück-Geste: scrollY 3533 vor und nach dem Tipp, „Mehr erfahren“ ist noch offen. Das passt genau.
7. UNO (`m-01-uno-treffer.png`, `m-02-uno-ankunft.png`): Der Treffer steht an zweiter Stelle, davor steht eine Lavaröhre auf Jeju. Auf der Zeitreise-Karte sind Name (2 Zeilen) und Briefmarke komplett sichtbar. Die Frage „Warum wurde die UNO gegründet?“ habe ich richtig beantwortet (`n-01-uno-richtig.png`). Dann „Dazu passt“ zu Nelson Mandela (`n-03-mandela.png`): Name und Foto oben, scrollY 0. Zurück-Geste (`n-04-zurueck.png`): wieder bei „Dazu passt“, rund 58 px weiter unten.
8. Mond (`o-01-mond-treffer.png`, `p-02-getippt.png`): Die Trefferliste hat rund 28 Einträge, oben stehen vier Reisekapitel. Ich habe „Menschen landen auf dem Mond“ (Zeitreise) gewählt (`q-01-landung-ankunft.png`): Name und Foto des Astronauten sind sichtbar.
9. „Dazu passt“ zur Mondphasen-Karte „Warum verändert der Mond seine Form?“ (`r-02-mondphasen-ankunft.png`): Name 190–259 px, Zeichnung der vier Phasen darunter. Das passt.
10. Route (`t-01-route-links.png` bis `t-04-zurueck.png`): „Mehr erfahren“ geöffnet, „Vom Mond bis zum Meer“ getippt. Die Ankunft ist siehe Befund 1. Zurück-Geste: scrollY 3723 vorher und nachher, „Mehr erfahren“ noch offen. Das passt genau.
11. Neuladen mitten in der Elefanten-Karte (`v-01-nach-reload.png`): Hash bleibt, die Seite steht oben bei scrollY 0 (vorher 1200).
12. Ganz unten (`v-02-unten.png`): Die Fußzeile mit „Was ist neu?“, „Für Eltern“ und „Für offline vorbereiten“ ist über der Leiste sichtbar, nichts verschwindet dahinter. „Für Erwachsene: Quellen und Lernziele“ aufgeklappt (`v-03-erwachsene-offen.png`) und wieder zugeklappt (`v-05-erwachsene-zu.png`): Die Seite bleibt an der Stelle.
13. „Für Eltern“ unten (`w-01-eltern-offen.png`, `w-02-eltern-zu.png`): Der Dialog „Gemeinsam die Welt verstehen“ öffnet. Das X („Hinweise schließen“) ist 44 × 44 px und schließt. Danach steht die Seite wieder bei scrollY 3148, der Fokus liegt auf „Für Eltern“.
14. Löwe über „Die Tierwelt“ (`z-01-loewe-ankunft.png`, `z-02-zurueck-link.png`): Name oben (190–225 px), Foto darunter (241–501 px). Der App-Link „Zurück“ und die Zurück-Geste führen beide zur Liste, die Löwe-Karte ist dort umrahmt. Das ist gut.
15. „Wangari Maathai“ aus „Mehr erfahren“ (`aa-01-maathai-ankunft.png`, `aa-02-zurueck-elefant.png`): Name und Foto sichtbar. Zurück-Geste führt zum Link, „Mehr erfahren“ ist noch offen. Eine zweite Zurück-Geste führt zur Startseite oben (`aa-03-zurueck-start.png`).
16. Karte ohne Foto („Ein Jahr, zwei verschiedene Sommer“, `bb-01-sommer.png`): Es steht ein Kolben-Symbol an der Stelle des Fotos.

### 4. Befunde



*Wichtig*
1. **Verwirrend (Route): Der Kartenkopf der Route scrollt nach der Ankunft zu weit.**
   - Stelle: Route „Vom Mond bis zum Meer“ aus „Mehr erfahren“ der Mondphasen-Karte, `t-03-route-1.7s.png`.
   - Passiert: Die Seite steht bei scrollY 533. Der Routenname und „Station 1 von 7“ stehen darüber, ebenso der Knopf „Alle Welten“. Der erste Bildschirm zeigt dieselbe Mondphasen-Karte wie vorher.
   - Folge: Das Kind sieht nicht, dass es in einer Route ist und was „Zurück“ wäre. Es hält die Seite womöglich für unverändert, der Knopf „Alle Welten“ fehlt auf dem ersten Bildschirm.
   - Gegenprobe: Direkter Aufruf `#world/route/moon-to-sea` steht bei scrollY 0 (`cc-01-route-direkt.png`); Reload der Route bleibt bei 0.
   - Vorschlag: Beim Ankommen auf einer Route ganz nach oben und erst dann den Kopf der Station zeigen, oder den Routenkopf als eine Zeile oben lassen.
2. **Verwirrend: Das Banner „Weiter entdecken / Großer Panda / Fortsetzen“ erscheint nach der Rückkehr auf der Elefanten-Karte.**
   - Stelle: Direkt nach Zurück-Geste von Panda zu Elefant und von Mandela zu UNO (`i-02-zurueck-oben.png`).
   - Passiert: Über „Zurück“ und Namen steht ein 163 px hohes Banner. Es bietet genau die Karte an, von der das Kind gerade zurückkam. Beim ersten Ankommen und nach den Wissenslinks (Klima, Wangari Maathai) erscheint es nicht.
   - Folge: Das Banner schiebt Name und Foto nach unten, der Name steht bei Scroll-Anfang erst bei 353 px.
   - Offen: Ob das Banner neu in diesem PR ist, weiß ich nicht. Vermutung: Es ist ein vorhandener „Weiter“-Baustein, den die neue Rückkehr-Logik zum Rückkehrziel zählt.
   - Vorschlag: Nach der Zurück-Geste kein Banner zeigen, oder nicht für die Karte, von der man zurückkam.

*Feinschliff*
3. **Zurück-Position nicht ganz genau.** Bei „Dazu passt“ landet das Kind rund 32 px (Panda, `g-05-zurueck-1.8s.png`) und rund 58 px (Mandela, `n-04-zurueck.png`) unter der alten Stelle. Dabei wächst die Seite um 163 px (Banner, Befund 2). Für ein Kind kein Problem, Wissenslink und Route landen exakt (scrollY 3533 und 3723 vor und nach dem Tipp). Die Karte „Dazu passt“ selbst bleibt sichtbar.
4. **Neuladen mitten in der Karte springt nach oben (scrollY 0 statt 1200).** Das ist normal, nur: Das Kind verliert seinen Platz, der Hash bleibt (`v-01-nach-reload.png`).
5. **Suche am Handy, Reihenfolge.**
   - „UNO“ liefert zuerst die Lavaröhre von Jeju (Suchtreffer in „Geomunoreum“), dann erst die UNO-Karte.
   - „Mond“ zeigt zuerst vier Reisekapitel und erst später Karten wie „Warum verändert der Mond seine Form?“. Das sind rund 28 Treffer, für ein 7-jähriges Kind viel.
   - Außerdem scrollte der Dialog beim ersten Mond-Lauf mit `fill()` von selbst so weit, dass das Suchfeld oben nicht mehr zu sehen war (`o-01-mond-treffer.png`). Mit echtem Tippen (`keyboard.type`, `p-02-getippt.png`) trat das nicht auf; Ursache offen, das Kind tippt echt.
6. **Karte ohne Foto zeigt ein Kolben-Symbol (Labor-Zeichen)** auf „Ein Jahr, zwei verschiedene Sommer“ (`bb-01-sommer.png`). Das kann ein Kind für ein Labor halten. Der Titel bricht schmaler (3 Zeilen, rund 200 px) als der Bildschirm breit ist.
7. **Lesehürde.** Die Bildunterschrift der UNO-Briefmarke ist lang („Die englischen Wörter oben heißen auf Deutsch …“), das Bild selbst ist englisch beschriftet. Die „Zeichnung“-Marke liegt auf der dunklen Mondphasen-Fläche eng am ersten Mond (`r-02-mondphasen-ankunft.png`).
8. **Fragen.** Bei Apollo-11-Team und UNO sind die falschen Antworten absurd („Marie Curie und Gutenberg“, „Um neue Kriege zu beginnen“). Das ist für Entdecker leicht (Ratemuster, Ausschluss). „Elefant/Rüssel“ ist mit Vorwissen leicht.
9. **„Für Eltern“ heißt unten „Für Eltern“, im Dialog „Für Begleitpersonen“, auf der Karte „Für Erwachsene: Quellen und Lernziele“.** Drei Namen für verwandte Dinge.

*Blockierend:* keine. Keine Sackgasse, kein abgeschnittener Name, nichts hinter der Leiste.

### Antworten auf die Fragen je Schritt

| Ort | Bild sichtbar | Name sichtbar | Weiß, wo es ist |
|---|---|---|---|
| Elefant (Suche) | Ja, komplett | Ja | Ja |
| Panda (Dazu passt) | Ja, komplett | Ja | Ja |
| Löwe (Welten-Liste) | Ja, komplett | Ja | Ja |
| UNO | Ja, komplett | Ja | Ja |
| Mandela | Ja, komplett | Ja | Ja |
| Mond-Landung | Ja | Ja | Ja |
| Mondphasen | Ja (Zeichnung) | Ja | Ja |
| Wangari Maathai | Ja | Ja | Ja |
| Route „Vom Mond bis zum Meer“ | Ja (derselbe Mond wie vorher) | Karte ja, Route nein | **Nein** (Befund 1) |
| Karte ohne Foto | Kolben statt Foto | Ja | Ja |

### 5. Was Spaß machte


- Die großen Fotos direkt unter dem Namen (Elefant, Löwe, Mandela, Astronaut).
- „Rate mal!“ mit falsch und richtig und der kurzen Erklärung.
- Zurück-Geste und App-Link „Zurück“ führen verlässlich zurück, auch mit offenem „Mehr erfahren“ (Klima und Route exakt).
- Die Löwe-Karte ist beim Zurückkommen in der Liste umrahmt, das ist gut sichtbar.
- Das Ziel in der Zeitreise („Menschen landen auf dem Mond“ mit Astronaut) ist ein guter Einstieg.

### 6. Browser-Meldungen

Keine Konsolenfehler, keine Seitenfehler, keine gescheiterten Anfragen in allen Läufen.

### 7. Nicht geprüft


- Ton („Vorlesen“) und 3D-Globus.
- iPhone-13-Gerät und -Pixelmaß sowie echte Adressleiste und Tastatur am Handy (die Fensterhöhe war fest 664).
- Firefox, WebKit.
- Foto-Schärfe (`currentSrc` nicht gemessen).
- Ob Befund 2 (Banner) in diesem PR neu ist.
- Der alte Stand zum Vergleich der Route (Befund 1), weil ich nichts bauen sollte.

### Ideen (höchstens zwei)
1. Nach dem Ankommen auf einer Route den Kopf der Route mit „Station 1 von 7“ als dünne Zeile über dem Kartenkopf lassen (oder ganz oben starten). Beleg: `t-03-route-1.7s.png` gegen `u-01-route-oben.png`.
2. Die Suche nach „Mond“ sollte die Wissenskarte „Warum verändert der Mond seine Form?“ vor den vier Reisekapiteln zeigen und kürzer sein. Beleg: `o-01-mond-treffer.png`, `p-02-getippt.png`.

### Für meine Anleitung (höchstens zwei)
1. Das Suchfeld auf der Startseite ist ein Knopf mit dem Namen „WunderKompass durchsuchen“ (nicht „Suche nach Themen“). Im Suchdialog tippt man das Feld mit `getByPlaceholder('Wonach suchst du?')`, mit `fill()` scrollte die Trefferliste bei langen Listen weg. Dann besser `keyboard.type`.
2. Treffer in der Suche und Karten sind keine „Entdecken“-Knöpfe, sondern Knöpfe mit dem Kartennamen im Dialog: `getByRole('dialog').getByText('Name', {exact: true}).tap()`. Der „Zurück“-App-Link ist `getByRole('link', {name: 'Zurück'})`.

## Was daraus wurde

| Befund oder Vorschlag | Entscheidung |
|---|---|
| Befund 1 Route rollt zu weit | Behoben: Auf einer Route rollt die Ankunft die Zeile „Station 1 von 7“ nach oben, die Karte steht darunter (`kartenTitelZeigen` in `app/hash-route.ts`); der Testschritt `ankunftRoute` verlangt die Zeile oben. |
| Befund 2 Kasten „Weiter entdecken“ nach „Zurück“ | Die Lesestelle bleibt jetzt trotzdem, wo sie war (W1 der [Code-Prüfung](2026-12-15-kopf-handy-code-pruefung.md)). Ob der Kasten auf Kartenseiten nach „Zurück“ überhaupt erscheinen soll: BACKLOG (Phase 1, Punkt 26, Prüfungen von PR #160). |
| Befund 3 Zurück-Position ungenau | Behoben mit W1 der Code-Prüfung. |
| Befund 4 Neuladen springt nach oben | BACKLOG (ebenda). |
| Befund 5 Suche: Reihenfolge und Menge | BACKLOG (ebenda), mit der Rangfolge der Suche bei kurzen Wörtern aus PR #159. |
| Befund 6 Kolben statt Foto | BACKLOG (ebenda); echte Bilder kommen aus dem Bildvorrat. |
| Befund 7 lange Bildunterschrift der Briefmarke, Schild auf der Mondzeichnung | BACKLOG (ebenda), mit der nächsten Textrunde. |
| Befund 8 absurde falsche Antworten | BACKLOG (ebenda), mit dem `stufen-pruefer`. |
| Befund 9 drei Namen für den Elternbereich | BACKLOG (ebenda), an die `kinder-redaktion`. |
| Idee 1 Routenkopf als Zeile oben lassen | übernommen in `app/hash-route.ts`: „route-progress-note“ (die Stationszeile steht nach der Ankunft oben). |
| Idee 2 Suche „Mond“ kürzer, Karte vor Reisekapiteln | BACKLOG (ebenda, Befund 5). |
| Anleitung 1 Suchknopf und Tippen im Dialog | übernommen in `.claude/agents/spieltester.md`: „WunderKompass durchsuchen“, „nicht mit `fill()`“ |
| Anleitung 2 Treffer und Zurück finden | übernommen in `.claude/agents/spieltester.md`: „Treffer sind keine Knöpfe“ |
