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

## Fakten

Helfer: `fakten-pruefer`, 14.12.2026. Überschriften eine Ebene tiefer gesetzt, „Sources:“ als Überschrift, sonst wörtlich.

**Gelesen habe ich:**
- `docs/fehler-nicht-wiederholen.md` ganz, Zeilen 1 bis 127
- meine Anleitung
- den Entwurf `docs/entwurf/2026-12-14-bildtexte-zeitreise-z2-entwurf.md`
- den Bildbericht `docs/entwurf/2026-12-14-zeitreise-z2-bilder.md`
- aus `…-z1-pruefung.md` die Entscheidungen der Runden 1 bis 3
- alle acht Karten in `app/world-catalog.json`, mit `kartenFragen` ausgegeben (Antworten und Hinweise)

Die acht Vorschaubilder habe ich selbst angesehen, den Kompassring vergrößert. Die Prüfungsdatei der anderen Prüfer habe ich nicht gelesen. Im Repository habe ich nichts geändert. Meine Arbeitsdateien liegen in `/tmp/claude-0/s/245646116875/scratchpad/z2pruef-fakten/`.

**Kurz:**
- **Ein echter Fund: das Mauer-Foto.** Es stammt nach dem Original-Bildtext des US-Verteidigungsministeriums (DoD) wohl aus der Zeit *nach* dem 22.12.1989. „Drei Wochen nach der Öffnung“ ist damit nicht belegt.
- **Webb:** „ein alter Stern“ geht. Neben dem hellen Stern im Bild lädt der Satz aber zu einer Fehlvorstellung ein.
- **Alles andere stimmt,** zum Teil mit kleinen Einschränkungen.

---

### 1. history-ww2 (westerplatte-denkmal)

