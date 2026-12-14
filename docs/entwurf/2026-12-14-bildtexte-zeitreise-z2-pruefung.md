# Bildtexte Zeitreise Z2: Prüfung (14.12.2026)

Geprüft wird der [Entwurf des `karten-autor`](2026-12-14-bildtexte-zeitreise-z2-entwurf.md) für acht Geschichtskarten (Bilder aus dem [Bildbericht Z2](2026-12-14-zeitreise-z2-bilder.md)). Die Berichte stehen wörtlich darunter, in der Reihenfolge ihres Eintreffens; am Ende folgt „Entscheidung“.

Ideen und Vorschläge „Für meine Anleitung“ werden über die ganze Datei durchgezählt, in der Reihenfolge der Abschnitte (siehe „Was daraus wurde“ am Ende).

## Stufen

Helfer: `stufen-pruefer`, 14.12.2026. Ich habe keine Dateien im Repository geändert.

**Gelesen:**
- `docs/fehler-nicht-wiederholen.md`, ganz (Zeile 1 bis 127)
- meine Anleitung, S1 bis S7 in `docs/entwurf/2026-11-23-phase-1-ergaenzung-stufen.md` und Abschnitt B in `…-spannung.md`
- in `docs/entwurf/2026-12-14-bildtexte-zeitreise-z1-pruefung.md` die Abschnitte „Stufen“ und „Stufen (Runde 2)“
- den Entwurf `docs/entwurf/2026-12-14-bildtexte-zeitreise-z2-entwurf.md`
- die acht Karten ganz aus `app/world-catalog.json`, mit `kartenFragen` ausgegeben, dazu ihre `:mini`-Einträge aus `app/challenge-hints.json`
- die Reihenfolge im Kartenkopf (`app/kern/karte/wissenskarte.tsx`, Zeilen 206 bis 228): Bild mit Bildunterschrift und Nachweis, Titel, Einleitung, dann „Rate mal!“. „Ganz einfach“ (`learning.starter`), „Kurz erklärt“ und `surprise` stehen darunter. „Ordne richtig“ erscheint nur ab seiner eigenen Stufe (Zeile 289).
- die acht Bildvorschauen

Die Prüfungsdatei Z2 habe ich nicht gelesen.

**Gemessen** (Skripte unter `/tmp/claude-0/s/245646116875/scratchpad/z2pruef-stufen/`):
- `funk.mjs` ist eine wörtliche Kopie von `bildtextFunde`, `koederFunde`, `woerter` und `gleicherStamm` aus `tests/bildtext-hinweise.test.mjs`.
- `pruef.mjs` prüft die acht Karten mit Bildunterschrift und Urheber aus `z2text/check/entwurf.json`.
- `kandidaten.mjs` prüft meine Vorschläge für Hinweise.
- Den echten Test habe ich einzeln laufen lassen: 4 von 4 grün. Die Entwurfsbilder stehen noch nicht in `world-photos.json`, dieser Lauf belegt für Z2 also nichts.

### 1. Gesamteindruck

Alle acht Karten spielen auf allen drei Stufen nur die Entdecker-Hauptfrage. Gemessen: `moreQuestions`, `claims`, `challenges` und `ordnen` sind überall 0. Kein Bildtext verrät eine Antwort: `bildtextFunde` findet bei allen 8 Karten nichts. Bei Webb und Kompass macht das Bild die Frage nur ein wenig leichter, und das ist auf Entdecker in Ordnung. Bei der ISS steht die Antwort ohnehin schon im Kartentitel (alter Stand). Die echten Probleme liegen im alten Stand: zwei veraltete Hinweise (Webb, Mauer), ein Hinweis, der für Entdecker zu abstrakt ist (Web), und bei 5 von 8 Karten ist die richtige Antwort die einzige längste.

### 2. Einstufung (gelesen gegen Bildunterschrift, Urheberzeile, Label, Titel und Einleitung)

| Karte, Frage | Stufe | Wirkung des Bildtexts |
|---|---|---|
| `history-ww2` | Entdecker, bleibt | Kein Bezug zur Frage nach dem Frieden. Für den Test teilt „Menschen“ den Stamm mit der richtigen Antwort „…Menschenrechte“; das ist harmlos, weil es keine Falle ist. |
| `history-un` | Entdecker, bleibt | Viele Flaggen nebeneinander stützen „Zusammenarbeit“ leicht. Das ist ein kleiner Denkschritt und kein Ablesen. |
| `history-berlin_wall_fall` | Entdecker, bleibt | Keine Jahreszahl in Bildunterschrift und Urheber („SSGT F. Lee Corkran“). Auf dem Foto ist keine Zahl lesbar. Die Frage bleibt eine Erinnerungsfrage, siehe Befund 2. |
| `history-iss` | Entdecker, bleibt | Die Bildunterschrift schließt „Eine Tierart“ aus („Bewohner“) und „Ein Land auf der Erde“ („schweben“). Die Antwort steht aber schon fast wörtlich im Titel, siehe Befund 4. |
| `history-webb` | Entdecker, bleibt | „Stern“ in der Bildunterschrift teilt den Stamm mit der richtigen Antwort „Sterne und Galaxien erforschen“ (mit `woerter`/`gleicherStamm` gemessen). Leichter wird die Frage dadurch kaum, denn beide Fallen sind Quatsch und der Titel „Neue Bilder vom Universum“ zeigt schon dorthin. |
| `history-web` | Entdecker, bleibt | Kein Antworttext und kein Antwortstamm im Bildtext. In Kinderlogik teilen „Webseite“ und die Falle „Papierseiten“ das Wort „Seite“. Der Satz widerspricht der Falle aber eher (die Seite liegt auf einem Computer). Kein Befund. |
| `history-zero` | Entdecker, bleibt | Ziffern sieht man nur im Bild. Dort stehen 8 und 0 als heutige Ziffern unter den alten Zeichen, das löst „8 + 0“ nicht. Die Bildunterschrift hat keine Ziffer. |
| `history-compass` | Entdecker, bleibt | „Süden“ ist eine Richtung und zeigt leicht auf „Eine Richtung finden“. Das tun die Einleitung („zur Orientierung“) und der Titel schon. Auf Entdecker in Ordnung. |

