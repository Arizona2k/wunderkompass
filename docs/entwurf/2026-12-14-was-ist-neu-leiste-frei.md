# „Was ist neu?“: Eintrag „leiste-frei“ (PR #155, 14.12.2026)

Prüfung durch die `kinder-redaktion` am 14.12.2026 (opus / high), Entscheidung durch Claude. Anlass: Die Schlussprüfung von PR #155 nannte den Eintrag ungeprüft ([Bericht](2026-12-14-leiste-schlusspruefung.md)).

Entwurf: Titel „Unten ist wieder Platz“, Text „Auf Handys mit runden Ecken stehen die Wörter der Leiste jetzt frei. Beim Vorlesen bleibt die Leiste zu sehen.“

Der Bericht folgt wörtlich.

### Gesamteindruck
Note: **geht so**. Der zweite Satz ist gut, denn er sagt, was ein Kind merkt. Der Titel und der erste Satz bleiben aber zu ungenau. „Platz“ und „frei stehen“ sagen nicht, was vorher schlecht war. Außerdem steht „Platz“ schon in einem anderen Titel, der oben gleich daneben steht. Unten folgt ein fertiger Gegenvorschlag; er ist kürzer als der Entwurf.

### Befunde
1. **Titel „Unten ist wieder Platz“: doppelt neben einem anderen Titel und mehrdeutig.** Durch den neuen Eintrag stehen oben diese sechs Einträge (nachgezählt mit `aufteilen`, `OBEN_HOECHSTENS = 6`): leiste-frei, memory-namen, kompass-marke, nichts-springt, zurueck-im-spiel und pflanzenfresser-profi. Damit stehen „Unten ist wieder Platz“ und „Alles bleibt an seinem Platz“ nebeneinander, mit „Platz“ in zwei verschiedenen Bedeutungen. Ein Kind kann „Unten ist Platz“ auch als „unten ist jetzt eine leere Fläche“ lesen. Außerdem behauptet „wieder“, dass es früher schon einmal gut war. Aus dem Hintergrund geht das nicht hervor (siehe „Unsicher“).
   Vorschlag: **„Die Leiste unten passt aufs Handy“** (33 Zeichen). Das Wort „Leiste“ kommt dann schon im Titel vor und ist durch „unten“ verortet.

2. **Satz 1 „…stehen die Wörter der Leiste jetzt frei.“: „frei stehen“ ist ein abstraktes Bild.** Das Kind hat gesehen, dass „Start“ und „Buch“ angeschnitten waren. Genau das ist auf „Was ist neu?“ selbst zu sehen, weil die Leiste dort am Handy unten mit allen sechs Wörtern steht (`Kopfzeile` in `app/earth-explorer.tsx`; auf dieser Seite ist nur kein Bereich hervorgehoben). Das Beispiel hält also Punkt 10 meiner Anleitung ein. „Runde Ecken“ ist gut, denn Kind und Eltern sehen sie am eigenen Gerät. 12 Wörter sind gerade an der Grenze.
   Vorschlag: **„Runde Handy-Ecken schneiden „Start“ und „Buch“ nicht mehr ab.“** (9 Wörter, aktiv, mit einem Beispiel zum Nachschauen). Den Home-Balken lasse ich bewusst weg: Das ist ein Fachwort, und der Strich hat keinen Namen, den Kinder kennen.

3. **Satz 2 „Beim Vorlesen bleibt die Leiste zu sehen.“: bleibt so.** 7 Wörter, keine Technik, und er sagt, was das Kind merkt. Er stimmt auch am Rechner, wo sich nichts geändert hat und die Leiste ohnehin zu sehen war. Kein Eintrag unter „Früher“ verspricht das schon („suchen-zuhoeren“ betrifft nur die Stimme, „neue-leiste“ nur die Leiste als solche).

4. **Zweimal „ganz“ vermeiden:** „Start und Buch ganz lesbar“ läge nahe, aber direkt darunter steht „Memory: Namen ganz lesbar“. Darum „abschneiden“, ein Wort, das Kinder von Bildern und Fotos kennen.

5. **Absolute Wörter:** Der Vorschlag sagt nur „nicht mehr“ über zwei genannte Wörter, nicht „nichts“ oder „alle“. Die Messung sollte trotzdem belegen, dass „Start“ und „Buch“ hochkant und quer bei 320 bis 430 px frei sind. Laut `fehler-nicht-wiederholen.md` Zeile 73 misst `schutzraender` in `kern-huelle` die Ränder hochkant und quer. Ob dort die Wörter selbst geprüft werden, habe ich nicht nachgesehen.