**alt_de:** „Vorne stehen viele dunkle Säulen … Links oben ragt ein graues Steindenkmal …“
- **Urteil:** stimmt (mit dem Bild verglichen).
- **Beleg:** Commons „View across pillars towards Westerplatte monument from lower level“ (https://commons.wikimedia.org/wiki/File:06561_Westerplatte_pillars_monument.jpg).

**caption, Satz 1 und 2:** „Hinten auf dem Hügel siehst du ein hohes Denkmal. Es steht auf der Westerplatte an der Küste Polens.“
- **Urteil:** stimmt.
- **Größe:** Im Kopf ist das Denkmal etwa 25 × 60 px groß (Vorschau 80 × 190 von 960 px, Kopf etwa 300 px breit). „Siehst du“ ist also eingelöst.
- Die Westerplatte gehörte 1939 zur Freien Stadt Danzig, heute zu Polen. Der Satz sagt richtig „steht“, also heute.

**caption, Satz 3:** „Dort erinnern Menschen jedes Jahr am 1. September an den Kriegsbeginn.“
- **Urteil:** stimmt.
- **Beleg:**
  - IPN 2024: „The official commemorations marking the 85th anniversary of the outbreak of World War II began at 4.45 am at Westerplatte“ (https://eng.ipn.gov.pl/en/news/11454,…). Dazu IPN /news/11994 und /news/8753 aus anderen Jahren.
  - Polskie Radio 2026, 87. Jahrestag: „In Gdańsk, the commemoration traditionally began at 4:45 a.m., when the German battleship Schleswig-Holstein opened fire … at Westerplatte“ (https://polskieradio.pl/395/7784/Artykul/3726093,poland-marks-87th-anniversary-of-start-of-world-war-ii).
  - „Traditionally“ und die Meldungen mehrerer Jahrgänge (2019, 2024, 2025, 2026) tragen „jedes Jahr“.

**Wortanklang:** keiner zu den Antworten. „Menschen“ steckt nur in der richtigen Antwort „…Menschenrechte“, nicht in einer Falle.

### 2. history-un (un-flaggen-new-york)

**alt_de:**
- **Urteil:** stimmt. Auf den Masten sitzen goldene Kugeln, rechts ist ein heller Gebäuderand zu sehen.

**caption:** „Diese Flaggen wehen vor dem Haus der UNO in New York. Heute gehören 193 Länder zur UNO.“
- **Urteil:** stimmt.
- **Zugang:** un.org ging mit curl und allgemeiner Browser-Kennung (HTTP 200).
- **Beleg 193:** UN, „About Us“ (https://www.un.org/en/about-us): „Currently made up of 193 Member States“. Ebenso dort: „grown from the original 51 Member States in 1945 to the current 193 Member States“.
- **Beleg für den Ort:** UN at a glance (https://www.un.org/en/node/44724): „The 195 flags that fly outside the UN Headquarters in New York … represent the 193 Member States as well as two Observer States“.
- Die Commons-Kategorien nennen für das Foto nur Mitgliedstaaten (Indien bis Jamaika).

**Offen 2 (New York gegen San Francisco):**
- Fachlich ist beides richtig: In San Francisco war die Gründungskonferenz, in New York ist der Sitz.
- Ohne „New York“ läge der Fehlschluss „Foto aus San Francisco“ nahe.
- **Empfehlung:** New York lassen.

### 3. history-berlin_wall_fall (berlin-mauer-brandenburger-tor-1989): Befund

**caption:** „Das Brandenburger Tor im Dezember, drei Wochen nach der Öffnung. Genau hier gab es erst kurz vor Weihnachten einen Durchgang.“

**„Dezember“**
- **Urteil:** stimmt.

**„drei Wochen nach der Öffnung“ (also Aufnahme am 1.12.)**
- **Urteil:** nicht belegt, wahrscheinlich falsch.
- **Beleg 1, Upload-Kommentar:** Im Rohtext der eigenen Commons-Datei steht der englische Original-Bildtext des DoD (erster Upload 2006 von Wikifreund, wiederholt im Upload-Log von `BrandenburgerTorDezember1989-sw.jpg`): „Das Brandenburger Tor am 1. Dezember 1989. **Crowds throng around the Brandenburg Gate following the structure's official opening on December 22nd** * Quelle: DoD photo, USA“. Der Original-Bildtext legt das Foto also *nach* den 22. Dezember.
- **Beleg 2, Online-Katalog:** DPLA führt das Objekt unter genau diesem Titel (https://dp.la/item/675b03133f21a83ac143a3f2747c8c90). Ein Spiegel des Bestands im US-Nationalarchiv (getarchive) hat einen ähnlichen Titel: „A crowd gathers at the Berlin Wall near the Brandenburg Gate following the structure's official opening on December 22nd“, Fotograf Corkran. Beide Seiten sind per curl und WebFetch gesperrt (DPLA 202 ohne Inhalt, getarchive 403). Ich kenne die Titel nur aus der Websuche.
- **Beleg 3, Schwesterbilder:** Corkrans übrige Bilder dieser Serie stammen vom 21. und 22.12.1989. Etwa „East German guards wait for the official opening of the Brandenburg Gate“, DF-ST-91-03528 vom 22.12.1989 (https://commons.wikimedia.org/wiki/File:Volkspolizei_at_the_official_opening_of_the_Brandenburg_Gate.jpg), und der Kran vom 21.12.
- **Schluss:** „1989-12-01“ ist sehr wahrscheinlich nur ein Platzhalter für „Dezember 1989“; DoD-Datensätze setzen oft den Ersten des Monats.
- **Die Commons-Beschreibung widerspricht dem Original:** „Das Tor ist von der Ostberliner Seite bereits frei zugänglich, die offizielle Öffnung … steht noch bevor“. Das ist eine Deutung des Hochladers, nicht der Text des DoD.

**„Genau hier gab es erst kurz vor Weihnachten einen Durchgang.“**
- **Urteil:** stimmt als Tatsache.
- **Beleg:** Bundesregierung, „Brandenburger Tor endlich wieder offen“ (https://www.bundesregierung.de/breg-de/themen/deutsche-einheit/brandenburger-tor-endlich-wieder-offen-403832): „Schon am Abend des Mauerfalls, am 9. November 1989, hatten hier tausende Menschen getanzt, die Mauer jedoch steht an dieser Stelle unbeschadet weiter. Am 22. Dezember 1989 … öffnet Kohl gemeinsam mit Modrow den neuen Grenzübergang Brandenburger Tor.“
- Als Satz ist er richtig, egal wann genau das Foto entstand.

**Vorschlag caption** (kein Tag, keine Wochenzahl, keine Ziffer, keine Antwort):
„Das Brandenburger Tor im Dezember. Genau hier gab es erst kurz vor Weihnachten einen Durchgang durch die Mauer.“

**Folgen:**
- Der Bildbericht nennt „Foto vom 01.12.1989“. Das Datum darf weder in den Nachweis noch in `transformations_de`.
- Der Ersatzsatz aus dem Entwurf („gut drei Wochen“) ist damit ebenfalls hinfällig.

**alt_de:**
- **Urteil:** stimmt (mit dem Bild verglichen).
- „Auch dort warten viele Menschen“ ist eine Deutung. Neutraler und sicher wäre „Auch dort stehen viele Menschen.“

### 4. history-iss (iss-expedition-1-orangen)

**Namen und Reihenfolge von links: Gidsenko, Shepherd, Krikaljow; Orangen; Zvezda**
- **Urteil:** stimmt.
- **Beleg, direkt in der Kartenquelle:** NASA, „Expedition 1 Kicks Off Science Aboard International Space Station“ (https://www.nasa.gov/missions/station/iss-research/expedition-1-kicks-off-science-aboard-international-space-station/), Bildtext: „Expedition 1 crew members eat fresh oranges in the Zvezda Service module. Pictured, from the left, are Russian cosmonaut Yuri Gidzenko, NASA astronaut William Shepherd, and Russian cosmonaut Sergei Krikalev.“
- Damit gibt es einen Beleg bei der NASA selbst, nicht nur den Text auf Commons.
- Am Bild selbst: Links trägt einer ein Namensschild mit kyrillischer Schrift, in der Mitte ist ein Mann im dunklen T-Shirt.
- **Deutsche Schreibweise:** de.wikipedia-Infoboxen „Juri Gidsenko“, „Sergei Krikaljow“ (`action=raw`).

**„Die ersten Bewohner der ISS“**
- **Urteil:** stimmt.
- **Beleg:** dieselbe NASA-Seite: „On November 2, 2000, … Gidzenko and … Krikalev and NASA astronaut Bill Shepherd commenced continuous operation“, „4-month mission“.

**„etwa einen Monat nach ihrem Einzug“ (4.12.2000)**
- **Urteil:** stimmt mit Einschränkung.
- Das Datum steht nur im NASA-Text auf Commons („ISS01-328-015 (4 December 2000)“).
- Die NASA-Seite oben zeigt das Bild ohne Datum. Die Bildsuche der NASA kennt die Nummer nicht. Der Gateway-Eintrag „ISS001-328-15“ (eol.jsc.nasa.gov) existiert, hat aber ein leeres Datumsfeld. Die Archivfassung der alten NASA-Seite war gesperrt (curl 403, WebFetch geht nicht für archive.org).
- 32 Tage sind „etwa ein Monat“.
- Wer ganz sicher gehen will, schreibt: „Die ersten Bewohner der ISS, einige Wochen nach ihrem Einzug.“

**„Vor ihnen schweben drei Orangen.“**
- **Urteil:** stimmt. Es sind genau drei zu sehen; die rechte ist halb geschält.

### 5. history-webb (webb-suedlicher-ringnebel)

**„Diese riesige Wolke aus Gas und Staub heißt Südlicher Ringnebel.“**
- **Urteil:** stimmt.
- **Beleg:** NASA (https://science.nasa.gov/universe/nebulae/nasas-webb-captures-dying-stars-final-performance-in-fine-detail): „planetary nebulae like this one – clouds of gas and dust expelled by dying stars“.
- Nebenbei: Die Seite nennt jetzt ebenfalls 2500 Lichtjahre. Der Entwurf nennt keine Entfernung, das ist richtig so.

**„über Tausende Jahre“**
- **Urteil:** stimmt.
- **Beleg:** NASA ebenda: „has been sending out rings of gas and dust for thousands of years in all directions“.

**„Ein alter Stern hat sie … ins All geblasen.“**
- **Urteil:** stimmt mit Einschränkung.
- Die Quellen sagen „dying star“ und „late stages of a star's life“ (ESA weic2207, https://esawebb.org/news/weic2207/).
- „Alt“ ist nicht falsch, aber unscharf: Den Begleitstern beschreibt NASA als „in an earlier stage of its stellar evolution“, obwohl er wohl ähnlich alt ist.

**Welcher Stern hell ist (wichtiger als das Wort):**
- ESA, Bildseite https://esawebb.org/images/weic2207b/: „The bright star at the centre of NGC 3132 … plays a supporting role … A second star, barely visible at lower left along one of the bright star's diffraction spikes, is the nebula's source.“
- Das Kind sieht in der Mitte nur den hellen Stern und liest darunter „Ein alter Stern hat sie … geblasen“. Daraus wird leicht der falsche Schluss „der helle Stern war es“.
- Der Alt-Text „Ganz innen strahlt ein heller Stern“ stimmt.
- **Vorschlag caption Satz 2:** „Ein Stern am Ende seines Lebens hat sie über Tausende Jahre ins All geblasen. Es war nicht der helle Stern in der Mitte, sondern sein schwacher Nachbar.“
- Wenn das zu lang ist, reicht Satz 1 allein. „Am Ende seines Lebens“ trägt die Quelle wörtlicher als „alt“.
- Der Nachbar ist im Kopf nicht zu sehen. Darum kein „siehst du“.

**alt_de „Ringsum funkeln viele kleine Lichtpunkte“**
- **Urteil:** stimmt, und zwar gut gewählt.
- NASA: „Most of the multi-colored points of light seen here are galaxies – not stars.“ Der Entwurf des Bildberichts („funkeln viele Sterne“) wäre falsch gewesen.

**Label „Teleskopbild“**
- **Urteil:** fachlich richtig.
- Es passt zum `surprise` der Karte und zu NASAs „Two cameras aboard Webb captured …“ (Infrarot, NIRCam).

**Offen 4, alter Hinweis `history-webb:mini`** („… Vergleiche seine Aufgabe mit der eines Fahrzeugs oder einer Telefonanlage.“, `app/challenge-hints.json`, Zeile 200)
- **Urteil:** unpassend, aber nicht „veraltet“.
- Laut `git log -S` hießen die Fallen seit der Entstehung (Commit 92b71781) immer „Eine Brücke bauen“ und „Alle Tiergeräusche hören“. Der Hinweis passte also nie zur Frage. Ersetzen ist richtig.

**Neuer Hinweis** „Ein Teleskop ist ein sehr großes Fernrohr. Was kann man mit einem Fernrohr am Himmel anschauen?“
- **Urteil:** stimmt mit Einschränkung.
- „Teleskop = Fernrohr“ ist richtig. „Sehr groß“ gilt aber nicht für jedes Teleskop; es gibt kleine Fernrohre für Kinder.
- **Vorschlag:** „Das Webb-Teleskop ist ein riesiges Fernrohr. Was kann man mit einem Fernrohr am Himmel anschauen?“
- Selbst nachgesehen:
  - Die richtige Antwort steht nicht wörtlich darin.
  - Es ist kein Stamm aus „Brücke“, „bauen“, „Tiergeräusche“ oder „hören“ darin.
  - Die Länge liegt zwischen 20 und 350 Zeichen.
- Mit „riesiges“ statt „großes“ wiederholt der Satz nur drei Wörter aus `learning.starter` („ein großes Fernrohr im Weltall“).
- `koederFunde` habe ich nicht laufen lassen (siehe „Nicht geprüft“).

### 6. history-web (nextcube-erster-webserver)

**„Auf diesem Computer war die erste Webseite der Welt gespeichert.“**
- **Urteil:** stimmt.
- **Beleg 1:** CERN, Kartenquelle (https://home.cern/science/computing/the-birth-of-the-web/short-history-web/): „info.cern.ch was the address of the world's first website and Web server, running on a NeXT computer at CERN“.
- **Beleg 2:** CERN-Bildarchiv CERN-CO-0108006-1 (https://cds.cern.ch/images/CERN-CO-0108006-1): „The first web server: this NeXT machine was used by Tim Berners-Lee in 1990 to develop and run the first WWW server“.
- **Dass es dieser Rechner ist,** tragen drei Dinge:
  - der Zettel auf dem Foto, gleicher Wortlaut wie bei CERN
  - das Museumsschild, zitiert auf Commons: „using this Next computer as the first Web server“
  - die Commons-Beschreibung

**„Der Zettel sagt auf Englisch: Nicht ausschalten!“ und alt_de „weißer Zettel mit roter Schrift“**
- **Urteil:** stimmt.
- **Beleg:** CERN ebenda: „the computer had a hand-written label in red ink: ‚This machine is a server. DO NOT POWER IT DOWN!!‘“.
- „Nicht ausschalten!“ ist eine treue Kurzfassung.
- **Größe:** Der Zettel ist im Kopf (contain) etwa 32 × 20 px groß, als Fleck gut zu sehen.

**Kleiner Wortanklang:** „Webseite“ in der caption und „Papierseiten“ in einer Falle teilen den Stamm „Seite“. Er stützt die Falle aber nicht. Nur zur Kenntnis.

**transformations_de_zusatz:** „Aufgenommen 2005 im Museum Microcosm am CERN. Auf Commons von anderen Nutzern nachbearbeitet: Flecken und Blitzlicht-Spiegelung entfernt, Kontrast, Klarheit und Farbe verstärkt.“
- **Urteil:** Der Wortlaut stimmt, ein Beleg im Entwurf ist falsch zugeordnet.
- **Beleg:** Versionsgeschichte der Datei (per WebFetch gelesen, die API gab 429):

| Datum | Größe | Nutzer | Kommentar |
|---|---|---|---|
| 12.08.2006 | 1000 px | Wackymacs | Flecken, Blitzglanz |
| 22.09.2008 | 2048 px | Coolcaesar | Neu-Upload des **Originals** (Rohtext: „new upload … of the original JPEG file … in response to continued vandalism“) |
| 30.05.2010 | 2048 px | Aavindraa | „remove spottiness, remove large flash, improve contrast“ |
| 10.11.2022 | 2048 px | ein weiterer Nutzer | „Increased clarity by 15%, color by 15%“ |

- Die Bearbeitung von Wackymacs 2006 betraf die alte 1000-px-Fassung. Coolcaesars Neu-Upload von 2008 hat sie ersetzt; in der heutigen Datei steckt sie nicht.
- Der Satz bleibt richtig, denn 2010 und 2022 decken alle genannten Punkte. Als Beleg aber 2010 und 2022 nennen, nicht 2006.
- „Aufgenommen 2005 im Museum Microcosm“: Commons, Datum 2005-08-10, „displayed in 2005 at Microcosm“.

### 7. history-zero (bakhshali-zahlzeichen-hoernle)

**„Birkenrinde“**
- **Urteil:** stimmt.
- **Beleg:** Hoernle 1887, S. 7 (archive.org, Volltext `onbakshalimanusc00hoeruoft_djvu.txt`): „on leaves of birch-bark“. Bodleian (https://www.glam.ox.ac.uk/node/218481): „70 fragile leaves of birch bark“.

**„Rechenbuch“**
- **Urteil:** stimmt.
- **Beleg:** Hoernle: „The subject of the work, however, is arithmetic. It contains a great variety of problems relating to daily life.“ Das trägt „Rechenbuch“ besser als jede Umschreibung.

**„uralt“**
- **Urteil:** stimmt.
- Die Altersbestimmung ist umstritten. Bodleian nennt „3rd or 4th century“, weist aber selbst auf Teile aus „three different periods“ hin. Auch die jüngste Schätzung liegt über 1000 Jahre zurück. „Uralt“ ohne Zahl ist darum sicher.

**„Die Null war darin ein dicker Punkt.“**
- **Urteil:** stimmt.
- **Beleg:** Hoernle S. 7 und 8: „The dot is also used … as one of the ten fundamental figures … or the zero“ und „the dot therefore signified ‚naught‘, or stood in the place of the zero“. Bodleian: „The zero symbol that we use today evolved from a dot … seen throughout the Bakhshali manuscript“.
- Hoernle nennt auch eine zweite Bedeutung: Der Punkt stand ebenso für die gesuchte Zahl. Das weglassen ist eine zulässige Kürzung, sie erzeugt keine Fehlvorstellung.

**Druck von Hoernle 1887**
- **Urteil:** stimmt.
- **Beleg:** archive.org-Metadaten: „On the Bakshali manuscript“, 1887, Wien, A. Hölder. Im Volltext steht „The usual form, in which the numeral figures …“. Commons nennt dieselbe Seite.

**alt_de**
- **Urteil:** stimmt (mit dem Bild verglichen).
- Bei 1, 2 und 3 stehen zwei Formen mit „or“. Darunter stehen die Ziffern 1 bis 0, ganz rechts der Punkt.
- **Größe:** Der Punkt ist im Handy-Streifen etwa 4 px groß, wie im Entwurf. Die caption verspricht richtig kein Hinschauen.

### 8. history-compass (chinesischer-schiffskompass-1760)

**„Ein Schiffskompass aus China, über 250 Jahre alt.“**
- **Urteil:** stimmt.
- **Beleg:** RMG NAV0241 (https://www.rmg.co.uk/collections/objects/rmgc-object-42453): „Type: Mariner's compass“, „Date made: circa 1760“, „A Chinese compass“.
- Von 1760 bis 2026 sind es 266 Jahre. Das Polster genügt auch für „circa“.

**„Das rote Zeichen am Rand steht für Süden.“**
- **Urteil:** stimmt.
- **Beleg:** RMG ebenda: „The character indicating the direction ‚South‘ is red“. Dazu: „Beginning with the character in the South position … Wu“.
- Im Bild ist das rote Zeichen links 午 (Wu), genau das Südzeichen.
- RMG schreibt auch, die Nadel „points south“. Das passt zum Satz.

**alt_de „In der Mitte liegt eine kleine Nadel unter Glas“**
- **Urteil:** stimmt.
- RMG: „a bowl covered with glass containing a dry-pivot needle“ und „The north-south direction is indicated by a piece of metal over the glass“.
- Der lange dünne Strich quer über dem Glas ist dieses Metallstück. Die kleine dunkle Nadel darunter ist die Nadel. Der Alt-Text trifft das richtig.

**alt_de „dunklen Ring mit hellen Schriftzeichen“**
- **Urteil:** stimmt mit dem Foto überein, aber nicht mit dem Museumstext.
- Im vergrößerten Ausschnitt wirken die Zeichen golden auf dunklem Ring. RMG schreibt „all other characters are black“.
- Klären kann ich das nicht; vielleicht Blattgold oder Spiegelung, oder der Museumstext ist ungenau.
- **Vorschlag:** Den Streit umgehen mit „Ein runder Kasten aus Holz hat einen dunklen Ring mit Schriftzeichen.“ So steht nichts gegen die Quelle und nichts gegen das Bild.

**Größe:** Das rote Zeichen ist im Kopf (contain, etwa 224 px breit) etwa 5 bis 6 px groß. Ein roter Fleck bleibt erkennbar, ist aber knapp; das entscheidet der `design-pruefer`. Der Ersatzsatz „knapp 9 Zentimeter breit“ ist belegt: RMG „Overall: 56 mm x 89 mm“.

### „Was ist neu?“

**„Acht weitere Karten der Zeitreise zeigen jetzt Bilder. Auf der Raumstation ISS schweben sogar drei Orangen durch die Luft.“**
- **Urteil:** stimmt mit Einschränkung.
- Die Gegenwart „schweben“ klingt, als wäre es heute so; das Bild ist von 2000.
- **Vorschlag:** „Auf dem Bild von der Raumstation ISS schweben sogar drei Orangen.“
- Satz 1 stimmt nur, wenn wirklich alle acht eingebaut werden. Fallen UNO oder Null aus, die Zahl anpassen.

### Pflichtsätze, Wortanklänge

- **Antworten im Bildtext:** keine Antwort steht ganz in einer caption; selbst gelesen gegen `kartenFragen`, keine Ziffern bei Mauer und Null.
- **„Stimmt das?“:** Keine der acht Karten hat `claims`, also gibt es keinen Anklang.
- **Wortanklänge:** Einziger Stamm-Anklang ist „Webseite“ und „Papierseiten“ (siehe 6), harmlos.
- **Tierkarten:** keine, darum nichts zu `animal-inquiries.json`.
- **Fachwörter,** die Kinder anders kennen könnten (an die `kinder-redaktion`):
  - „Nebel“ (Webb): erklärt der Satz selbst.
  - „Durchgang“ (Mauer): neu im Vorschlag durch „durch die Mauer“ verankert.
  - „Rechenbuch“: Kinder kennen ein gedrucktes Schulbuch; das Label „Historischer Druck“ und „auf Birkenrinde“ fangen das ab.

### Quellenlage

- **Gut:** Für jede Aussage gibt es eine Fach- oder Behördenquelle: un.org, Bundesregierung, NASA (sogar die Kartenquelle der ISS zeigt das Foto), ESA/Webb, CERN samt Bildarchiv, Hoernle 1887 im Volltext, Bodleian, RMG, IPN und Polskie Radio.
- **Schwach:** das Datum des Mauer-Fotos. Die Commons-Beschreibung widerspricht dem Original-Bildtext. Das Datum des ISS-Fotos hängt allein am NASA-Text auf Commons.
- **Kartenquellen:** Die Quelle der UNO-Karte (un.org) trägt auch die neue Zahl. Die CERN-Kartenquelle trägt Bild und Zettel.

### Nicht geprüft

- **Original-Datensatz des Mauer-Fotos** beim US-Nationalarchiv und bei DPLA:
  - DPLA liefert per curl und WebFetch nur leere Seiten.
  - getarchive gibt auf beiden Wegen 403.
  - Den Weg über die Katalogschnittstelle des Nationalarchivs hat die Freigabe abgelehnt; ich habe ihn nicht umgangen.
  - Den DoD-Titel kenne ich aus dem Commons-Upload-Log und aus Suchtreffern, nicht aus dem Datensatz selbst. Ob unser Bild genau das DPLA-Objekt 675b0313… ist, ist darum nicht bestätigt.
- **ISS-Datum** an einer NASA-Seite: Die Archivfassung von spaceflight.nasa.gov war auf beiden Wegen gesperrt.
- **Farbe der Kompasszeichen am Original:** Die große Bildfassung gab 429. Ich habe nur die 960-px-Vorschau vergrößert.
- **`koederFunde` und `bildtext-hinweise`** für den neuen Webb-Hinweis und die Bildtexte: Die Bilder stehen noch nicht in `world-photos.json`. Ich habe nur von Hand gegen die Antworten gelesen.
- **Größen im Kartenkopf:** Ich habe sie nur aus den Vorschauen nachgerechnet, nicht am Gerät gemessen.

### Ideen

1. **„Stimmt das?“ zur Webb-Karte:** „Die meisten bunten Lichtpunkte auf diesem Bild sind Sterne.“ Das ist falsch; die Auflösung sagt, dass es Galaxien sind.
   - **Nutzen:** Kinder lernen, wie riesig der Blick ist. Das räumt die typische Gleichung „Lichtpunkt gleich Stern“ ab.
   - **Beleg:** NASA (Link oben): „Most of the multi-colored points of light seen here are galaxies – not stars.“
   - **Achtung:** „Galaxien“ steckt in der richtigen Antwort der Hauptfrage. Erst mit Profi- oder Experte-Fragen sinnvoll (Paket „Experte ehrlich machen“).
2. **Zahl zum Vergleichen auf der UNO-Karte:** „Vor dem Haus der UNO hängen 195 Flaggen: 193 Mitglieder und 2 Gäste.“ Das ginge als Profi-Frage oder als `more`-Satz.
   - **Nutzen:** Kinder können am Foto weiterdenken (warum mehr Flaggen als Mitglieder).
   - **Beleg:** UN at a glance (https://www.un.org/en/node/44724).

### Für meine Anleitung

1. **Fotos des US-Verteidigungsministeriums (DoD, „DF-ST-…“):** Ein Datum auf den Ersten des Monats ist oft nur ein Platzhalter für den Monat. Den englischen Original-Bildtext im Commons-Upload-Log („Original upload log“, erster Upload-Kommentar) lesen und gegen die Commons-Beschreibung halten; Schwesterbilder desselben Fotografen ansehen. DPLA und getarchive sperren curl und WebFetch. Anlass: Das Mauer-Foto, Z2, galt als „1. Dezember“, der DoD-Text sagt „following … December 22nd“.
2. **Versionsgeschichte auf Commons als Kette lesen:** Ein späterer Neu-Upload des Originals (etwa „new upload … of the original JPEG“) löscht frühere Retuschen. Nur die Bearbeitungen nach dem letzten Original-Upload gehören in `commons_bearbeitung`. Gibt die API 429, liefert WebFetch auf die Dateiseite die Tabelle „File history“. Anlass: First Web Server, Z2; die Bearbeitung von 2006 steckt nicht in der heutigen Datei.

### Sources

- [UN About Us](https://www.un.org/en/about-us)
- [UN at a glance](https://www.un.org/en/node/44724)
- [Bundesregierung: Brandenburger Tor endlich wieder offen](https://www.bundesregierung.de/breg-de/themen/deutsche-einheit/brandenburger-tor-endlich-wieder-offen-403832)
- [Commons: BrandenburgerTorDezember1989.jpg](https://commons.wikimedia.org/wiki/File:BrandenburgerTorDezember1989.jpg)
- [Commons: Volkspolizei at the official opening of the Brandenburg Gate](https://commons.wikimedia.org/wiki/File:Volkspolizei_at_the_official_opening_of_the_Brandenburg_Gate.jpg)
- [DPLA: Crowds throng around the Brandenburg Gate …](https://dp.la/item/675b03133f21a83ac143a3f2747c8c90)
- [getarchive: A crowd gathers at the Berlin Wall …](https://nara.getarchive.net/media/a-crowd-gathers-at-the-berlin-wall-near-the-brandenburg-gate-following-the-0db4b8)
- [NASA: Expedition 1 Kicks Off Science](https://www.nasa.gov/missions/station/iss-research/expedition-1-kicks-off-science-aboard-international-space-station/)
- [NASA: Webb Captures Dying Star's Final Performance](https://science.nasa.gov/universe/nebulae/nasas-webb-captures-dying-stars-final-performance-in-fine-detail)
- [ESA/Webb weic2207b](https://esawebb.org/images/weic2207b/)
- [ESA/Webb weic2207](https://esawebb.org/news/weic2207/)
- [CERN: A short history of the Web](https://home.cern/science/computing/the-birth-of-the-web/short-history-web/)
- [CERN CDS: The first web server](https://cds.cern.ch/images/CERN-CO-0108006-1)
- [Commons: First Web Server.jpg](https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg)
- [Hoernle 1887, archive.org](https://archive.org/details/onbakshalimanusc00hoeruoft)
- [Bodleian/GLAM: Bakhshali manuscript](https://www.glam.ox.ac.uk/node/218481)
- [RMG NAV0241](https://www.rmg.co.uk/collections/objects/rmgc-object-42453)
- [IPN: Westerplatte 1 September 2024](https://eng.ipn.gov.pl/en/news/11454,Celebrations-at-the-Monument-to-the-Defenders-of-the-Coast-at-Westerplatte-1-Sep.html)
- [Polskie Radio: 87th anniversary](https://polskieradio.pl/395/7784/Artykul/3726093,poland-marks-87th-anniversary-of-start-of-world-war-ii)

## Design

Helfer: `design-pruefer` (opus / high), 14.12.2026, Teilprüfung ohne Browser auf dem Entwurf. Bericht wörtlich, Überschriften eine Ebene tiefer, nur die Liste der Arbeitsdateien unter „Dateien“ zusammengefasst.

**Das ist eine Teilprüfung ohne Browser.** Wie im Auftrag verlangt lief kein Browser. Ich habe die Kastengrößen aus dem CSS (`app/kern/karte/karte.css`, `app/globals.css`) und aus den Messungen der Z1-Prüfung nachgerechnet. Die Z1-Messdateien lagen noch unter `/tmp/claude-0/s/245646116875/scratchpad/design-z1/`.

Danach habe ich `object-fit` und `object-position` mit Pillow nachgestellt, aus den 960-px-Vorlagen in `/tmp/claude-0/s/245646116875/scratchpad/z2text/img/`. Alle Bögen und Lupen habe ich selbst angesehen. Die echte Prüfung mit Screenshots folgt nach dem Einbau.

Den Prüfbericht der anderen Prüfer habe ich nicht gelesen. Im Repository habe ich nichts geändert; `git status` ist leer.

**Wichtiger Vorbehalt:** STATUS und BACKLOG planen für Z2 einen **neuen Bildkopf für flache und hohe Bilder**. Meine Zahlen gelten für den **heutigen** Kopf. Ändern sich die Rahmen, muss die Rechnung neu laufen. Die Skripte sind dafür gebaut (siehe unten).

### Grundlage: Rahmengrößen

**Kartenkopf**, gemessen in Z1, in Chromium, Firefox und WebKit gleich:

| Breite | Rahmen | Inhalt bei `contain` (14 px Rand) | mit Kennwort-Schild (oben 46 px) |
|---|---|---|---|
| 320 px | 292 × 260 | 264 × 232 | 264 × 200 |
| 390 px | 362 × 260 | 334 × 232 | 334 × 200 |
| 768 px | 722 × 360 | 694 × 332 | 694 × 300 |
| 1280 px | 502 × 360 | 474 × 332 | 474 × 300 |

- Nur gerechnet, nicht gemessen: 430 px (402 × 260), 560 px (532 × 260), 599 px (≈ 571 × 260) und 899 px (760 × 360). Bei 900 px setzt das zweispaltige Raster ein, mit etwa 405 × 360; den Seitenrand dort habe ich geschätzt.
- Daraus folgt das Seitenverhältnis des Kopfs: von 1,12 (am schmalsten) bis etwa 2,2 (am flachsten).

**„Dazu passt“-Kachel:**
- **Fotos mit `cover`:**
  - bis 560 px: 120 px hoch, 255 bis 398 px breit (am engsten bei 430 px mit 398 × 120)
  - darüber: 150 px hoch, 227 bis 353 px breit
- **Fotos mit `contain`:** Die Kachel schneidet sie trotzdem mit `cover` zu. Grund: `.dazu-passt-bild .world-photo img` steht nach `globals.css`. Der Inhaltskasten ist (Breite − 16) × 164 px bis 600 px, darüber × 174 px; das deckt sich mit Z1 (272 × 164, 334 × 174). Wirksam ist dabei `object-position`, also das Feld `focus`, sonst 50 % 50 %.

**Welche Karten zeigen die Fotos heute in „Dazu passt“?** Gezählt mit `connectionsFor` aus `world-connections.json`; maßgeblich ist der erste Nachbar.
- UNO: auf `person-nelson_mandela`, `history-ww2` und `history-september11`
- ISS: auf `person-mae_jemison`
- Westerplatte (`history-ww2`): auf `history-ww1` und `history-holocaust`
- Mauerfall: auf `history-reunification` und `history-berlin_wall_build`
- Webb, Web, Null und Kompass: heute auf keiner Karte

### Antwort auf die Hauptfrage: die fünf Details im Kartenkopf am Handy

Größen in CSS-px. Ein CSS-px ist am iPhone etwa 0,16 mm.

| Detail | 320 px | 390 px | 768 px | 1280 px | zu finden? | Empfehlung |
|---|---|---|---|---|---|---|
| Denkmal auf der Westerplatte (`cover`, 30 % 30 %) | 32 × 77 | 32 × 77 | 59 × 142 | 44 × 106 | ja: graue Säule vor hellem Himmel, überall ganz im Bild (oben mindestens 36 px Rand) | **Satz behalten** |
| Orangen auf der ISS (`cover`, 50 % 40 %) | je 18–20 | je 18–20 | je 32–37 | je 24–28 | ja: leuchtend orange, alle drei überall ganz im Bild | **Satz behalten**, auch „Was ist neu?“ |
| Zettel am Web-Server (`contain`) | 38 × 23 (rote Schrift 29 × 11) | 44 × 26 | 63 × 38 | 63 × 38 | ja: weißer Fleck auf schwarzem Würfel, Schrift unlesbar | **Satz behalten** („sagt auf Englisch“ verspricht kein Lesen) |
| Punkt als Null (`contain`, Schild „Historischer Druck“) | 4,4 × 4,1 | 5,6 × 5,2 | 11,6 × 10,8 | 7,9 × 7,4 | knapp: als Fleck sichtbar, die gedruckte „0“ darunter ist am Handy nur rund 6 px hoch und nicht lesbar | **Ersatz nehmen**, solange der Kopf den Streifen so zeigt (siehe Bild 7) |
| Rotes Zeichen am Kompass (`contain`) | 10,5 × 4,4, Striche unter 1 px | 13 × 5,6 | 20 × 8 | 19 × 8 | **nein**: in Originalgröße nicht als rot zu erkennen, erst in dreifacher Vergrößerung ein roter Strich | **Ersatz nehmen** (siehe Bild 8) |

**Die Schätzungen im Entwurf liegen daneben:**
- Denkmal: Er nennt 22 × 52; es ist 32 × 77, also größer.
- Orangen: Er nennt 14 px; es sind 18 bis 20 px.
- Kompass: Er nennt einen Rahmen von 224 × 149 und für das rote Zeichen 6 px. Richtig ist ein Rahmen von 264 × 175, und das Zeichen ist 10 × 4 px groß, mit Strichen unter 1 px. Darum ist es nicht zu sehen.

### Je Bild

#### 1. `history-ww2`: Westerplatte (`cover`, Fokus 30 % 30 %)
- **Kopf:**
  - Das Denkmal (im Original x 236–314, y 121–310) ist bei allen Breiten von 320 bis 1280 px ganz im Bild.
  - Bei 320 px ist von x 72–791 zu sehen. Die Säulen rechts werden angeschnitten, das stört nicht.
- **Kachel:** Am engsten ist es bei 430 px (398 × 120). Dort ist y 105–395 zu sehen, das Denkmal hat oben noch 6,6 px Rand. Unten werden die Säulen gekappt, das ist annehmbar.
- **Vorschlag:** Fokus `30% 30%` behalten. **Satz behalten.**

#### 2. `history-un`: Flaggen (`cover`, 50 % 50 %)
- **Kopf:** Bei 320 px ist x 121–839 zu sehen. Die Flaggen von Iran bis Italien sind im Bild. Der Gebäuderand (x ab 852) fehlt bei 320 px ganz, bei 390 px fast ganz.
- **Bildunterschrift:** Sie sagt nur „vor dem Haus der UNO“, nicht „siehst du“; das passt.
- **Alt-Text:** Er beschreibt das ganze Bild, auch das Gebäude. Das ist in Ordnung.
- **Kachel:** Bei 430 px ist y 175–465 zu sehen. Die goldenen Kugeln der rechten Masten werden gekappt, die Flaggen bleiben. Als Stimmungsbild trägt es.
- **Vorschlag:** `50% 50%` behalten. Ein anderer Fokus bringt das Gebäude erst bei rund 70 % ins Bild und schneidet dafür die Iran-Flagge an; das lohnt nicht.

#### 3. `history-berlin_wall_fall`: Mauer und Tor (`cover`, 50 % 50 %)
- **Kopf:** überall gut. Das Tor ist bei 320 px 140 × 60 px groß, oben bleiben mindestens 39 px Rand.
- **Kachel:** Bei 430 px wird die **Quadriga um 3 px angeschnitten** (y 178–468).
- **Vorschlag:** **Fokus `50% 40%`.**
  - Kachel: Rand oben 11 bis 39 px in allen Kachelbreiten.
  - Kopf: unverändert bei 320, 390, 900 und 1280 px; bei 560 bis 899 px wird der Rand oben sogar größer.
  - Satz („Das Brandenburger Tor …“) behalten.

#### 4. `history-iss`: Besatzung mit Orangen (`cover`, 50 % 40 %)
- **Kopf:** Orangen und Köpfe sind bei allen Breiten ganz im Bild. Am knappsten ist es bei 599 px: Haaransatz links mit 0,5 px Rand.
- **Kachel:** Mit 40 % werden bei 390 und 430 px **Haare und Stirn gekappt** (bis 24 px über dem Rand); bei 1280 px trifft es den Haaransatz.
- **Vorschlag:** **Fokus `50% 30%`.**
  - Kachel: Die Orangen bleiben überall drin (unten mindestens 12,7 px Rand). Nur bei 390 und 430 px fehlt noch der oberste Haaransatz des linken Mannes (5 bis 10 px).
  - Kopf: unverändert bei 320, 390, 900 und 1280 px; bei 599 und 768 px bleibt oben mehr Rand (12,6 statt 0,5 px).
- **Satz behalten.** „Vor ihnen schweben drei Orangen“ ist am Handy einlösbar.

#### 5. `history-webb`: Südlicher Ringnebel (`cover`, 50 % 50 %, Kennwort „Teleskopbild“)
- **Kopf:** Der blaue Ring ist überall ganz im Bild: bei 320 px 88 × 95, bei 768 px 218 × 235.
- **Kennwort-Schild:** Es liegt oben links auf dunklem Himmel, nicht auf dem Ring. Weiß auf `rgb(21 48 58 / .9)` hat 13,9 : 1. Der Rand des Schilds verschwimmt mit dem schwarzen Himmel, das Wort bleibt gut lesbar.
- **Nachweiszeile im Kopf:**
  - Wortlaut: „Teleskopbild: NASA, ESA, CSA, STScI, and the Webb ERO Production Team · Public domain — NASA“ (95 Zeichen).
  - 16 px in `#4d646f` auf Weiß, Kontrast 6,24 : 1, also AA. Bei 320 px rund drei Zeilen.
  - „Teleskopbild:“ steht vorn und ist **gut lesbar**.
- **Welt-Kachel** (`world-view.tsx`, `TopicTile`):
  - Dort steht der Nachweis in der `compact-credit`-Zeile mit **11 px** (6,15 : 1), wohl drei bis vier Zeilen.
  - In dieser Kachel ist das 11-px-Wort der einzige Hinweis „Teleskopbild“, denn das Schild gibt es dort nicht.
  - Das ist Altbestand (Z1, Befund 7), wird mit diesem Nachweis aber schlimmer. Gerechnet, nicht gemessen.
- **Kachel „Dazu passt“** (heute nicht angezeigt): Bei 390 und 430 px wird der Ring oben und unten knapp angeschnitten (−2 und −9 px). Erst wenn eine Verbindung dazukommt, wäre Fokus `50% 48%` zu prüfen.
- **Vorschlag:** `50% 50%` behalten, Label „Teleskopbild“ behalten.

#### 6. `history-web`: NeXT-Rechner (`contain`)
- **Kopf:** bei 320 px 264 × 198, das sind 85 % der Fläche. Der Zettel ist 38 × 23 px groß und gut zu finden.
- `cover` würde den Zettel nur rund 1,3-mal größer machen, aber bei 768 px Bildschirm und Tastatur abschneiden. Darum lohnt es nicht.
- **Kachel** (heute nicht angezeigt): Mit 50 % 50 % bleibt der Zettel in allen Breiten ganz drin (38 × 23 bis 54 × 33).
- **Vorschlag:** `contain` behalten. **Satz behalten.**

#### 7. `history-zero`: Zahlzeichen-Streifen (`contain`, Kennwort „Historischer Druck“)
- **Kopf:**
  - Der Streifen (6,6 : 1) füllt immer nur die Breite: bei 320 px 264 × 40 px in einem 292 × 260 px großen Rahmen. Rund 86 % des Kopfs sind leere Fläche in der Farbe `--motiv-grund`.
  - Der Punkt ist bei 320 px 4,4 px groß, bei 390 px 5,6 px. Als dunkler Fleck ist er da. Die Ziffer „0“ darunter, die ihn erst als Null erklärt, ist am Handy aber rund 6 px hoch und nicht lesbar.
  - „Die Null war darin ein dicker Punkt“ schickt das Kind auf eine Suche, die nur mit Vergrößern gelingt. Das ist dieselbe Art Fehler wie beim Helm in Z1, nur weniger schlimm.
  - **Empfehlung: Ersatzsatz nehmen**, solange der Kopf den ganzen Streifen in einer Zeile zeigt.
- **Mit dem neuen Kopf für flache Bilder:**
  - Mehr als die volle Breite geht nicht. Ohne Rand wären es bei 320 px 292 px, dann ist der Punkt erst rund 5 px groß.
  - Den Satz behalten könnte man nur mit einem Bild in zwei Zeilen (Idee 1). Gerechnet ergibt das rund 9 px für den Punkt und rund 13 px für die Ziffern.
- **Kachel** (heute nicht angezeigt, aber eine Falle für später): Mit 50 % 50 % zeigt sie nur die Zeichen 3 bis 5, **ohne die Null** (`null-kachel-50-gegen-100.png`).
  - **Vorschlag: `focus: "100% 50%"` setzen.** Dann zeigt die Kachel „7 8 9 0“ mit dem Punkt, 18 × 17 px groß.
  - Im Kopf, in der Welt-Kachel und in der Tagesentdeckung ändert das nichts, denn mit `contain` füllt der Streifen immer die ganze Breite.
  - Vorher prüfen, ob `scripts/foto-einbau.mjs` und die Fototests `focus` zusammen mit `fit: contain` erlauben. `foto-regeln.mjs` prüft laut Zeile 40 nur die Form des Werts.

#### 8. `history-compass`: chinesischer Kompass (`contain`)
- **Kopf:**
  - Der Kompass ist bei 320 px nur 99 px breit, das rote Zeichen 10,5 × 4,4 px mit Strichen unter 1 px. In Originalgröße ist es auf keinem Bogen zu erkennen, auch nicht bei 1280 px.
  - **Empfehlung: Ersatzsatz nehmen** („Er ist nur knapp 9 Zentimeter breit.“ verspricht nichts zum Hinschauen).
- **Möglich, wenn der neue Kopf die Linie „Museumsstücke ganz“ ohnehin neu fasst:** `cover` mit **Fokus `38% 60%`**.
  - Der Kompass wird rund 1,5-mal so groß: 147 px bei 320 px, 271 px bei 768 px.
  - Er bleibt bei allen gerechneten Breiten von 320 bis 1280 px ganz im Bild. Mit 40 % 50 % würde der Sockel bei 560, 599 und 899 px um bis zu 10 px gekappt.
  - Der Deckel wird bei 320, 390, 900 und 1280 px angeschnitten, bei 320 px um 51 von 138 px.
  - Auch damit ist das rote Zeichen nur 15 × 6 px groß, also trotzdem Ersatzsatz.
- **Kachel** (heute nicht angezeigt): Mit 50 % 50 % wird bei 390 und 430 px der untere Rand des Sockels gekappt, der Ring bleibt. Unkritisch.

### Zusammenfassung der Vorschläge

| Karte | Darstellung | Bildunterschrift |
|---|---|---|
| ww2 | `cover` 30 % 30 % (bleibt) | behalten |
| un | `cover` 50 % 50 % (bleibt) | behalten |
| berlin_wall_fall | **`cover` 50 % 40 %** | behalten |
| iss | **`cover` 50 % 30 %** | behalten |
| webb | `cover` 50 % 50 %, Label „Teleskopbild“ | behalten |
| web | `contain` (bleibt) | behalten |
| zero | `contain` mit **`focus: "100% 50%"`** (nur für die Kachel) | **Ersatz** (außer bei zweizeiligem Bild) |
| compass | `contain`; mit neuem Kopf möglich: `cover` 38 % 60 % | **Ersatz** |

### Was gut ist
- Fünf der acht Bilder tragen im Kopf ohne Änderung: Westerplatte, ISS, Mauer, Webb und Web.
- Die Orangen sind das stärkste Detail: leuchtend und rund 19 px groß. Dass „Was ist neu?“ darauf zeigt, ist richtig gewählt.
- Webb mit Schild „Teleskopbild“ wirkt ruhig. Das Schild liegt nicht auf dem Motiv.

### Nicht geprüft
- **Keine Browser-Läufe** in keiner Engine; die Nachstellung rechnet nur `object-fit` und `object-position` nach. Nicht nachgestellt sind Schriftbild, Unschärfe beim Umrechnen und die echten WebP-Stufen 320, 640 und 960.
- Breiten 430, 560, 599, 899 und 900 px: nur gerechnet, den Seitenrand dort habe ich geschätzt.
- Welt-Kachel, Tagesentdeckung, Wissensspuren und Startmotiv. Ob eine der Karten ins Startmotiv kommt (Mini-Frage höchstens 80 Zeichen), habe ich nicht geprüft.
- Der neue Bildkopf für flache Bilder: Es gibt ihn noch nicht.
- Echte Geräte und Bildschirmleser.

### Dateien

Von Claude zusammengefasst: Messwerte (`messung.jsonl`), Skripte der Nachstellung (`sim.py`, `rechnen.py`, `varianten.py`, `details.py`, `boegen.py`, `kacheln.py`), alle acht Köpfe bei 320, 390, 768 und 1280 px, Lupen in dreifacher Auflösung und Vergleiche der Kacheln als PNG; sie lagen im Scratchpad jenes Chats und gehen mit ihm verloren.

### Ideen
1. **Den Null-Streifen zweizeilig zuschneiden** (1 bis 3 oben, 4 bis 0 unten, Schnitt bei x ≈ 470 von 960).
   - **Nutzen:** Der Punkt wird im Kopf bei 320 px rund doppelt so groß (etwa 9 statt 4,4 px), die Ziffern darunter werden mit rund 13 px lesbar. Dann trägt der Satz „Die Null war darin ein dicker Punkt“, und der Kopf ist nicht mehr zu 86 % leer.
   - **Anlass:** Bild 7.
   - **Bedingung:** Das Bild ist gemeinfrei; die Bearbeitung kommt in `transformations_de`. Vorher klären, ob `foto-einbau.mjs` einen eigenen Zuschnitt erlaubt; sonst bleibt nur der Ersatzsatz.
2. **Mein Nachstell-Skript als Grundstock für den Unit-Test „Feld `motiv`“** (BACKLOG, Z1 Idee 1).
   - `sim.py` rechnet schon für jeden Rahmen (Kopf mit und ohne Schild, Kachel 120, 150, 164 und 174 px), ob ein Rechteck ganz drin bleibt.
   - **Nutzen:** Diese Vorprüfung fand ohne Browser den Anschnitt der Quadriga bei 430 px, die Haare auf der ISS und die fehlende Null in der Kachel. In JavaScript nachgebaut, mit den Rahmen aus dem CSS, würde ein Test solche Fehler vor dem Einbau rot melden.
   - **Wichtig:** Der Test muss `contain`-Fotos in „Dazu passt“ als `cover` mit Rand 8 rechnen; diese Abweichung kennt sonst niemand.

### Für meine Anleitung
1. **Unter „Neues Foto für eine Karte“ ergänzen:**
   - In „Dazu passt“ werden auch Fotos mit `fit: contain` mit `cover` zugeschnitten, in (Breite − 16) × 164 px (bis 600 px) bzw. × 174 px. `focus` wirkt dort also auch bei `contain`.
   - Wer ein `contain`-Bild einbaut, prüft den Ausschnitt der Kachel. Bei sehr breiten Streifen wie der Null ist sonst das Wichtigste weg.
   - Welche Karten ein Foto in „Dazu passt“ zeigen, bestimmt nur der **erste** Eintrag aus `connectionsFor` (`app/knowledge-connections.ts`), nicht `related`. Die alte Anleitung nennt `related`; das ist veraltet (`app/kern/karte/karten-daten.ts`, Zeile 191: „`related` kommt nie vor“).
2. **Für Vorprüfungen ohne Browser:**
   - Die Rahmen des Kopfs stehen in der Z1-Messung (292/362/722/502 × 260/360 px). Mit `contain` gehen 14 px Rand ab, mit Kennwort-Schild oben 46 px.
   - Die Größen in Entwürfen nachrechnen, nicht übernehmen: Hier lagen drei von fünf Schätzungen um den Faktor 1,3 bis 1,8 daneben.
   - Ein Detail gilt erst als „zu finden“, wenn es in **Originalgröße** (1 CSS-px = 1 Bildpunkt) erkennbar ist, nicht in der Lupe.

## Was daraus wurde (Claude, 14.12.2026)

Gezählt über die ganze Datei: Stufen hat Ideen 1 und 2 und „Für meine Anleitung“ 1 und 2, Kinder hat Ideen 3 und 4 und „Für meine Anleitung“ 3 und 4, Fakten hat Ideen 5 und 6 und „Für meine Anleitung“ 5 und 6, Design hat Ideen 7 und 8 und „Für meine Anleitung“ 7 und 8. Die Befunde zu den Bildtexten entscheidet der Abschnitt „Entscheidung“ weiter unten; die Vorschläge der Nachprüfung Runde 2 stehen in einem eigenen Abschnitt „Was daraus wurde“ ganz am Ende.

| Vorschlag | Entscheidung |
|---|---|
| Ideen 1 und 3 (Hinweise, die vor alten Fallen warnen oder zu abstrakt sind; Test dafür) | übernommen in `BACKLOG.md` beim Sichten der Hinweis-Köder: „vor Fallen warnen, die es nicht mehr gibt“. Webb und Mauer behebt Z2 selbst |
| Idee 2 (Experte zuerst bei ISS und Flug) | übernommen in `BACKLOG.md`, Paket „Experte ehrlich machen“: „deren Antwort im Titel steht“ |
| Idee 4 (Zeile „Wo?“ der UNO-Karte) | entschieden im Abschnitt „Entscheidung“ (Endfassung nach Runde 2); Einbau mit dem PR Z2 (BACKLOG, Paket Z2) |
| Für meine Anleitung 1 (Hinweise gegen heutige Antworten) | übernommen in `.claude/agents/stufen-pruefer.md`: „gegen die heutigen Antworten der Karte lesen“ |
| Für meine Anleitung 2 (Einleitung über „Rate mal!“) | übernommen in `.claude/agents/stufen-pruefer.md`: „Kartentitel und auch die Einleitung“ |
| Für meine Anleitung 3 (Abkürzungen gegen die Lesereihenfolge) | übernommen in `.claude/agents/kinder-redaktion.md`: „als Spiel oder Marke kennen“ |
| Für meine Anleitung 4 (Zeitspannen in „Was ist neu?“) | übernommen in `.claude/agents/kinder-redaktion.md`: „gegen die Jahre aller gemeinten Karten lesen“ |
| Ideen 5 und 6 (Webb: Lichtpunkte sind meist Galaxien; UNO: 195 Flaggen) | übernommen in `BACKLOG.md` als Kandidaten im Paket „Experte ehrlich machen“: „Lichtpunkten auf diesem Bild“, „195 Flaggen“ |
| Für meine Anleitung 5 (DoD-Datum am Monatsersten) | übernommen in `.claude/agents/fakten-pruefer.md`: „oft nur ein Platzhalter für den Monat“; die Lehre steht auch in `.claude/agents/bild-recherche.md` |
| Für meine Anleitung 6 (Versionsgeschichte als Kette) | übernommen in `.claude/agents/fakten-pruefer.md`: „Versionsgeschichte auf Commons als Kette lesen“; die Lehre steht auch in `.claude/agents/bild-recherche.md` |
| Idee 7 (Null-Streifen zweizeilig zuschneiden) | entschieden im Abschnitt „Entscheidung“ (Zeile „Null caption“: zuerst der zweizeilige Zuschnitt, sonst der Ersatztext); Einbau mit dem PR Z2 und dem neuen Bildkopf; vorher klären, ob `scripts/foto-einbau.mjs` einen eigenen Zuschnitt dieser Form erlaubt |
| Idee 8 (Nachstellung als Grundstock für den Test „Feld `motiv`“) | übernommen in `BACKLOG.md` bei Idee 1 der Design-Prüfung Z1: „Anschnitt der Quadriga“ |
| Für meine Anleitung 7 („Dazu passt“: `contain` wird wie `cover` beschnitten; es zählt der erste Eintrag aus `connectionsFor`) | übernommen in `.claude/agents/design-pruefer.md`: „der erste Eintrag aus“; die Höhen des Kastens dort aus dem CSS nachgesehen (`app/globals.css`, Zeilen 120 und 121, schlägt die 120-px-Regel aus `app/kern/karte/karte.css`) |
| Für meine Anleitung 8 (Vorprüfung ohne Browser: Rahmen, nachrechnen, Originalgröße) | übernommen in `.claude/agents/design-pruefer.md`: „in Originalgröße“ |

## Nachprüfung Runde 2 (14.12.2026)

Nur die geänderten Texte, je an den Helfer, dessen Fach sie berühren. Die Berichte stehen hier wörtlich.

### Kinder (Runde 2)

Helfer: `kinder-redaktion`, 14.12.2026. Ich habe nichts geändert. Gelesen habe ich `docs/fehler-nicht-wiederholen.md` ganz (Zeilen 1 bis 127), meine Anleitung, den Entwurf und die ganze Prüfungsdatei (Stufen, Kinder, Fakten, Was daraus wurde). Die Entscheidung habe ich unter `/tmp/claude-0/s/245646116875/scratchpad/z2-entscheidung.md` gelesen. Dazu die sieben Karten in `app/world-catalog.json`, ihre `:mini`-Einträge und `app/kern/neuigkeiten.ts`. Die Bilder von Mauer, ISS, Webb und Kompass habe ich mir selbst angesehen.

#### 1. Gesamteindruck: gut

Die Runde ist fast fertig. Ein Punkt ist echt: Bei der Mauer liest ein Kind „erst“ ohne Bezug als „zuerst“, und dann hält es das Tor für den ersten Durchgang. Der Mauer-Hinweis benutzt dasselbe Wort auf derselben Karte in der anderen Bedeutung („Erst wurde die Mauer gebaut“). Dazu kommen drei kleine Dinge:
- „schwacher Nachbar“ (Webb) heißt für Kinder „nicht stark“.
- „am nächsten an heute“ ist für 6-Jährige zu abstrakt.
- Mein eigener ISS-Alt-Text aus Runde 1 ist ein Komma-Doppelsatz.

#### 2. Befunde je Punkt

**1. Mauer caption: Gegenvorschlag.**
- **Problem:** „Genau hier gab es erst kurz vor Weihnachten einen Durchgang“. Ohne Bezug liest ein Kind „erst“ wie in „erst Zähne putzen, dann ins Bett“. Daraus wird: „Der erste Durchgang war genau hier.“ Das ist falsch, denn die ersten Übergänge gingen am 9. November auf.
- Das Bild hilft nicht, denn die Mauer vor dem Tor ist dort zu (am Bild nachgesehen).
- Das Bezugswort braucht keine Wochenzahl: „schon“ gegen „erst“ reicht.
- **Vorschlag:** „Das Brandenburger Tor im Dezember. An anderen Stellen war die Mauer schon offen. Hier gab es erst kurz vor Weihnachten einen Durchgang.“
  - 5 / 9 / 9 Wörter, etwa 136 Zeichen.
  - Keine Ziffer, keine Antwort.
  - Mit „Am 9. November 1989 öffneten sich die Grenzübergänge“ (Absatz) gibt es keine gemeinsame Folge von 4 Wörtern.
  - „Die Mauer war offen“ nimmt das Bild des Titels auf („wird geöffnet“).
- ⚠ Der `fakten-pruefer` soll „An anderen Stellen war die Mauer schon offen“ bestätigen. Belegt sein sollte es durch den eigenen Absatz der Karte und die Seite der Bundesregierung („die Mauer jedoch steht an dieser Stelle unbeschadet weiter“).

**2. Webb caption: Satz 3 teilen.**
- **Problem:** „Es ist nicht der helle Stern in der Mitte, sondern sein schwacher Nachbar.“ hat 13 Wörter und die Form „nicht …, sondern“. Dazu kommt „schwach“: Kinder kennen es als „nicht stark, kraftlos“. Neben „am Ende seines Lebens“ wird daraus leicht „ein kranker, schwacher Stern“, aber gemeint ist „leuchtet wenig“.
- **Vorschlag für Satz 3:** „Das ist aber nicht der helle Stern in der Mitte. Es ist sein Nachbar, der nur schwach leuchtet.“
  - 10 / 8 Wörter.
  - Kein „siehst du“, denn der Nachbar ist im Kopf nicht zu sehen.
  - Ohne „in der Mitte“ hielte ein Kind eher den großen Stern mit den langen Strahlen rechts unten für „den hellen Stern“. Die Wörter bleiben darum stehen.
- Satz 1 (10 Wörter) und Satz 2 (9 Wörter) passen. „Am Ende seines Lebens“ ist sanft und ehrlich, „bläst“ in der Gegenwart ist leichter als vorher.

**3. Webb-Hinweis: passt.**
- 6 / 10 Wörter.
- „nachts“ schließt Vögel aus.
- „Fernrohr“ kennen Kinder (Pirat, Fernglas).
- Doppeltes: „Das Webb-Teleskop ist ein …“ wiederholt fast den Anfang von „Ganz einfach“ („… ein großes Fernrohr im Weltall“). Bei einem Hinweis, den man selbst antippt, ist das in Ordnung.

**4. Mauer-Hinweis: Gegenvorschlag.**
- **„am nächsten an heute“:** Ein 6-jähriges Kind versteht das meist nicht.
  - Es müsste wissen, dass heute 2026 ist, und Abstände zwischen vierstelligen Zahlen schätzen.
  - „nah“ für Zeit ist ein Raumbild, das erst ab etwa 8 sicher sitzt.
- **„Erst wurde die Mauer gebaut“:** Hier heißt „erst“ „zuerst“, in der Bildunterschrift „nicht vor“. Auf einer Karte sollte das Wort nur eine Bedeutung haben.
- **Vorschlag:** „Zuerst wurde die Mauer gebaut. 28 Jahre später gingen die Durchgänge auf. Was später war, hat hier die größere Jahreszahl.“
  - 5 / 7 / 8 Wörter, 122 Zeichen.
  - Keine Jahreszahl, kein „1961“, kein „1903“, kein Wort einer Antwort.
  - Der Denkschritt bleibt: „später“ heißt „größere Zahl“, dann vergleichen. Größere Kinder dürfen weiter rechnen (1961 + 28).
  - „hier“ steht mit Absicht: In der Zeitreise gibt es Jahre vor Christus, und dort stimmt die Regel nicht.

**5. Web-Hinweis: kleiner Gegenvorschlag.**
- **Problem:** Bei „Beim Internet und beim Web war es auch so“ muss ein 6-jähriges Kind selbst herausfinden, was die Straße ist und was der Bus. Außerdem kann man „auch so“ als „gleich“ lesen. Das liegt in der Bedeutung nahe an der Falle „genau dasselbe“ (Regel aus Z1).
- **Vorschlag:** „Erst gab es die Straßen, dann fuhren Busse darauf. Das Internet ist wie die Straßen, das Web wie die Busse. Was war zuerst da?“
  - 9 / 11 / 4 Wörter, 126 Zeichen.
  - Kein „genauso“.
  - Keine neuen Wörter gegenüber der Fassung der Stufen-Prüfung, nur „wie“ kommt dazu.
  - „Erst … dann“ in einem Satz ist eindeutig.
  - `koederFunde` bitte laufen lassen. „Internet“ steht auch in der Falle „Das Internet braucht Papierseiten“, aber ebenso in der richtigen Antwort und schon in der Fassung der Stufen-Prüfung.

**6. Null-Ersatz: passt, mit einer kleinen Glättung.**
- **Problem:** „uralten“ und „vor langer Zeit“ sind zwei unscharfe Zeitangaben nebeneinander. Ein Kind sieht nicht, dass der Druck viel jünger ist als das Buch.
- **Vorschlag für Satz 2:** „Viel später hat ein Forscher die Zeichen abgedruckt.“
  - 8 Wörter, keine Ziffer.
  - Zusammen mit der Nachweiszeile „Historischer Druck: Augustus Hoernle“ wird klar: Hoernle ist der Forscher, nicht der Schreiber.
- Nachteil des Ersatzes: Die Bildunterschrift sagt dann nichts mehr über die Null. Trägt der zweizeilige Zuschnitt den Punkt, ist der alte Satz für die Karte besser.

**7. Kompass: passt.**
- caption 8 / 7 Wörter.
- „nur knapp 9 Zentimeter“ ist ein schöner Aha-Moment, denn im Kopf wirkt die Dose groß.
- Freiwillig, Prüfliste 9 (Vergleich): „…, so breit wie eine Hand.“ Der Vergleich gilt für eine Erwachsenenhand und braucht dann die Fakten-Prüfung. Ohne ihn geht es auch.
- alt_de Satz 1 (11 Wörter) passt. „Dose aus Holz“ passt zum Bild und zu „Holzdeckel“ im Alt-Text.

**8. „Was ist neu?“: kleiner Gegenvorschlag.**
- **Problem:** „Auf dem Bild von der Raumstation“ hat zwei Lesarten für „von“ (Regel aus Z1). Ein Kind erwartet ein Bild der Station von außen und sucht dort nach Orangen.
- **Vorschlag für Satz 2:** „Auf dem Foto aus der Raumstation ISS schweben sogar drei Orangen.“
  - 11 Wörter, gleich lang wie vorher (153 Zeichen gesamt).
  - Die Gegenwart „schweben“ gehört dann klar zum Foto (Fakten-Einwand).
- Satz 1 passt (12 Wörter).
  - „vom Steinwerkzeug bis zum Weltraumteleskop“ hält gegen die Jahre: Die früheste Zeitreise-Karte hat −3.300.000, Webb ist mit 2022 die jüngste der gemeinten Karten.
  - „16“ bitte nach dem Einbau zählen.
- Oben steht dann nichts doppelt. „Bilder“ (Zeitreise) und „Fotos“ (Vier neue Fotos) stehen zwar nebeneinander, meinen aber Verschiedenes und sind so ehrlich.
- Die Orangen neben der „halb orangen“ Nadel (`kompass-marke`) sind Frucht und Farbe, das stört nicht.

**9. ISS alt_de und UNO „Wo?“**
- **ISS:** „Zwei tragen blaue Anzüge, einer ein dunkles T-Shirt.“ ist ein Komma-Doppelsatz, und der Vorschlag kam von mir (Runde 1).
  - Neu: „Zwei tragen blaue Anzüge. Einer trägt ein dunkles T-Shirt.“ (4 / 6 Wörter)
  - „Über ihren Händen hängen Orangen frei in der Luft.“ passt, am Bild nachgesehen.
- **UNO:** Inhalt passt.
  - Kleinigkeit: Am Satzanfang sieht „Ihr Haus“ aus wie die Anrede („Ihr Haus“ = Ihres) oder wie „ihr“ zu Kindern. In einer Faktenzeile, deren erster Satz kein Subjekt hat, fehlt der Bezug.
  - Vorschlag: „Gegründet in San Francisco, USA. Heute steht ihr Haus in New York.“ (5 / 7 Wörter, gleich lang)

#### 3. Vorschlag für `more` („Mehr erfahren“)

Nichts muss wandern.

#### 4. Unsicher

- `koederFunde` und `bildtext-hinweise` konnte ich nicht laufen lassen, weil ich keine Shell habe. Ich habe nur von Hand gegen die Antworten gelesen.
- Ob 6-Jährige „größere Jahreszahl“ sicher vergleichen, wissen nur echte Kinder. Meist liest hier ein Elternteil mit.
- Bei der Null hält ein Kind das „uralte Rechenbuch“ leicht für die Schrift von Brahmagupta, denn die Einleitung sagt gleich danach „Brahmagupta schrieb … auf“. Das galt schon für den alten Satz und gehört eher zum `fakten-pruefer`, falls es stört.
- Fakten: „An anderen Stellen war die Mauer schon offen“, „der nur schwach leuchtet“ (NASA: „the dimmer star“) und der Handvergleich beim Kompass, falls er genommen wird.

#### Ideen

1. **Faktenzeilen, die mit „Ihre“ anfangen, ohne Anrede-Lesart schreiben.**
   - **Anlass:** Unter „Wie alt?“ stehen beim Blauwal (`animal-blue-whale`, Zeile 1380) „Ihre Lebensspanne wird auf etwa 80–90 Jahre geschätzt.“ und bei der Suppenschildkröte (`animal-green-sea-turtle`, Zeile 1929) „Ihre Lebensspanne ist nicht genau bekannt. …“.
   - Auf „Wie alt?“ antwortet „Ihre Lebensspanne“ wie eine Anrede an das Kind. „Lebensspanne“ ist dazu ein schweres Wort, und „Kurzfassung vorlesen“ liest die Zeile ohne Bezug vor.
   - **Vorschlag:** „Blauwale werden wohl 80 bis 90 Jahre alt.“
   - **Nutzen:** Kein Kind glaubt, „du wirst 80 bis 90“. Das Fachwort fällt weg.

#### Für meine Anleitung

1. **„erst“ in die Liste der Wörter mit zwei Lesarten aufnehmen:** „zuerst“ oder „nicht vor“. Ohne Bezugswort („schon“, „nach …“) liest ein Kind „erst“ als „zuerst“. Auf derselben Karte sollen Bildtext und Hinweis es nicht in verschiedenen Bedeutungen nutzen (Mauer, Z2).
2. **Großgeschriebenes „Ihr/Ihre“ am Satzanfang gegen die Anrede lesen,** besonders in Faktenzeilen unter einer Frage wie „Wie alt?“ oder „Wo?“. Die Zeile steht allein, „Kurzfassung vorlesen“ liest sie ohne Bezug vor (UNO, Z2).

### Stufen (Runde 2, Nachprüfung)

Helfer: `stufen-pruefer`, 14.12.2026. Ich habe keine Datei im Repository geändert. Meine Arbeitsdateien liegen unter `/tmp/claude-0/s/245646116875/scratchpad/z2nach-stufen/`.

**Gelesen:** `docs/fehler-nicht-wiederholen.md` ganz (Zeilen 1 bis 127), meine Anleitung, den Entwurf, meinen Bericht aus Runde 1, die Entscheidung und die sechs betroffenen Karten mit `kartenFragen`. Dazu ihre `:mini`-Hinweise und in `app/kern/karte/wissenskarte.tsx` die Reihenfolge: Die Faktenzeilen (Zeile 291) stehen unter „Rate mal!“.

**Wie gemessen:**
- `funk-roh.mjs` ist der Block mit `bildtextFunde` und `koederFunde`, kopiert aus `tests/bildtext-hinweise.test.mjs`. Ein `diff` zeigt: Er ist wörtlich gleich dem Test.
- Geladen habe ich ihn mit `node --import ./scripts/test-runtime.mjs` und dem echten `kartenFragen`.
- Die Bildtexte habe ich mit einem Probebild an die Karten gehängt (`image: 'probe'`, Bildunterschrift und Urheber aus dem Entwurf).
- Den echten Test habe ich nicht laufen lassen, weil noch nichts eingebaut ist. Wie er nach dem Einbau ausgeht, ist also gerechnet und nicht gemessen.

#### 1. Webb-Hinweis: passt
- Er hat 104 Zeichen. `koederFunde` findet nichts, und er nennt weder die richtige noch eine falsche Antwort wörtlich.
- „anschauen“ und „nachts am Himmel“ widersprechen „Alle Tiergeräusche hören“. Der Weg über Vögel ist damit zu.
- Ein Denkschritt bleibt: Himmel bei Nacht führt zu Sternen. Für Entdecker passt das.
- Gegen die ganze Karte gelesen: Titel, Einleitung und die neue Bildunterschrift („Stern“) zeigen alle zur richtigen Antwort. Keiner dieser Texte stützt eine Falle.

#### 2. Mauer-Hinweis: passt für Entdecker, als Grenzfall
- 111 Zeichen, `koederFunde` leer. Die Antworten sind nur Ziffern, `woerter` übergeht sie.
- Ja, im Ergebnis heißt der Hinweis „nimm die größte Jahreszahl“. Für „zu verräterisch“ halte ich ihn trotzdem nicht, aus drei Gründen:
  - Die Antwort „1989“ steht ohnehin wörtlich in „Ganz einfach“ auf derselben Karte. Der Hinweis verrät also nicht mehr als die Karte selbst.
  - Ein Schritt bleibt für 5- bis 7-Jährige: Größere Jahreszahl heißt später, also näher an heute. Dazu kommt der Vergleich von drei vierstelligen Zahlen. Das ist die Zeitstrahl-Idee, also echtes Lernen und kein Ablesen.
  - Es entsteht kein Ratemuster über die ganze Seite. Gemessen: Unter allen `kartenFragen` aller Karten ist dies die einzige Frage mit reinen Jahreszahlen als Antworten (1 Frage). Die einzige ähnliche Frage, Giza `rate-3` auf Experte, fragt „vor etwa … Jahren“, und dort ist die mittlere Zahl richtig.
- Schwäche: Für Entdecker ist „28 Jahre“ nur Zierde. Rechnen (1961 + 28) können erst Größere.
- Eine Fassung mit mehr Denken habe ich gesucht und verworfen:
  - „1961 wurde die Mauer gebaut …“ nennt eine falsche Antwort wörtlich. Kinder, die Zahlen abgleichen, tippen dann genau diese an. Das verletzt den Pflichtsatz „passt nicht zu einer falschen Antwort“.
  - „Zwei Zahlen liegen 28 Jahre auseinander …“ ist für Entdecker zu schwer.
- Mein Vorschlag: Der Hinweis bleibt, wie er ist.

#### 3. Web-Hinweis: passt
- 112 Zeichen. `koederFunde` ist leer, auf der Karte und über alle Karten.
- Gerechnet über den ganzen Katalog mit allen drei neuen Hinweisen:
  - 100 Funde, kein neuer.
  - Genau ein Eintrag fällt weg: `history-web: dasselbe ~ dasselbe` (Zeile 31 der Bestandsliste).
  - `BESTAND_HOECHSTENS` muss dann auf 99, so wie es die Entscheidung vorsieht.
- Er passt zur heutigen Frage („Was stimmt über Web und Internet?“):
  - Straße und Bus widersprechen „genau dasselbe“.
  - „Busse fahren darauf“ führt zu „nutzt“, „zuerst da“ führt zu „ältere“.
  - Zu „Papierseiten“ führt nichts.
- Kleines Restrisiko in Kinderlogik:
  - Wer nur „Internet“ als Antwort auf „Was war zuerst da?“ mitnimmt, findet das Wort auch am Anfang der Falle „Das Internet braucht Papierseiten“.
  - Wahlweise, mit Abbilden statt Stichwort: „Erst gab es die Straßen, dann fuhren Busse darauf. Beim Internet und beim Web war es auch so. Was ist hier die Straße, was der Bus?“ (131 Zeichen, `koederFunde` leer).
  - Das ist kein Muss; Claudes Fassung ist für Entdecker leichter.

#### 4. UNO, Bildunterschrift und Zeile „Wo?“: passt
- `bildtextFunde` (Bildunterschrift und „Damzow“) ist leer.
- Auch die Zeile „Wo?“ habe ich gegen alle drei Antworten auf gleiche Wortstämme verglichen: kein Treffer.
- Die Zeile steht unter „Rate mal!“ und betrifft die Frage „Warum …?“ nicht.
- Kinderlogik:
  - Flaggen und „193 Länder“ stützen „Zusammenarbeit“ ein wenig. Das ist ein Denkschritt, wie schon in Runde 1.
  - „fast alle der Welt“ teilt mit der Falle „Um alle Sprachen abzuschaffen“ nur das Wort „alle“ (4 Buchstaben, der Test sieht es nicht). Inhaltlich führt das nicht dorthin.
  - Keine Falle bekommt Rückhalt.
- In der Nähe (alter Stand): Der UNO-Hinweis („Staaten“, „Zweck“, „beraten“) ist für Entdecker so abstrakt wie der alte Web-Hinweis.
  - Vorschlag: „In der UNO sitzen Länder aus der ganzen Welt an einem Tisch und reden miteinander. Wozu ist das gut?“
  - 100 Zeichen, `koederFunde` leer. Er nennt die Antwort nicht, und er passt zur neuen Bildunterschrift (das Haus als Ort).
  - Bewusst ohne „Streit“: Für 6-Jährige liegt das nahe an „Kriege“.

#### 5. Webb-, ISS- und Kompass-Bildunterschrift: passt
- `bildtextFunde` ist bei allen dreien leer, mit der Urheberzeile aus dem Entwurf.
- **Webb:** „Stern“ teilt den Wortstamm mit der richtigen Antwort. Auf Entdecker ist das in Ordnung, keine Falle wird gestützt.
- **ISS:** „Raumstation“ und „schweben“ schließen „Ein Land auf der Erde“ aus. „Bewohner“ klingt höchstens schwach nach „Einwohner eines Landes“. Kein Befund.
- **Kompass:** Kein Wortstamm einer Antwort, und nichts führt zu „Regen“ oder „Briefe drucken“. Ohne das alte „Süden“ ist die Frage einen Hauch schwerer, Titel und Einleitung tragen sie weiter.
- Alter Stand, unverändert: Diese drei Karten spielen auf Profi und Experte nur die Entdecker-Hauptfrage. Bei der ISS steht die Antwort fast im Titel, siehe Runde 1, Befund 4.
- Die Antwortlängen sind unverändert (richtige Antwort einzige längste bei UNO, Webb, ISS und Kompass), denn keine Antwort wurde geändert.

#### Nebenbei bemerkt (keine Änderung nötig, nur gelesen)
- Web-Bildunterschrift: „Webseite“ und „weißer Zettel“ zusammen können für 6-Jährige nach der Falle „Papierseiten“ klingen.
- Falls Kinder-Redaktion und Fakten-Prüfung zustimmen, wäre „Aufkleber“ statt „Zettel“ weniger papierhaft. Am Gerät klebt ein beschriftetes Schild; das muss der `fakten-pruefer` bestätigen.
- Ob Kinder das wirklich so verbinden, klärt nur eine Rückmeldung von echten Kindern.
- Zwei eigene Probefassungen habe ich verworfen, weil sie nach Sinn zu einer Falle locken. `koederFunde` findet so etwas nicht:
  - Kompass mit „Wolken“: Wolken führen zu „Regen erzeugen“.
  - ISS mit „Ländern“: führt zu „Ein Land auf der Erde“.

#### Ideen
1. **Zahlen-Köder prüfen.**
   - Lücke: `koederFunde` übergeht Ziffern. Ein Hinweis wie „1961 wurde die Mauer gebaut“ ginge still durch.
   - Gemessen: Heute nennen 3 Hinweise eine Zahl aus einer falschen Antwort, verteilt auf 2 Fragen, beide Experte:
     - `history-apollo11:rate-4` nennt 4 und 1, das sind Rechenwerte aus der Frage.
     - `building-giza-pyramids:rate-3` sagt „Rechne: 4.500 Jahre minus 3.800 Jahre.“ Damit nennt er die Falle „Vor etwa 3.800 Jahren“ und löst die Rechnung fast vor.
   - Vorschlag: eine Prüfung „Zahl einer falschen Antwort im Hinweis, die nicht in der Frage steht“. Treffer kommen mit Grund in `AUSNAHMEN`.
   - Nutzen: Bei Zahlenfragen tippen Kinder Zahlen an, die sie im Hinweis gesehen haben.
2. **Experten-Frage zur Mauer-Karte (S5 „rechnen“), mit dem Stoff aus dem Hinweis:**
   - Frage: „Die Durchgänge gingen 1989 auf. Da stand die Mauer schon 28 Jahre. Wann wurde sie gebaut?“
   - Richtig: 1961. Fallen: 1969 (nur 20 abgezogen), 1951 (zehn zu viel abgezogen), 2017 (dazugezählt statt abgezogen).
   - Nutzen:
     - Profi- und Experten-Kinder rechnen statt abzulesen.
     - 1961 ist dort einmal die richtige Antwort; auf Entdecker ist es eine Falle.
     - Die Lösung steht in keinem Satz dieser Karte (nur auf der verlinkten Karte zum Mauerbau).
   - Vorher müssen „28 Jahre“ und die Fallen vom `fakten-pruefer` bestätigt werden.

#### Für meine Anleitung
1. **Prüffunktionen aus Testdateien messen:**
   - `bildtextFunde` und `koederFunde` sind aus `tests/bildtext-hinweise.test.mjs` exportiert. Ein Import würde dort die Tests starten, und `kartenFragen` hat Importe (der Weg „TS ohne Importe“ in der Anleitung passt nicht).
   - Weg, der hier ging:
     - den Block mit `sed -n '/^const FUELLWOERTER/,/^test(/p'` ins Scratchpad kopieren
     - mit `diff` belegen, dass er gleich ist
     - als `data:`-Modul mit `import {kartenFragen} from 'file:///…/karten-daten.ts'` laden
     - aus dem Projektordner mit `node --import ./scripts/test-runtime.mjs` starten
2. **Eigene Gegenvorschläge nach Sinn lesen:**
   - Satz für Prüfliste Punkt 6: Jeden eigenen Vorschlag für einen Hinweis Wort für Wort gegen jede Falle auch nach Sinn lesen. Das gilt auch für Wörter unter 5 Buchstaben, die `koederFunde` nie sieht.
   - Beispiele aus dieser Runde: „Wolken“ und „Regen erzeugen“, „Ländern“ und „Ein Land auf der Erde“, „Streit“ und „Kriege“.

### Fakten, Nachprüfung Runde 2: Bildtexte Zeitreise Z2

Helfer: `fakten-pruefer`, 14.12.2026.

**Gelesen habe ich:**
- `docs/fehler-nicht-wiederholen.md` ganz (Zeilen 1 bis 127)
- meine Anleitung
- die Entscheidung `/tmp/claude-0/s/245646116875/scratchpad/z2-entscheidung.md`
- meinen Bericht aus Runde 1 (ab Zeile 314)
- die Karten `history-un`, `history-webb`, `history-berlin_wall_fall` und `history-web` in `app/world-catalog.json`
- ihre `:mini`-Hinweise in `app/challenge-hints.json`, Zeilen 168 bis 201

Den Entwurf habe ich nur an den Stellen zu Webb gelesen. Im Repository habe ich nichts geändert. Meine Arbeitsdateien liegen in `/tmp/claude-0/s/245646116875/scratchpad/z2nach-fakten/`.

**Kurz:**
- **Ein Fund:** In „Was ist neu?“ steht „16 Karten“. Richtig sind **17**.
- **Webb:** „bläst“ in der Gegenwart wird von den Quellen nicht eindeutig getragen. Ich empfehle das Perfekt.
- **UNO, Zeile „Wo?“:** „Ihr Haus“ ist eine kleine Einschränkung.
- **Alles andere stimmt.**

---

#### 1. UNO caption: „… Heute gehören 193 Länder dazu, fast alle der Welt.“
- **Urteil:** stimmt.
- **Beleg „fast alle“:** bpb, Zahlen und Fakten (https://www.bpb.de/nachschlagen/zahlen-und-fakten/globalisierung/52796/un): „Seit dem Jahr 2011 gehören den UN 193 Staaten und damit fast alle Staaten der Welt an (Stand: November 2025).“
- **Beleg 193:** UN Visitors Services, eine Kartenquelle (https://www.un.org/en/visit/about-us): „With currently 193 Member States and two Permanent Observers … the United Nations is the only truly global Organization“.
- **Zählung der UN:** 193 Mitgliedstaaten, dazu zwei Beobachterstaaten. bpb-FAQ (https://www.bpb.de/kurz-knapp/hintergrund-aktuell/571997/faq-vereinte-nationen/): „Palästina und Vatikanstaat haben einen Beobachterstatus.“
  - Eine eigene Gesamtzahl aller Staaten der Welt führt die UN nicht.
  - Dazu kommen einige Gebiete, die nur von einem Teil der Staaten anerkannt sind, etwa Kosovo und Taiwan.
  - Damit ist „fast alle“ ehrlich. „Alle“ wäre falsch.
- **Wortanklang, nur zur Kenntnis:** „alle“ steht auch in der Falle „Um alle Sprachen abzuschaffen“. Das ist ein Funktionswort und lockt nicht zur Falle.

#### 2. UNO, Zeile „Wo?“: „Gegründet in San Francisco, USA. Ihr Haus steht heute in New York.“
- **Urteil:** stimmt mit Einschränkung.
- **„Gegründet in San Francisco“ ist eine zulässige Kürzung.**
  - bpb-FAQ (Link oben): „Sie ist das Ergebnis der Konferenz von San Francisco, die vom 25. April bis zum 26. Juni 1945 stattfand. Offiziell vollzogen war die Gründung dann mit Inkrafttreten der Charta am 24. Oktober 1945.“
  - UN, History of the UN, eine Kartenquelle (https://www.un.org/en/about-us/history-of-the-un): „Representatives of 50 countries gathered at the United Nations Conference on International Organization in San Francisco“.
  - Die Kürzung erzeugt keine Fehlvorstellung und passt zum Ort auf dem Globus.
- **„Ihr Haus steht heute in New York“:**
  - Der Hauptsitz ist belegt. bpb-FAQ: „Das Hauptquartier der Vereinten Nationen ist in New York City, USA. Daneben haben die Vereinten Nationen auch Sitze in Genf, Nairobi und Wien.“
  - „Heute“ stimmt ebenfalls. UN Visitors Services: „At its first session in 1946, the General Assembly decided to accept an offer by the United States to locate the … Headquarters in the country“, und weiter „ever since the buildings opened in 1952“.
  - **Einschränkung:** „Ihr Haus“ klingt nach dem einzigen Haus der UNO.
- **Vorschlag:** „Gegründet in San Francisco, USA. Ihr wichtigstes Haus steht heute in New York.“ Oder, falls die Kinder-Redaktion das Wort mag: „Ihr Hauptsitz ist heute in New York.“ Wird das als zu fein verworfen, entsteht auch keine schwere Fehlvorstellung.

#### 3. Webb caption, Satz 2 und 3
Wortlaut: „Ein Stern am Ende seines Lebens bläst sie ins All. Es ist nicht der helle Stern in der Mitte, sondern sein schwacher Nachbar.“

**„bläst“ (Gegenwart)**
- **Urteil:** stimmt mit Einschränkung.
- **Die Quellen widersprechen sich in der Zeitform.**
  - Für Gegenwart: ESA weic2207 (https://esawebb.org/news/weic2207/) schreibt „has been sending out rings of gas and dust … for thousands of years“ und „even as the star continues to expel material“.
  - Dagegen: ESA weic2207a (https://esawebb.org/images/weic2207a/) schreibt „Over thousands of years and before it became a white dwarf, the star periodically ejected mass“. Es nennt ihn „the remnant of a star like our Sun after it shed its outer layers and stopped burning fuel“ und schreibt „Those outer layers now form the ejected shells seen in this view.“
- Das Perfekt trägt jede der Quellen.
- **Vorschlag Satz 2:** „Ein Stern am Ende seines Lebens hat sie ins All geblasen.“ Satz 3 kann in der Gegenwart bleiben („Es ist nicht …“), denn welcher Stern es war, gilt heute noch.

**„Nachbar“, „schwach“, „helle Stern in der Mitte“**
- **Urteil:** stimmt.
- **Beleg:** ESA, Bildseite des Kartenbilds, also der NIRCam-Aufnahme (https://esawebb.org/images/weic2207b/):
  - „The bright star at the centre of NGC 3132 … plays a supporting role“
  - „A second star, barely visible at lower left along one of the bright star's diffraction spikes, is the nebula's source.“
  - „The pair of stars are locked in a tight orbit“
- Fachlich genau wäre „Begleiter“. „Nachbar“ ist eine kindgerechte Kürzung ohne Fehlvorstellung.
- „Schwach“ gilt für dieses Bild. Im MIRI-Bild erscheint er hell, das Kartenbild ist aber NIRCam.

#### 4. Webb-Hinweis
Wortlaut: „Das Webb-Teleskop ist ein riesiges Fernrohr. Was kann man mit einem Fernrohr nachts am Himmel anschauen?“
- **Urteil:** stimmt.
- **„Riesig“:** NASA (https://science.nasa.gov/mission/webb/): „the largest, most powerful and most complex telescope ever launched into space“.
- **„Fernrohr“:** DWDS führt Teleskop und Fernrohr zusammen, mit „Spiegelfernrohr“ als Unterbegriff (https://www.dwds.de/wb/Teleskop, https://www.dwds.de/wb/Fernrohr). Dass Webb Licht sieht, das wir nicht sehen, erklärt die Karte selbst (`learning.starter`, `surprise`).
- **„Nachts“:** Das bezieht sich auf ein Fernrohr allgemein. Es behauptet nicht, dass Webb nur nachts arbeitet; keine Fehlvorstellung.
- **Pflichtsätze, von Hand nachgesehen:**
  - Er hat 104 Zeichen.
  - Er nennt die richtige Antwort nicht wörtlich.
  - Er teilt keinen Stamm mit „Brücke“, „bauen“, „Tiergeräusche“ oder „hören“.

#### 5. Mauer-Hinweis
Wortlaut: „Erst wurde die Mauer gebaut. 28 Jahre später gingen die Durchgänge auf. Welche Zahl liegt am nächsten an heute?“
- **Urteil:** stimmt.
- **Beleg:** Stiftung Berliner Mauer, Kartenquelle (https://www.stiftung-berliner-mauer.de/de/themen/die-berliner-mauer):
  - „Am 13. August 1961 begann die SED die Grenzen rings um West-Berlin zunächst mit Stacheldraht und wenige Tage später mit Mauern endgültig abzuriegeln.“
  - „… fiel die Berliner Mauer am 9. November 1989 unter dem Ansturm der Menschenmassen.“
- **Nachgerechnet:** 13.08.1961 bis 09.11.1989 sind 28,24 Jahre. „28 Jahre später“ stimmt.
- **Weitere Punkte:**
  - Von den Antworten 1989, 1961 und 1903 liegt 1989 am nächsten an heute.
  - „Durchgänge“ passt zu `learning.starter`.
  - Kein Widerspruch zur caption („erst kurz vor Weihnachten“ gilt nur für das Brandenburger Tor).
  - Der Hinweis hat 111 Zeichen.

#### 6. Web-Hinweis
Wortlaut: „Erst gab es die Straßen, dann fuhren Busse darauf. Beim Internet und beim Web war es auch so. Was war zuerst da?“
- **Urteil:** stimmt. Der Vergleich ist fachlich richtig: Das Internet ist älter, und das Web läuft darüber.
- **Beleg:**
  - CERN, Kartenquelle (https://home.cern/internet-prehistory-cern/): „by 1989 CERN's internet facility was ready to become the medium within which Tim Berners-Lee could create the World Wide Web“.
  - CERN, Kartenquelle (https://home.cern/science/computing/the-birth-of-the-web/short-history-web/): „the WWW accounted for 1% of internet traffic … (the rest was remote access, e-mail and file transfer)“.
- **Warum das Bild trägt:**
  - Wie Busse fährt das Web als eines von mehreren Dingen über das Netz. Das passt zum `more`-Satz der Karte („E-Mail ist ein anderer Internetdienst“).
  - Straßen und Busse sind sichtbar verschieden. Das stützt auch den `surprise` („nicht dasselbe“) gegen die Falle „Beides ist genau dasselbe“.
- **Länge:** 112 Zeichen.
- **Zur Kenntnis:** „Internet“ steht auch in der Falle „Das Internet braucht Papierseiten“. Das Wort steht aber schon in der Frage, ist also kein neuer Stamm und lockt nicht.

#### 7. „Was ist neu?“: „Schon 16 Karten der Zeitreise haben Bilder, vom Steinwerkzeug bis zum Weltraumteleskop. …“

**„16“**
- **Urteil:** falsch. Es werden **17**.
- **Gezählt** in `app/world-catalog.json` (Feld `image` bei `category: "history"`, 34 Karten) und `public/world/history/`:
  - Heute haben **9** Geschichtskarten ein Bild.
  - Die 8 aus Z1: stone_tools, writing, pyramids, paper, printing, flight, apollo11, timbuktu.
  - Dazu **history-fire** (`neolithic-fire-kit`), schon seit spätestens 01.12.2026 (`git log -S`, Commit 3084cec4), also vor Z1.
  - Z1 hat nur 8 gezählt; so steht es in `app/kern/neuigkeiten.ts`: „Acht Karten der Zeitreise haben jetzt Bilder“.
- Die acht Z2-Karten (ww2, un, berlin_wall_fall, iss, webb, web, zero, compass) haben heute alle `image: null`. Also 9 + 8 = 17, wenn alle acht eingebaut werden. Das ist genau die Hälfte der 34 Zeitreise-Karten.

**„vom Steinwerkzeug bis zum Weltraumteleskop“**
- **Urteil:** stimmt mit Einschränkung.
- Das Steinwerkzeug ist belegt: Das Bild `olduvai-chopper-bm` (Z1) gehört zu `history-stone_tools`, Jahr −3 300 000, die älteste Karte mit Bild.
- Webb ist mit 2022 die jüngste Karte mit Bild; `history-september11` (2001) hat keins.
- **Einschränkung:** Das Webb-Bild zeigt nicht das Teleskop, sondern ein Bild *vom* Teleskop, den Nebel. Ein Kind sucht womöglich ein Foto des Teleskops. Als Spanne der Themen ist der Satz aber richtig.

**Satz 2 (Orangen):** stimmt (siehe meinen Bericht aus Runde 1, NASA Expedition 1).

**Vorschlag:** „Schon 17 Karten der Zeitreise haben Bilder, vom Steinwerkzeug bis zum Bild aus dem Weltraumteleskop. Auf dem Bild von der Raumstation ISS schweben sogar drei Orangen.“ Wenn der Text kurz bleiben soll, reicht „Schon 17 Karten …“ mit dem alten Rest. Fällt eine Z2-Karte beim Einbau weg (etwa Null oder Kompass), wird die Zahl kleiner.

#### 8. ISS und Mauer
- **ISS caption** „Die ersten Bewohner der Raumstation ISS, einige Wochen nach ihrem Einzug. Vor ihnen schweben drei Orangen.“
  - **Urteil:** stimmt. „Einige Wochen“ ist mein Vorschlag aus Runde 1. Vom Einzug am 02.11.2000 bis zum Foto am 04.12.2000 sind es 32 Tage; das Datum steht nur auf Commons.
  - „Raumstation“ kam von der Kinder-Redaktion und ist fachlich richtig.
- **Mauer caption** „Das Brandenburger Tor im Dezember. Genau hier gab es erst kurz vor Weihnachten einen Durchgang durch die Mauer.“
  - **Urteil:** stimmt. Der Wortlaut ist mein Vorschlag aus Runde 1.
  - Beleg: Bundesregierung, „Am 22. Dezember 1989 … öffnet Kohl gemeinsam mit Modrow den neuen Grenzübergang Brandenburger Tor“ (https://www.bundesregierung.de/breg-de/themen/deutsche-einheit/brandenburger-tor-endlich-wieder-offen-403832).

#### Pflichtsätze (nur Geändertes)
- **Quellen:** Jede geprüfte Aussage hat oben eine Quelle.
- **Hinweise:** Alle drei haben 104 bis 112 Zeichen, nennen die richtige Antwort nicht wörtlich und locken zu keiner Falle (von Hand gelesen, Tests nicht gelaufen).
- **Verbindungssätze:** keine geändert.
- **Tierkarten:** keine, also nichts zu `animal-inquiries.json`.
- **IDs:** Keine geändert. `zeitreise-bilder` bleibt.
- **Fachwörter für die `kinder-redaktion`:**
  - „Fernrohr“ für ein Gerät, durch das man nicht hindurchschaut. Die Karte erklärt das selbst.
  - „Hauptsitz“, falls dieser Vorschlag genommen wird.

#### Quellenlage
- **Gut:** Die Kartenquellen tragen die geänderten Aussagen selbst: un.org (Visitors Services, History), Stiftung Berliner Mauer und beide CERN-Seiten. Für „fast alle“ und die weiteren Sitze kommt die bpb dazu. Bei Webb tragen ESA und NASA die Aussagen.
- **Schwach:** Die Zeitform beim Webb-Stern. ESA weic2207 und weic2207a widersprechen sich, darum das Perfekt.

#### Nicht geprüft
- **Liste der UN-Beobachter auf un.org:** Die Seite lädt sie per JavaScript; curl sah nur den Rahmen. Die zwei Beobachterstaaten stützen sich auf den Satz „two Permanent Observers“ (un.org) und die bpb-FAQ.
- **Tests `challenge`, `bildtext-hinweise` und `koederFunde`:** nicht laufen lassen, nur von Hand gegen die Antworten gelesen. Ich ändere nichts, und die Texte stehen noch nicht in den Dateien.
- **Zählung „17“:** gilt für den heutigen Stand von `test-live` im Hauptordner (Commit fef6c3ab). Nicht geprüft ist, ob ein anderer offener Zweig weitere Geschichtsbilder bringt.

#### Ideen
1. **In „Was ist neu?“ den Zuwachs nennen statt die Gesamtzahl,** oder die Gesamtzahl beim Einbau per Skript aus `world-catalog.json` zählen (`category === "history" && image`).
   - **Nutzen:** Eine falsche Zahl in „Was ist neu?“ lesen Kinder und Eltern als Tatsache. Ein Zuwachs („acht weitere“) bleibt wahr, egal wie viele Bilder es vorher gab.
   - **Anlass:** In Z2 wurden Paketgrößen zusammengezählt (8 + 8), das ältere Feuer-Bild fehlte.
2. **UNO-Karte, Satz für Große (`more` oder Profi):** „Die UNO hat noch weitere große Häuser, zum Beispiel in Genf und in Wien.“
   - **Nutzen:** Er erklärt, warum „ihr wichtigstes Haus“ in New York steht. Kinder aus dem deutschsprachigen Raum finden damit einen Ort in ihrer Nähe.
   - **Beleg:** bpb-FAQ (Link oben): „Sitze in Genf, Nairobi und Wien“.

#### Für meine Anleitung
1. **Zahlen in „Was ist neu?“ und PR-Texten zu „Karten mit Bild“** gegen die Daten zählen (Feld `image` in `app/world-catalog.json`, Bildordner unter `public/world/`), nicht gegen die Paketgrößen der Entwürfe. Ältere Bilder außerhalb der Pakete zählen mit. Anlass: Feuer-Karte, Z2, „16“ statt 17.
2. **Zeitform bei Himmelsobjekten:** Die Pressemeldung und alle Bildseiten derselben Behörde lesen (ESA weic2207 gegen weic2207a). Widersprechen sie sich bei „tut es noch“ und „tat es früher“, im Kindertext das Perfekt nehmen. Anlass: „bläst“ beim Webb-Stern, Z2.

## Entscheidung (Claude, 14.12.2026)

Grundlage sind die vier Berichte oben (Stufen, Kinder, Fakten, Design). Es gilt: Richtig geht vor einfach. Was Kinder- und Fakten-Prüfung beide anders wollten, ist zusammengeführt. Eingebaut wird im PR „Z2“; vorher prüft nur der Helfer nach, dessen Fach eine Änderung berührt (Abschnitt „Nachprüfung“).

| Text | Fakten | Kinder | Stufen | Design | Entscheidung und Grund |
|---|---|---|---|---|---|
| ww2 caption | stimmt, „jedes Jahr“ belegt (IPN, Polskie Radio) | „Hinten“ doppeldeutig, „Westerplatte“ als Ortsname einführen, „Küste von Polen“ | bleibt | Denkmal 32 × 77 px, gut zu finden; Fokus 30 % 30 % bleibt | **Fassung der Kinder-Redaktion:** „Oben auf dem Hügel siehst du ein hohes Denkmal aus Stein. Der Ort heißt Westerplatte und liegt an der Küste von Polen. Dort erinnern Menschen jedes Jahr am 1. September an den Kriegsbeginn.“ Inhalt gleich, nur eindeutiger. |
| ww2 alt_de | stimmt | passt | – | – | bleibt |
| un caption | 193 belegt (un.org), New York belegt | „UNO“ kennen Kinder als Kartenspiel; Vergleich zur Zahl | bleibt | Fokus 50 % 50 % bleibt | **Fassung der Kinder-Redaktion:** „Diese Flaggen wehen in New York vor dem Haus der Vereinten Nationen. Heute gehören 193 Länder dazu, fast alle der Welt.“ „Fast alle der Welt“ geht zur Nachprüfung an die Fakten. |
| un alt_de | stimmt | passt | – | Gebäuderand fehlt am Handy, Alt-Text darf das ganze Bild beschreiben | bleibt |
| un Zeile „Wo?“ (Idee 4 der Kinder) | Sitz in New York belegt (UN at a glance) | „Gründungskonferenz … internationale Organisation“ ist Fachsprache | – | – | **Übernommen:** „Gegründet in San Francisco, USA. Ihr Haus steht heute in New York.“ So passen Foto und Zeile zusammen. Der Ort auf dem Globus bleibt San Francisco. |
| Mauer caption | **Fund:** Das Foto ist laut Original-Bildtext des DoD wohl nach dem 22.12.1989 entstanden, „drei Wochen nach der Öffnung“ ist nicht belegt | „Öffnung“ und „erst kurz vor Weihnachten“ widersprechen sich für Kinder | bleibt | Quadriga in der Kachel um 3 px angeschnitten | **Fassung der Fakten-Prüfung:** „Das Brandenburger Tor im Dezember. Genau hier gab es erst kurz vor Weihnachten einen Durchgang durch die Mauer.“ Ohne Wochenzahl ist der Widerspruch weg. **Fokus 50 % 40 %.** Kein Datum 01.12. in Nachweis und `transformations_de`. |
| Mauer alt_de | „warten“ ist Deutung | passt | – | – | „Auch dort stehen viele Menschen.“ statt „warten“ |
| Mauer-Hinweis (`:mini`, alter Stand) | – | Vorschlag „Lies ‚Kurz erklärt‘ …“ | veraltet (warnt vor 1990, das keine Antwort ist); Vorschlag mit „28 Jahre“ | – | **Fassung der Stufen-Prüfung**, mit „Durchgänge“ wie in „Ganz einfach“: „Erst wurde die Mauer gebaut. 28 Jahre später gingen die Durchgänge auf. Welche Zahl liegt am nächsten an heute?“ Der Hinweis der Kinder-Redaktion schickt zu dem Satz, in dem die Antwort steht; dieser lässt einen Denkschritt. „28 Jahre“ (13.08.1961 bis 09.11.1989) und die Frage „am nächsten an heute“ gehen zur Nachprüfung (Fakten, Kinder). |
| ISS caption | stimmt; Datum 04.12.2000 nur aus dem NASA-Text auf Commons | „ISS“ ohne „Raumstation“ lockt zu „Ein Land auf der Erde“ | bleibt; Antwort steht fast im Titel (alter Stand) | Orangen 18 bis 20 px | **Beides:** „Die ersten Bewohner der Raumstation ISS, einige Wochen nach ihrem Einzug. Vor ihnen schweben drei Orangen.“ „Einige Wochen“ trägt jede Quelle; „etwa einen Monat“ hinge allein am Datum auf Commons. **Fokus 50 % 30 %.** |
| ISS alt_de | Namen und Reihenfolge belegt (NASA) | „Overalls“ englisch; Orangen hängen eher über den Händen | – | – | „Zwei tragen blaue Anzüge, einer ein dunkles T-Shirt.“ und „Über ihren Händen hängen Orangen frei in der Luft.“ (am Bild nachgesehen) |
| Webb caption | „alter Stern“ unscharf; Kinder halten sonst den hellen Stern für den Bläser | „über Tausende Jahre“ doppeldeutig | bleibt | Fokus 50 % 50 % bleibt | **Zusammengeführt:** „Diese riesige Wolke aus Gas und Staub heißt Südlicher Ringnebel. Ein Stern am Ende seines Lebens bläst sie ins All. Es ist nicht der helle Stern in der Mitte, sondern sein schwacher Nachbar.“ Die Zeitangabe fällt weg, damit kein Satz zu lang wird. Geht zur Nachprüfung an Kinder und Fakten. |
| Webb alt_de | stimmt („Lichtpunkte“, nicht „Sterne“) | passt | – | – | bleibt |
| Webb Label „Teleskopbild“ | fachlich richtig | passt | – | Schild auf dunklem Himmel, 13,9 : 1 | **übernommen** (Einbau in `LABEL_IM_BESTAND`, `KENNWOERTER`, `foto-kennwoerter.json`) |
| Webb-Hinweis (`:mini`, passte nie) | „sehr groß“ gilt nicht für jedes Teleskop | Entwurf kindgerecht | „nachts“ ergänzen (sonst Vögel) | – | **Zusammengeführt:** „Das Webb-Teleskop ist ein riesiges Fernrohr. Was kann man mit einem Fernrohr nachts am Himmel anschauen?“ (104 Zeichen). `koederFunde` läuft beim Einbau. |
| Web caption | stimmt (CERN) | „Der Zettel“ nicht eingeführt | bleibt | Zettel 38 × 23 px, gut zu finden; `contain` bleibt | **Fassung der Kinder-Redaktion:** „Auf diesem Computer war die erste Webseite der Welt gespeichert. Der weiße Zettel warnt auf Englisch: Nicht ausschalten!“ |
| Web `transformations_de_zusatz` | Wortlaut stimmt; die Bearbeitung von 2006 steckt nicht in der heutigen Datei | – | – | – | Wortlaut bleibt; als Beleg im Einbau-Vorschlag die Bearbeitungen vom 30.05.2010 und 10.11.2022 nennen |
| Web-Hinweis (`:mini`, alter Stand) | – | abstrakt („Verkehrsnetz“, „Dienst“) | einziger Köder-Treffer; Vorschlag mit Straßen und Bussen | – | **Fassung der Stufen-Prüfung:** „Erst gab es die Straßen, dann fuhren Busse darauf. Beim Internet und beim Web war es auch so. Was war zuerst da?“ Danach Zeile 31 aus `tests/fixtures/hinweis-koeder-bestand.json` streichen, `BESTAND_HOECHSTENS` auf 99. Geht zur Nachprüfung an die Kinder-Redaktion. |
| Null caption | alles belegt (Hoernle, Bodleian) | passt; Ersatz löst auch die Hoernle-Lesart | bleibt | Punkt am Handy 4,4 px, Ersatz nehmen; Idee: Streifen zweizeilig zuschneiden | **Zuerst den zweizeiligen Zuschnitt versuchen** (Idee 1 des Design-Berichts; gemeinfrei, Bearbeitung in `transformations_de`). Trägt der neue Kopf den Punkt dann gut sichtbar (Screenshot 320 und 390 px), bleibt der Satz „Die Null war darin ein dicker Punkt.“ Sonst der Ersatz: „So schrieb man Zahlen in einem uralten Rechenbuch auf Birkenrinde. Ein Forscher hat die Zeichen vor langer Zeit abgedruckt.“ |
| Null Darstellung | – | – | – | `focus: "100% 50%"` für die Kachel | übernommen, wenn das Einbau-Skript `focus` mit `contain` erlaubt; beim zweizeiligen Bild neu rechnen |
| Kompass caption | alles belegt (RMG); Ersatz „knapp 9 Zentimeter“ belegt (89 mm) | „steht für“ abstrakt | bleibt | rotes Zeichen am Handy nicht zu erkennen (Striche unter 1 px) | **Ersatz:** „Ein Schiffskompass aus China, über 250 Jahre alt. Er ist nur knapp 9 Zentimeter breit.“ Dass Rot hier Süden bedeutet, kommt als Kandidat in „Experte ehrlich machen“ (Stufen-Bericht, Abschnitt 4). |
| Kompass alt_de | „helle Schriftzeichen“ widerspricht dem Museumstext | „Dose“ statt „Kasten“ | – | – | **Zusammengeführt:** „Eine runde Dose aus Holz hat einen dunklen Ring mit Schriftzeichen.“ Rest bleibt. |
| Kompass Darstellung | – | – | – | `contain`; mit neuem Kopf `cover` 38 % 60 % möglich | entscheidet sich mit dem neuen Bildkopf am Screenshot |
| „Was ist neu?“ | Gegenwart „schweben“ klingt nach heute | ein gemeinsamer Eintrag statt zwei; „bis zur ISS“ ist als Zeitspanne falsch | – | Orangen am Handy einlösbar | **Ein Eintrag:** `zeitreise-bilder` bleibt (ID, Titel), neuer Text: „Schon 16 Karten der Zeitreise haben Bilder, vom Steinwerkzeug bis zum Weltraumteleskop. Auf dem Bild von der Raumstation ISS schweben sogar drei Orangen.“ (153 Zeichen, 12 und 11 Wörter). „16“ nur, wenn alle acht eingebaut werden. Datum auf den Tag des Einbaus. |
| ww2 ohne Hinweis | – | – | alle 6 `sensitive`-Karten ohne Hinweis, einheitlich | – | bleibt so |

### Nachprüfung (nur Geändertes)

- **`fakten-pruefer`:** UNO „fast alle der Welt“ und Zeile „Wo?“; Webb caption (Satz 2 und 3) und Webb-Hinweis; Mauer-Hinweis („28 Jahre“); Web-Hinweis (Bild mit Straßen und Bussen); „Was ist neu?“ („16 Karten“, „vom Steinwerkzeug bis zum Weltraumteleskop“).
- **`kinder-redaktion`:** Mauer caption (Fassung der Fakten); Webb caption; Webb-, Mauer- und Web-Hinweis; Null- und Kompass-Ersatz; „Was ist neu?“.
- **`stufen-pruefer`:** Webb- und Mauer-Hinweis in der zusammengeführten Fassung; UNO caption („Vereinte Nationen“) gegen die Fallen.

Höchstens zwei Runden; danach entscheidet Claude und trägt den offenen Punkt hier ein.

### Entscheidung nach Runde 2 (Claude, 14.12.2026)

Grundlage sind die drei Berichte der Nachprüfung (Abschnitt „Nachprüfung Runde 2“). Damit sind beide Runden durch. Was danach noch offen ist, steht unten unter „Offen“.

| Text | Fakten | Kinder | Stufen | Endfassung und Grund |
|---|---|---|---|---|
| UNO caption | stimmt („fast alle“, bpb; 193, un.org) | passt | passt | bleibt: „Diese Flaggen wehen in New York vor dem Haus der Vereinten Nationen. Heute gehören 193 Länder dazu, fast alle der Welt.“ |
| UNO Zeile „Wo?“ | „Ihr Haus“ klingt nach dem einzigen; „wichtigstes Haus“ | „Ihr“ am Satzanfang meiden: „Heute steht ihr Haus …“ | passt | **Beides:** „Gegründet in San Francisco, USA. Heute steht ihr wichtigstes Haus in New York.“ |
| Mauer caption | stimmt (Bundesregierung, 22.12.1989) | „erst“ wird als „zuerst“ gelesen; Satz „An anderen Stellen war die Mauer schon offen.“ | – | **Fassung der Kinder-Redaktion:** „Das Brandenburger Tor im Dezember. An anderen Stellen war die Mauer schon offen. Hier gab es erst kurz vor Weihnachten einen Durchgang.“ Der neue Satz steht inhaltlich schon in „Ganz einfach“ derselben Karte (Durchgänge am 9. November 1989, Kartenquelle Stiftung Berliner Mauer); der Gegensatz macht „erst“ eindeutig. |
| Mauer-Hinweis | stimmt (28,24 Jahre) | „am nächsten an heute“ zu abstrakt; „Zuerst“ statt „Erst“ | passt als Grenzfall; Denkschritt „größer heißt später“ | **Fassung der Kinder-Redaktion:** „Zuerst wurde die Mauer gebaut. 28 Jahre später gingen die Durchgänge auf. Was später war, hat hier die größere Jahreszahl.“ Sie bringt die Zeitstrahl-Regel ausdrücklich bei; das Kind vergleicht danach selbst drei vierstellige Zahlen. Die Antwort steht ohnehin in „Ganz einfach“. Das Rechnen (1989 − 28) kommt als Experten-Frage in „Experte ehrlich machen“ (Stufen, Idee 2). |
| Webb caption | „bläst“ nicht eindeutig belegt, Perfekt; „schwach“ gilt für dieses Bild | Satz 3 teilen, „schwach“ heißt sonst „kraftlos“ | passt | **Zusammengeführt:** „Diese riesige Wolke aus Gas und Staub heißt Südlicher Ringnebel. Ein Stern am Ende seines Lebens hat sie ins All geblasen. Das ist aber nicht der helle Stern in der Mitte. Es ist sein Nachbar, der hier nur schwach leuchtet.“ „hier“ bindet „schwach“ an dieses Bild (NIRCam). |
| Webb-Hinweis | stimmt | passt | passt | bleibt: „Das Webb-Teleskop ist ein riesiges Fernrohr. Was kann man mit einem Fernrohr nachts am Himmel anschauen?“ |
| Web-Hinweis | stimmt | Kind muss Straße und Bus selbst zuordnen; „auch so“ klingt nach „gleich“ (Falle) | passt; Restrisiko „Internet“ allein; Fassung mit Zuordnung wahlweise | **Fassung der Kinder-Redaktion:** „Erst gab es die Straßen, dann fuhren Busse darauf. Das Internet ist wie die Straßen, das Web wie die Busse. Was war zuerst da?“ Sie schließt beide Restrisiken (Stufen und Kinder) und bringt das richtige Bild bei; die Antwort „Das Web nutzt das ältere Internet“ steht nicht wörtlich darin. `koederFunde` läuft beim Einbau. |
| Web caption und alt_de (Stufen, nebenbei) | CERN: „hand-written label in red ink“ | – | „Zettel“ neben „Webseite“ klingt nach der Falle „Papierseiten“ | **„Schild“ statt „Zettel“:** „Auf diesem Computer war die erste Webseite der Welt gespeichert. Das weiße Schild warnt auf Englisch: Nicht ausschalten!“; alt_de „… klebt ein weißes Schild mit roter Schrift.“ „label“ heißt Schild; „Aufkleber“ ist nicht belegt. |
| ISS caption | stimmt | passt | passt | bleibt |
| ISS alt_de | – | Komma-Doppelsatz teilen | – | „Zwei tragen blaue Anzüge. Einer trägt ein dunkles T-Shirt.“ |
| Null-Ersatz | – | Satz 2: „Viel später hat ein Forscher die Zeichen abgedruckt.“ | – | übernommen (nur wenn der zweizeilige Zuschnitt den Punkt nicht trägt) |
| Kompass-Ersatz | – | passt | passt | bleibt |
| „Was ist neu?“ | **Fund:** 17 statt 16 (Feuer-Bild seit 01.12.2026) | „Foto aus der Raumstation“ | – | „Schon 17 Karten der Zeitreise haben Bilder, vom Steinwerkzeug bis zum Weltraumteleskop. Auf dem Foto aus der Raumstation ISS schweben sogar drei Orangen.“ **Die Zahl zählt der Einbau aus `app/world-catalog.json`** (`category === "history" && image`), nicht aus Paketgrößen; fällt Null oder Kompass weg, wird sie kleiner. |

### Offen

- **Webb caption ist mit 223 Zeichen die längste Bildunterschrift** (bisher 174, Ibn Sina). Beim Einbau mit dem neuen Bildkopf am Screenshot in 320 px prüfen. Ist sie dort zu lang, fällt in Satz 1 „riesige“ weg und Satz 3 wird „Das ist nicht der helle Stern in der Mitte.“
- **Neue Texte nach Runde 2** gehen in die Textrunde Z3/Z4 (Kinder und Fakten), nicht in Z2 (BACKLOG, Paket Z2):
  - der UNO-Hinweis der Stufen-Prüfung („In der UNO sitzen Länder aus der ganzen Welt an einem Tisch …“);
  - der Satz für Große zu Genf und Wien (Fakten, Idee 2).

## Was daraus wurde, Runde 2 (Claude, 15.12.2026)

Gezählt über die ganze Datei, nach den Nummern 1 bis 8 oben: Kinder Runde 2 hat Idee 9 und „Für meine Anleitung“ 9 und 10, Stufen Runde 2 hat Ideen 10 und 11 und „Für meine Anleitung“ 11 und 12, Fakten Runde 2 hat Ideen 12 und 13 und „Für meine Anleitung“ 13 und 14.

| Vorschlag | Entscheidung |
|---|---|
| Idee 9 (Faktenzeilen über die Lebensspanne bei Blauwal und Suppenschildkröte) | übernommen in `BACKLOG.md` beim Paket Z2: „Blauwale werden wohl 80 bis 90 Jahre alt.“ |
| Für meine Anleitung 9 und 10 (zwei Lesarten von „erst“; Anrede am Satzanfang) | übernommen in `.claude/agents/kinder-redaktion.md`: „nicht vor“, „klingt nach Anrede“ |
| Idee 10 (Zahlen-Köder im Hinweis) | übernommen in `BACKLOG.md` beim Paket Z2: „Zahlen-Köder-Prüfung“ |
| Idee 11 (Experten-Frage zur Mauer, rechnen) | übernommen in `BACKLOG.md`, Paket „Experte ehrlich machen“: „Wann wurde sie gebaut?“ |
| Für meine Anleitung 11 (Prüffunktionen aus Testdateien messen) | übernommen in `.claude/agents/stufen-pruefer.md`: „ein Import der Testdatei startete ihre Tests“ |
| Für meine Anleitung 12 (eigene Hinweis-Vorschläge nach Sinn gegen jede Falle) | übernommen in `.claude/agents/stufen-pruefer.md`: „auch nach Sinn“ |
| Idee 12 (Zahlen in „Was ist neu?“ aus den Daten zählen) | übernommen in `.claude/skills/textrunde/SKILL.md`, Schritt 7: „zählt der Einbau aus den Daten“ |
| Idee 13 (Satz für Große: weitere Häuser der UNO) | übernommen in `BACKLOG.md` für die Textrunde Z3/Z4: „Genf und Wien“ |
| Für meine Anleitung 13 und 14 (Bilder-Zahlen gegen die Daten; Zeitform bei Himmelsobjekten) | übernommen in `.claude/agents/fakten-pruefer.md`: „nicht aus den Paketgrößen“, „im Kindertext das Perfekt“ |