**Zu Offen 3:** Ich stimme dem Entwurf zu. Keine Bildunterschrift muss wegen der Stufen geändert werden. Bei der Mauer ist die Unterschrift sogar ein Gewinn: Sie unterscheidet zwei Öffnungstage ohne Jahreszahl und ist gutes Futter für spätere Aufgaben (Abschnitt 4).

### 3. Befunde

**1. Webb-Hinweis (Offen 4), `app/challenge-hints.json` `history-webb:mini`: veraltet. Der Vorschlag ist fair, mit einer kleinen Änderung.**
- Heute lautet der Hinweis: „… Vergleiche seine Aufgabe mit der eines Fahrzeugs oder einer Telefonanlage.“ Die Antworten heißen aber „Eine Brücke bauen“ und „Alle Tiergeräusche hören“. Der zweite Satz führt also ins Leere.
- Prüfung des Vorschlags „Ein Teleskop ist ein sehr großes Fernrohr. Was kann man mit einem Fernrohr am Himmel anschauen?“:
  - `koederFunde`: keine Treffer.
  - Er hat 95 Zeichen, liegt also im erlaubten Bereich.
  - Er nennt die richtige Antwort nicht.
- Für Entdecker passt er: ein Denkschritt (Himmel → Sterne).
- Kleiner Stolperstein in Kinderlogik: „am Himmel anschauen“ kann für ein 6-jähriges Kind auch „Vögel“ heißen (Fernglas), und das führt in die Nähe von „Tiergeräusche“.
- Empfohlene Fassung: **„Ein Teleskop ist ein sehr großes Fernrohr. Was kann man mit einem Fernrohr nachts am Himmel anschauen?“**
  - 102 Zeichen, `koederFunde` leer, nennt die richtige Antwort nicht.
- Die `kinder-redaktion` sollte gegenlesen: Satz 1 doppelt fast „ist ein großes Fernrohr im Weltall“ aus `learning.starter`. Für einen Hinweis ist das aber in Ordnung.
- Weitere Hinweise auf der Webb-Karte: keine. Es gibt nur `:mini`, kein `questionFeedback` und keine Zusatzfragen.

**2. Gleiches Problem auf der Mauer-Karte, `history-berlin_wall_fall:mini` (alter Stand).**
- Der Hinweis „Unterscheide die Öffnung der Grenzübergänge von der späteren staatlichen Wiedervereinigung …“ warnt vor einer Falle, die es nicht gibt. Die Antworten sind 1989, 1961 und 1903; 1990 kommt nicht vor.
- Für ein 6-jähriges Kind hilft er nicht („staatlichen Wiedervereinigung“).
- Vorschlag: **„Erst wurde die Mauer gebaut. 28 Jahre später gingen die Übergänge auf. Welche Zahl liegt am nächsten an heute?“**
  - 110 Zeichen.
  - Gegen Köder ist er sicher, denn die falschen Antworten sind Zahlen und `woerter` übergeht Ziffern.
  - Er nennt die Antwort nicht.
  - Er hilft Entdeckern („die späteste Zahl“) und lädt Größere zum Rechnen ein (1961 + 28).
  - „28 Jahre“ (13.08.1961 bis 09.11.1989) bitte vom `fakten-pruefer` bestätigen lassen.
  - Der Hinweis passt zur neuen Bildunterschrift; beide nennen kein Jahr.

**3. Web-Hinweis, `history-web:mini` (alter Stand).**
- Text: „Vergleiche ein Verkehrsnetz mit einem Dienst, der dieses Netz benutzt. Müssen Netz und Dienst dasselbe sein?“
- Das ist der einzige Köder-Treffer der acht Karten: `history-web: dasselbe ~ dasselbe`. Er steht schon in `tests/fixtures/hinweis-koeder-bestand.json`, Zeile 31.
- Inhaltlich widerspricht der Hinweis der Falle „Beides ist genau dasselbe“. Er ist aber für Entdecker zu abstrakt („Verkehrsnetz“, „Dienst“).
- Vorschlag: **„Erst gab es die Straßen, dann fuhren Busse darauf. Beim Internet und beim Web war es auch so. Was war zuerst da?“**
  - 112 Zeichen, `koederFunde` leer.
  - Bitte nicht „genauso“ schreiben: Das trifft die Falle „genau dasselbe“ (gemessen: `genauso ~ genau`).