**Fertige Zeile:**
```ts
{id: 'leiste-frei', datum: '2026-12-14', symbol: 'kompass', titel: 'Die Leiste unten passt aufs Handy', text: 'Runde Handy-Ecken schneiden „Start“ und „Buch“ nicht mehr ab. Beim Vorlesen bleibt die Leiste zu sehen.'},
```
Von Hand gezählt: Titel 33 Zeichen, Text 104 Zeichen (Entwurf 111), 2 Sätze mit 9 und 7 Wörtern. Die Endung `.“` gibt es im Text nicht, der Satzzähler aus dem Test zählt also richtig. Das Symbol `kompass` (Strichzeichen `Compass`) passt so wie bei den anderen Einträgen zur Bedienung.

**Was nach „Früher“ rutscht:** Mit dem neuen Eintrag rutscht „Eine Schrift zum Lesenlernen“ (lese-schrift) nach „Früher“. Das ist unbedenklich.

### Vorschlag für „Mehr erfahren“
Entfällt (Eintrag in „Was ist neu?“).

### Unsicher
- **„wieder“ im alten Titel:** Ob die Wörter am iPhone vor der neuen Leiste vom 21.11. schon einmal frei standen, kann ich nicht beurteilen. Der Gegenvorschlag braucht das Wort nicht.
- **Andere Handys:** Ob die Änderung auch Android-Handys mit Gestenleiste betrifft, habe ich nicht geprüft. „Runde Handy-Ecken“ ist in beiden Fällen nicht falsch.
- **Vorlese-Leiste:** Ob sie (`speech-player`, „Vorlesen läuft“ und „Vorlesen stoppen“) auch quer über der Leiste liegt, habe ich nicht gemessen.

### Ideen
1. **Technikwörter in „Was ist neu?“ automatisch sperren:** „Home-Balken“, „Safe-Area“ oder „Overlay“ lägen bei Einträgen zur Bedienung nahe. Die Idee des `karten-autor` vom 02.12. (Liste verbotener Wörter in `tests/neuigkeiten.test.mjs`) liegt in der Ideen-Sammlung. Dieser Eintrag ist ein weiterer Anlass, sie umzusetzen.
2. keine weitere.

### Für meine Anleitung
1. Abschnitt „Was ist neu?“: Auch die oben nebeneinander stehenden **Titel** gegeneinander auf gleiche Schlüsselwörter in anderer Bedeutung lesen („Platz“ gegen „Platz“, „ganz“ gegen „ganz“), nicht nur die Aussagen. Anlass: dieser Eintrag, 14.12.2026.
2. Punkt 10: Bei Einträgen über die Leiste steht fest, dass sie am Handy auf „Was ist neu?“ zu sehen ist (in `Kopfzeile` immer gerendert, nur ohne hervorgehobenen Bereich). Ihre Wörter (`BEREICHE` in `app/kern/bereiche.ts`) taugen dort also als Beispiel zum Hinschauen.

Gelesene Dateien: /home/user/wunderkompass/app/kern/neuigkeiten.ts, /home/user/wunderkompass/app/kern/neuigkeiten-ansicht.tsx, /home/user/wunderkompass/app/kern/bereiche.ts, /home/user/wunderkompass/app/earth-explorer.tsx (Zeilen 331–406), /home/user/wunderkompass/docs/fehler-nicht-wiederholen.md (ganz), /home/user/wunderkompass/docs/entwurf/2026-12-14-was-ist-neu-kompass-marke.md, /home/user/wunderkompass/docs/entwurf/2026-12-02-was-ist-neu-zurueck-im-spiel.md.

## Was daraus wurde

- Befunde 1 bis 4 und die fertige Zeile: übernommen in `app/kern/neuigkeiten.ts`: „Die Leiste unten passt aufs Handy“, „Runde Handy-Ecken schneiden“.
- Befund 5 und „Unsicher“: Die Schutzrand-Prüfung in `kern-huelle` misst alle sichtbaren Textkästen, auch die festen der Leiste, in vier Fällen hochkant und quer (iPhone, Android quer mit Gestenleiste 740 und 660 px), und dass die Vorlese-Leiste in jedem Fall über der Leiste liegt.
- Idee 1: steht schon im BACKLOG (Ideen-Sammlung, „Prüfung für „Was ist neu?“ schärfer“); dieser Eintrag ist nur ein weiterer Anlass.
- Idee 2: keine.
- Für meine Anleitung 1: übernommen in `.claude/agents/kinder-redaktion.md`: „auch die Titel untereinander“.
- Für meine Anleitung 2: übernommen in `.claude/agents/kinder-redaktion.md`: „taugen als Beispiel“.