- Nebenwirkung: Der Eintrag in Zeile 31 der Bestandsliste trifft dann nicht mehr und muss gestrichen werden. Die Liste hat heute 100 Einträge; `BESTAND_HOECHSTENS` sinkt dann auf 99.
- Falls Claude den Hinweis behalten will, gehört das Paar mit Grund in `AUSNAHMEN` („Hinweis widerspricht der falschen Antwort“).

**4. ISS, Titel gegen Hauptfrage (alter Stand, gilt auf allen Stufen).**
- Der Titel „Ein gemeinsames Labor im Weltraum“ ist fast wörtlich die richtige Antwort „Ein gemeinsames Forschungslabor im Weltraum“. Er steht über „Rate mal!“.
- Auf Entdecker ist das als Erkennen vertretbar. Weil die Karte aber auf Profi und Experte nur diese Frage spielt, ist sie dort reines Ablesen.
- Das ist derselbe Fall wie der Flug-Titel in Z1. Die Abhilfe ist eine Profi-Frage (Abschnitt 4), kein neuer Titel.

**5. Ratemuster der acht Hauptfragen (Frage 4 des Auftrags), mit `node -e` gemessen:**
- Die richtige Antwort ist die einzige längste bei 5 von 8 Karten:
  - ww2: 44 gegen 22/20
  - UNO: 40 gegen 26/29
  - ISS: 43 gegen 21/12
  - Webb: 30 gegen 17/24
  - Kompass: 20 gegen 14/14
- Nicht auffällig sind Mauer (4/4/4), Web (33 gegen 25/33) und Null (1 gegen 1/2).
- Die einzige kürzeste ist sie bei keiner Karte.
- Alle Geschichtskarten: einzige längste bei 23 von 34 Hauptfragen, einzige kürzeste bei 2 von 34. 29 von 34 haben keine Zusatz- oder Challenge-Fragen.
- Auf Entdecker sind Quatsch-Fallen erlaubt. Längere Fallen bauen hier nur dann mit, wenn eine Karte ohnehin angefasst wird.

**6. ww2 ohne Hinweis:** Kein Befund. Alle 6 `sensitive`-Karten haben keinen Hinweis (gemessen), das ist also einheitlich und wohl Absicht. Die Frage ist ohne Hinweis machbar.

### 4. Lücken, Ideen 1 und 2 des Entwurfs, kurz eingeschätzt

**Idee 1, „Ordne richtig“ auf der Mauer-Karte:**
- So wie vorgeschlagen (3 Teile) ist sie **höchstens Profi**:
  - Die neue Bildunterschrift steht ganz oben und nennt „Öffnung → Brandenburger Tor kurz vor Weihnachten“.
  - `surprise` nennt „1989 → 1990“.
  - Beide Beziehungen stehen also wörtlich auf der Karte (Wiederfinden), bei nur 6 möglichen Reihenfolgen.
- Für **Experte** braucht es 4 bis 5 Teile mit einem Denkschritt:
  - friedliche Demonstrationen
  - Grenzübergänge öffnen
  - Übergang am Brandenburger Tor
  - Wiedervereinigung
  - eventuell den Mauerbau von der verlinkten Karte `history-berlin_wall_build`
- Glaubwürdige Verwechslungen, die die Aufgabe tragen:
  - „Mauerfall = Wiedervereinigung“
  - „Tor ging am selben Tag auf“
  - „Demonstrationen erst nach der Öffnung“; die Ursache muss das Kind selbst erschließen, denn die Karte sagt es nur in `more`.

**Idee 2, Profi-Frage zur Web-Karte („Warum klebte ‚Nicht ausschalten!‘ darauf?“):**
- Die Frage taugt für **Profi**, nicht für Experte. Beide Sätze der Bildunterschrift stehen direkt darüber, das Kind muss sie nur verbinden.
- Beste Falle: **„Sonst wäre das ganze Internet ausgefallen“**. Sie ist glaubwürdig, eindeutig falsch und trifft genau die Kernverwechslung der Karte (Web gegen Internet).
- „Er wurde sonst zu heiß“ ist schwach, denn Ausschalten kühlt.
- Halb richtige Fallen meiden, zum Beispiel „Sonst wäre Tims Arbeit verloren“.
- Auf gleiche Länge achten.
- Eine **Experten-Fassung** wäre „Fehler finden“: „Lena sagt: Wäre dieser Rechner ausgegangen, wäre das ganze Internet weg gewesen. Was stimmt nicht?“ Das Kind braucht dafür Bildunterschrift und `surprise` zusammen.

**Weitere passende Aufgabenarten aus S5:**
- **ISS, Profi:** „Warum schweben die Orangen?“
  - Falle: „Im Weltraum gibt es keine Schwerkraft“. Das ist das häufigste Missverständnis, glaubwürdig und eindeutig falsch.
  - Die Antwort steht in `surprise` unter der Frage, darum Profi und nicht Experte.
- **Kompass, Experte (übertragen):** Das rote Zeichen steht für Süden. Wohin steuert ein Seefahrer, der nach Norden will? Richtig wäre das Zeichen gegenüber. Den Wortlaut zur Nadel muss der `fakten-pruefer` mit RMG klären.
- **Null, Experte:** übertragen mit `surprise` („25 und 205“): „Welche Zahl sähe ohne Null aus wie 37?“ (307 oder 370).

### 5. Unsicher

- Ob 6-jährige Kinder „am Himmel“ mit Vögeln verbinden und ob sie „am nächsten an heute“ verstehen, kann nur Rückmeldung von echten Kindern klären.
- „28 Jahre“ und die Nadel-Aussage beim Kompass habe ich nicht gegen Quellen geprüft; das ist Sache des `fakten-pruefer`.
- Die Bildgrößen im Kartenkopf habe ich nicht gemessen, das macht der `design-pruefer`.

### Ideen

1. **Test „Hinweis zielt auf eine Falle, die es nicht gibt“:**
   - Was der Test tut: Er meldet `:mini`-Hinweise, die eine Jahreszahl oder ein Kernwort einer früheren Antwortfassung nennen, das in keiner heutigen Antwort und nirgends auf der Karte steht.
   - Möglicher Weg: Abgleich mit `retained-answer-wording` und der Antwortliste aus `scripts/antworten-stand.mjs`.
   - Anlass: Webb („Fahrzeug, Telefonanlage“) und Mauer („Wiedervereinigung“, 1990 ist keine Antwort). Beide sind veraltet, weil die Fallen später getauscht wurden.
   - Nutzen: Entdecker bekommen einen Hinweis, der wirklich hilft.
2. **Paket „Experte ehrlich machen“ zuerst mit den Karten beginnen, deren Antwort im Titel steht:**
   - Gemeint sind ISS und Flug, gemessen als fast wörtliche Übereinstimmung von Titel und richtiger Antwort.
   - Nutzen: Dort spielen Profi- und Experten-Kinder heute reines Ablesen. Eine einzige Profi-Frage je Karte (z. B. die Orangen) behebt das sofort.

### Für meine Anleitung

1. **Hinweise gegen die heutigen Antworten lesen:** Ein Satz, dass jeder Hinweis der Karte gegen die *heutigen* Antworten gelesen wird, nicht nur gegen Köder. Spricht er von einer Falle, die es nicht mehr gibt, ist das ein Befund. `koederFunde` findet das grundsätzlich nicht.
2. **Was über „Rate mal!“ steht:** Neben Bildtext, Nachweis und Titel steht auch die **Einleitung** (`intro`) im Kartenkopf über „Rate mal!“ (`wissenskarte.tsx`, Zeile 214). `learning.starter` („Ganz einfach“) und `surprise` stehen darunter. Die Anleitung nennt heute nur Bildtext, Nachweis und Titel.

## Kinder

Helfer: `kinder-redaktion`, 14.12.2026. Überschriften eine Ebene tiefer gesetzt, sonst wörtlich.

Gelesen habe ich `docs/fehler-nicht-wiederholen.md` bis Zeile 127, meine Anleitung, `/textrunde` Schritt 2, die Z1-Entscheidungen der Runden 1 bis 3 und den Entwurf. Dazu die acht Karten in `app/world-catalog.json`, ihre `:mini`-Hinweise in `app/challenge-hints.json`, `kartenFragen` und `kartenbild.tsx`/`world-media.tsx` (wie die Nachweiszeile aussieht) und `app/kern/neuigkeiten.ts`. Alle acht Bildvorschauen habe ich mir selbst angesehen. Die Prüfdatei der anderen Prüfer habe ich nicht gelesen. Ich habe keine Datei geändert und keine Arbeitsdateien angelegt.

### 1. Gesamteindruck: gut

Die Bildunterschriften sind ruhig und kurz und zeigen auf etwas, das man im Bild findet. Keine verrät eine Antwort. Der Ton beim Zweiten Weltkrieg passt: Gedenkort statt Gewalt. Ich habe sechs kleinere Funde:
- „UNO“ steht vor der Erklärung, und Kinder kennen UNO als Kartenspiel.
- Bei der Mauer ist unklar, welche Öffnung gemeint ist.
- „Bewohner der ISS“ ohne „Raumstation“ lockt leicht zu „Ein Land auf der Erde“.
- „Hinten“ und „über Tausende Jahre“ lassen sich zweifach lesen.
- „Der Zettel“ steht im Bildtext, ohne vorher eingeführt zu sein.
- „Was ist neu?“ spannt „vom … bis zur ISS“, obwohl die Webb-Karte jünger ist.

### 2. Befunde je Karte

#### 1. history-ww2 (Westerplatte)
- **„Hinten auf dem Hügel“:** Das kann man zweifach lesen: hinten im Bild oder auf der Rückseite des Hügels. Außerdem sind die dunklen Säulen vorn viel größer. Ein Kind hält eher sie für das „hohe Denkmal“. Mit „Oben“ und „aus Stein“ ist es eindeutig, denn das graue Denkmal steht wirklich oben im Bild und oben auf dem Hügel.
- **„auf der Westerplatte“:** Kinder hören „Platte“ und denken an einen Gegenstand. Wenn man es ausdrücklich als Ortsnamen einführt, ist es klar. „Küste Polens“ (Genitiv) ist schwerer als „Küste von Polen“.
- **„Kriegsbeginn“:** Das passt. Kinder zerlegen es wie „Schulbeginn“, und das Intro sagt gleich danach, welcher Krieg und wann.
- **Ton:** passt. Es kommen keine Gewalt und keine Zahlen von Opfern vor.
- **Köder:** keiner. „Erinnern“ stützt eher die richtige Antwort „Gespräche, Zusammenarbeit …“.
- **Vorschlag caption:** „Oben auf dem Hügel siehst du ein hohes Denkmal aus Stein. Der Ort heißt Westerplatte und liegt an der Küste von Polen. Dort erinnern Menschen jedes Jahr am 1. September an den Kriegsbeginn.“
  - Die Sätze haben 11, 11 und 11 Wörter.
  - Zwischen „Steindenkmal“ (Alt-Text) und „Denkmal aus Stein“ gibt es keine gemeinsame Folge von 3 Wörtern.
- **alt_de:** passt.

#### 2. history-un (Flaggen in New York)
- **„UNO“, als Wort, das Kinder anders kennen:** Viele 5- bis 10-Jährige kennen UNO als Kartenspiel. Die Bildunterschrift steht vor dem Intro, und erst das Intro erklärt „Vereinte Nationen, kurz UNO“. „Das Haus der UNO“ klingt dann nach der Spielefirma.
  - Vorschlag: Die Bildunterschrift sagt „Vereinte Nationen“ wie der Titel, und „UNO“ kommt zuerst im Intro mit Erklärung.
- **„Haus“:** Das passt. Kinder verstehen es als Gebäude, ein Fachwort ist nicht nötig.
- **193:** Die Zahl allein ist für Kinder abstrakt. Ein Vergleich hilft (Prüfliste 9).
  - ⚠ „fast alle Länder der Welt“ muss der `fakten-pruefer` bestätigen.
- **Offen 2, New York neben San Francisco:** New York soll bleiben.
  - Ohne Stadt ist San Francisco der einzige Ort, der auf der Karte genannt wird. Das Kind hält das Foto dann still für San Francisco, und das wäre eine falsche Vorstellung.
  - Bei Tell Asmar wetteiferten zwei Orte um dieselbe Aussage („woher kommt die Tafel“). Hier meinen die zwei Orte Verschiedenes: Gründung 1945 und das Haus heute.
  - Das Wort „heute“ trennt die beiden. Es muss deshalb in der Bildunterschrift stehen, und das tut es.
  - Was wirklich stört, ist die Zeile „Wo?“: „Gründungskonferenz in San Francisco, USA; internationale Organisation“ ist schwer und erklärt New York nicht. Siehe Ideen 2.
- **Köder:** keiner.
- **Vorschlag caption:** „Diese Flaggen wehen in New York vor dem Haus der Vereinten Nationen. Heute gehören 193 Länder dazu, fast alle der Welt.“
  - Die Sätze haben 12 und 9 Wörter.
  - Mit dem Intro gibt es nur die gemeinsame Folge „Vereinten Nationen“, das sind 2 Wörter.
- **alt_de:** passt.

#### 3. history-berlin_wall_fall (Brandenburger Tor, Dezember)
- **„drei Wochen nach der Öffnung“ und dann „erst kurz vor Weihnachten einen Durchgang“:** Für ein Kind widerspricht sich das: War es nun offen oder nicht? Es fehlt, *was* sich geöffnet hatte.
- **Zeitformen:** Satz 1 steht in der Gegenwart (Foto vom 1. Dezember), Satz 2 im Rückblick („gab es erst“). Beim Vorlesen holpert das.
- **„Durchgang“:** Das Wort ist gut, `learning.starter` nutzt es auch („Durchgänge in der Berliner Mauer“).
- **Köder:** keiner. Es steht keine Jahreszahl da, und „Weihnachten“ und „Dezember“ zeigen auf keine Falle.
- **Vorschlag caption:** „Das Brandenburger Tor im Dezember. Andere Durchgänge in der Mauer sind schon drei Wochen offen. Hier geht erst kurz vor Weihnachten einer auf.“
  - Die Sätze haben 5, 9 und 8 Wörter.
  - Mit `learning.starter` gibt es höchstens 3 gemeinsame Wörter („Durchgänge in der“).
  - ⚠ Der `fakten-pruefer` muss „andere Durchgänge … schon drei Wochen offen“ prüfen (Übergänge seit der Nacht zum 10. November).
- **alt_de:** passt.

#### 4. history-iss (Orangen)
- **„Bewohner der ISS“:** Das Kind liest die Bildunterschrift vor dem Intro, „ISS“ ist dort noch nicht erklärt. „Bewohner“ und „Einzug“ ohne „Raumstation“ klingen nach einem Ort, an dem Leute wohnen. Das zieht leicht zur Falle „Ein Land auf der Erde“, die gleiche Bedeutung, nicht der gleiche Wortstamm (Regel aus Z1).
  - „Raumstation“ nimmt diesen Zug weg und verrät nichts Neues: Titel und Intro sagen „Labor im Weltraum“ und „Raumstation“ ohnehin.
- **„Bewohner“** selbst passt, Kinder kennen „Einwohner“ und „Hausbewohner“.
- **Namen:** Keine Namen in der Bildunterschrift, das passt (Lehre Z1).
- **Vorschlag caption:** „Die ersten Bewohner der Raumstation ISS, etwa einen Monat nach ihrem Einzug. Vor ihnen schweben drei Orangen.“ (12 und 5 Wörter)
- **alt_de, freiwillig:**
  - „Overalls“ ist ein englisches Wort. „Zwei tragen blaue Anzüge, einer ein dunkles T-Shirt.“ ist leichter.
  - Satz 3 sagt „Vor ihren Händen“, im Bild hängen die Orangen aber eher über den Händen: „Über ihren Händen hängen Orangen frei in der Luft.“

#### 5. history-webb (Südlicher Ringnebel, Label „Teleskopbild“)
- **„Nebel“ und „Südlicher“, Wörter, die Kinder anders kennen:**
  - „Nebel“ ist für Kinder Wetter. Der Satz erklärt es selbst, das passt.
  - „Südlicher“ bleibt unerklärt (südlich wovon?). Der Name ist für Große zum Nachschlagen wertvoll, darum lasse ich ihn stehen.
- **„Gas und Staub“:** passt, Kinder kennen beides aus dem Alltag.
- **„über Tausende Jahre“:** Das kann man zweifach lesen: „mehr als Tausende Jahre“ oder „während“. Kinder stolpern hier.
- **Gegenwart wäre richtiger und leichter:** NASA schreibt „has been sending out rings … for thousands of years“.
- **Vorschlag caption:** „Diese riesige Wolke aus Gas und Staub heißt Südlicher Ringnebel. Ein alter Stern bläst sie seit Tausenden von Jahren ins All.“ (10 und 11 Wörter)
- **Label „Teleskopbild“:** passt.
  - Es ist ehrlich und kurz. Auf der Karte heißt die Nachweiszeile „Teleskopbild: NASA, ESA, CSA, STScI …“, das liest sich als Urheber und nicht als „Unbekannt“ (Lehre Z1).
  - „Teleskop“ erklärt die Karte im `learning.starter` („großes Fernrohr“).
- **Köder:** keiner. „Stern“ macht die richtige Antwort etwas leichter, das ist Sache des `stufen-pruefer`.
- **alt_de:** passt.

#### 6. history-web (NeXT-Rechner)
- **„Der Zettel sagt …“:** Der bestimmte Artikel setzt einen Zettel voraus, den die Bildunterschrift nicht eingeführt hat; der Alt-Text ist auf der Karte unsichtbar.
  - Im Bild steht groß „PROPRIETE CERN“, und Kinder halten das leicht für den englischen Text.
  - „weiße“ zeigt auf den richtigen Fleck, „warnt“ sagt, wozu der Zettel da ist.
- **„gespeichert“:** passt, Kinder kennen „Spielstand speichern“.
- **„Webseite“:** passt besser als „Website“.
- **Köder:** keiner.
- **Vorschlag caption:** „Auf diesem Computer war die erste Webseite der Welt gespeichert. Der weiße Zettel warnt auf Englisch: Nicht ausschalten!“
  - Den Grund für die Warnung („sonst hätte niemand die Seite öffnen können“) bewusst *nicht* dazuschreiben. Sonst verrät die Bildunterschrift die Profi-Frage aus Idee 2 des Entwurfs.
- **alt_de:** passt.

#### 7. history-zero (Bakhshali-Zahlzeichen, Label „Historischer Druck“)
- **„Rechenbuch“, als Wort, das Kinder anders kennen:** Kinder denken an ihr Mathebuch mit Seiten. „auf Birkenrinde“ korrigiert das gleich und macht neugierig. Das passt.
- **Zwei Lesarten, freiwillig zu glätten:** Die Nachweiszeile lautet „Historischer Druck: Augustus Hoernle (1841-1918)“. Mit „So schrieb man …“ davor kann ein Kind Hoernle für den Schreiber des uralten Buchs halten. Außerdem zeigt der Druck auch unsere heutigen Ziffern, und „So schrieb man Zahlen“ deckt die mit ab.
  - Hält der `design-pruefer` den Punkt (etwa 4 px) für zu klein, löst der Ersatzsatz des Entwurfs („Ein Forscher hat die Zeichen vor langer Zeit abgedruckt.“) beides auf einmal. Dann ist er die bessere Wahl.
  - Sonst passt die Fassung.
- **Köder:** keiner. Kein „8“ und kein „0“ als Wort, „Null“ steht ohnehin im Titel.

#### 8. history-compass (chinesischer Kompass)
- **„steht für Süden“:** „steht für“ ist abstrakt, „bedeutet“ ist leichter.
- **„Kasten“ im Alt-Text:** Bei einer runden Holzschachtel stimmt „Dose“ eher mit dem Bild überein.
- **„Schiffskompass“:** passt, das Wort ist zusammengesetzt aus Bekanntem und greift den Titel „hilft auf See“ auf.
- **Köder:** keiner. „Süden“ ist eine Richtung und macht die richtige Antwort etwas leichter (Sache des `stufen-pruefer`).
- **Vorschlag caption:** „Ein Schiffskompass aus China, über 250 Jahre alt. Das rote Zeichen am Rand bedeutet Süden.“
- **Vorschlag alt_de, Satz 1:** „Eine runde Dose aus Holz hat einen dunklen Ring mit hellen Schriftzeichen.“

#### „Was ist neu?“ und Offen 5 (ein gemeinsamer Eintrag oder zwei)
- **Zählung:** Mit einem zweiten Eintrag stehen oben drei Bild-Einträge untereinander: der neue, `zeitreise-bilder` und `vier-neue-fotos`. Die Titel „Mehr Bilder für die Zeitreise“ und „Bilder für die Zeitreise“ stehen direkt übereinander, das ist Doppeltes. Außerdem rutscht `nichts-springt` nach „Früher“ (nachgezählt: neu plus `zeitreise-bilder`, `vier-neue-fotos`, `leiste-frei`, `memory-namen`, `kompass-marke`).
- **Empfehlung: ein gemeinsamer Eintrag.** `zeitreise-bilder` bleibt mit Titel „Bilder für die Zeitreise“ und Datum 2026-12-14 und bekommt einen neuen Text. So rutscht nichts nach „Früher“, und kein Titel steht doppelt da.
- **„bis zur ISS“ im Vorschlag des Entwurfs:** Das ist als Zeitspanne falsch. Die Webb-Karte (2022) ist jünger als die ISS-Karte (2000), und Kinder lesen „vom … bis …“ als Zeitleiste.
- **Vorschlag Text:** „Schon 16 Karten der Zeitreise haben Bilder, vom Steinwerkzeug bis zum Weltraumteleskop. Auf der Raumstation ISS schweben sogar Orangen in der Luft.“
  - Von Hand gezählt: 148 Zeichen und 2 Sätze mit 12 und 10 Wörtern; nachzählen mit dem Skript.
  - Die Orangen sind laut Entwurf am Handy gut zu sehen.
  - Der Satz verrät keine Antwort. Die ISS-Frage ist durch den Titel „Labor im Weltraum“ ohnehin leicht.
- **Falls doch zwei Einträge:** Der neue Titel sollte sich klar abheben, zum Beispiel „Zeitreise bis ins Weltall“ (25 Zeichen). Im Text dann „in der Luft“ statt „durch die Luft“, denn die Orangen schweben auf der Stelle.

#### Nebenbefunde aus der Nähe (Kein Bestandsschutz)
- **`history-berlin_wall_fall:mini`:** Der Hinweis ist veraltet. Er warnt vor der Wiedervereinigung, aber 1990 steht gar nicht unter den Antworten (1989, 1961, 1903). Außerdem ist er sprachlich für Erwachsene geschrieben („staatlichen Wiedervereinigung“, „Welches Ereignis wird in der Frage gesucht?“).
  - Vorschlag: „Lies „Kurz erklärt“ noch einmal. Dort steht der Tag, an dem die Durchgänge aufgingen.“
  - Er hat 83 Zeichen, nennt keine Antwort und teilt keinen Wortstamm mit 1961 oder 1903.
- **`history-webb:mini`:** Den Vorschlag des Entwurfs („Ein Teleskop ist ein sehr großes Fernrohr. Was kann man mit einem Fernrohr am Himmel anschauen?“) halte ich für kindgerecht. Er lockt zu keiner Falle.
- **Gleiches Muster bei weiteren `:mini`-Hinweisen dieser Karten:** Auch sie sind abstrakt geschrieben:
  - Web: „Vergleiche ein Verkehrsnetz mit einem Dienst …“
  - Kompass: „Welche Art von Orientierung könnte ein Kompass liefern?“
  - UNO: „Welchen Zweck hätte ein Ort …“

  Siehe Ideen 1.

### 3. Vorschlag für `more` („Mehr erfahren“)

Nichts muss nach unten wandern. Die Bildtexte sind kurz. Den Grund für den „Nicht ausschalten“-Zettel (Web) und dass chinesische Kompasse nach Süden gelesen wurden (Kompass), sollte man eher in eine künftige Profi-Frage oder in `more` legen, nicht in die Bildunterschrift.

### 4. Unsicher

- **Webb:** Kinder halten den hellen Stern in der Mitte für den „alten Stern“, der die Wolke bläst. Laut Entwurf ist das der Begleitstern. In der Bildunterschrift halte ich das für hinnehmbar, der `fakten-pruefer` soll entscheiden.
- **Kompass:** Kinder kennen vom Wanderkompass „rot zeigt nach Norden“. „Das rote Zeichen bedeutet Süden“ kann kurz irritieren. Ich finde das eher anregend als verwirrend, kann es aber nicht messen. Rechts unten im Foto steht außerdem ein Museumsschild „4“, das Kinder für einen Teil des Kompasses halten könnten.
- **Größen:** Ob der Punkt bei der Null (etwa 4 px), das rote Zeichen (etwa 6 px) und das Westerplatte-Denkmal im Ausschnitt am Handy wirklich zu finden sind, entscheidet der `design-pruefer`. Ich habe nur die Vorschauen gesehen, nicht den Kartenkopf.
- **Fakten:** „fast alle der Welt“ (UNO) und „andere Durchgänge … schon drei Wochen offen“ (Mauer) muss der `fakten-pruefer` bestätigen.

### Ideen

1. **Die `:mini`-Hinweise der Geschichtskarten gegen die heutigen Antworten und in Kindersprache prüfen.**
   - **Anlass:** Zwei von acht Karten dieser Runde haben einen Hinweis zu Antworten, die es nicht mehr gibt. Webb nennt „Fahrzeug oder Telefonanlage“, die Mauer nennt die Wiedervereinigung. Drei weitere (Web, Kompass, UNO) sind abstrakt geschrieben.
   - **Nutzen:** Ein Kind, das um Hilfe tippt, bekommt heute bei diesen Karten einen Hinweis, der nicht zur Frage passt oder den es nicht versteht.
   - **Vorschlag:** Ein Paket in der `/textrunde`, nur Geschichtskarten mit genau einer Frage. Dazu als Test die Probe „Hinweis nennt kein Wort, das in keiner Antwort, keinem Absatz und keinem Fakt der Karte vorkommt und länger als 8 Buchstaben ist“. Diese Probe ist ungeprüft; vor dem Bau sollte sie an den alten Fällen rot belegt werden.
2. **Zeile „Wo?“ der UNO-Karte vereinfachen und New York erklären:** „Gegründet in San Francisco, USA. Ihr Haus steht heute in New York.“
   - **Nutzen:** Kurzfassung vorlesen liest „Gründungskonferenz … internationale Organisation“ heute als Fachsprache vor. Mit dem neuen Foto passen dann Bildtext und „Wo?“ zusammen, statt sich scheinbar zu widersprechen.
   - **Beleg:** Die Karte nennt schon die Quelle `un.org/en/visit/about-us`; ob sie den Sitz in New York trägt, prüft der `fakten-pruefer`.

### Für meine Anleitung

1. **Abkürzungen und Namen, die Kinder als Spiel oder Marke kennen** („UNO“ ist ein Kartenspiel), gegen die Lesereihenfolge prüfen: Die Bildunterschrift steht vor dem Intro. Ein Wort, das erst das Intro erklärt, ist in der Bildunterschrift noch unerklärt.
2. **Zeitspannen „vom … bis …“ in „Was ist neu?“** gegen die Jahre *aller* gemeinten Karten lesen, nicht nur gegen das Beispiel. Sonst endet die Spanne vor der jüngsten Karte (ISS 2000 gegen Webb 2022, Z2).

**Dateien:** Entwurf `/home/user/wunderkompass/docs/entwurf/2026-12-14-bildtexte-zeitreise-z2-entwurf.md`, Bildvorschauen in `/tmp/claude-0/s/245646116875/scratchpad/z2text/img/`.

## Was daraus wurde (Claude, 14.12.2026)

Gezählt über die ganze Datei: Stufen hat Ideen 1 und 2 und „Für meine Anleitung“ 1 und 2, Kinder hat Ideen 3 und 4 und „Für meine Anleitung“ 3 und 4. Die Befunde zu den Bildtexten entscheidet der Abschnitt „Entscheidung“ (folgt, wenn alle Berichte da sind).

| Vorschlag | Entscheidung |
|---|---|
| Ideen 1 und 3 (Hinweise, die vor alten Fallen warnen oder zu abstrakt sind; Test dafür) | übernommen in `BACKLOG.md` beim Sichten der Hinweis-Köder: „vor Fallen warnen, die es nicht mehr gibt“. Webb und Mauer behebt Z2 selbst |
| Idee 2 (Experte zuerst bei ISS und Flug) | übernommen in `BACKLOG.md`, Paket „Experte ehrlich machen“: „deren Antwort im Titel steht“ |
| Idee 4 (Zeile „Wo?“ der UNO-Karte) | offen: kommt in die Entscheidung Z2, vorher bestätigt der `fakten-pruefer` den Sitz in New York |
| Für meine Anleitung 1 (Hinweise gegen heutige Antworten) | übernommen in `.claude/agents/stufen-pruefer.md`: „gegen die heutigen Antworten der Karte lesen“ |
| Für meine Anleitung 2 (Einleitung über „Rate mal!“) | übernommen in `.claude/agents/stufen-pruefer.md`: „Kartentitel und auch die Einleitung“ |
| Für meine Anleitung 3 (Abkürzungen gegen die Lesereihenfolge) | übernommen in `.claude/agents/kinder-redaktion.md`: „als Spiel oder Marke kennen“ |
| Für meine Anleitung 4 (Zeitspannen in „Was ist neu?“) | übernommen in `.claude/agents/kinder-redaktion.md`: „gegen die Jahre aller gemeinten Karten lesen“ |
