# PR #148 „Laden ohne Sprung“: Berichte der Helfer

Stand 08.12.2026. Gekürzte Berichte, Entscheidungen jeweils unter „Was daraus wurde“.

## kinder-redaktion (Eintrag in „Was ist neu?“)

Geprüft: `app/kern/neuigkeiten.ts`, Eintrag `nichts-springt` (alter Titel „Nichts springt mehr“, alter Text „Öffnest du die Startseite oder eine Wissenskarte, rutscht nichts mehr nach unten. Jedes Bild hat seinen Platz, schon bevor es da ist.“).

- Gesamteindruck gut: kurz, warm, im Muster der anderen Einträge, kein Fachwort, Längen eingehalten.
- Befund 1: Satz 2 erklärt, wie es gebaut ist („hat seinen Platz, schon bevor es da ist“), statt zu sagen, was das Kind davon hat (es tippt nicht mehr daneben). Für 5- bis 7-Jährige ist „bevor es da ist“ abstrakt. „Jedes Bild“ ist absolut.
- Befund 2: „springt“ im Titel und „rutscht“ im Text sind zwei Bilder für denselben Vorgang. Vorschlag: Titel „Alles bleibt an seinem Platz“.
- Unsicher: Der Test misst nur die Startseite (390, 1440 px) und die Eisbär-Karte (320 px). Ob „eine Wissenskarte“ für jede Karte stimmt, braucht einen Beleg.
- Idee: `ladenOhneSprung` um eine Karte ohne Tier erweitern.
- Für meine Anleitung: (1) Bei Einträgen über eine Fehlerbehebung die Aussage gegen den Test lesen, der sie belegt; absolute Wörter brauchen diese Abdeckung. (2) Bei Einträgen über Technik sagt Satz 2, was das Kind merkt, nicht, wie es gebaut ist.

### Was daraus wurde

- Titel und Text geändert in `app/kern/neuigkeiten.ts`: „Alles bleibt an seinem Platz“ / „Auf der Startseite und den Wissenskarten rutscht nichts mehr weg, wenn die Bilder kommen. So triffst du gleich den richtigen Knopf.“ Der Zusatz „wenn die Bilder kommen“ hält die Aussage bei dem, was gemessen ist; den Schriftwechsel (25 bis 33 px am Fuß) verspricht der Text nicht.
- Beleg für „Wissenskarten“: sieben weitere Karten und drei andere Tagesentdeckungen nachgemessen, alle 0 px (Tabelle im Bericht `docs/entwurf/2026-12-08-startseite-ruhig-laden.md`, Abschnitt Test).
- Idee: kein weiterer Testfall, Grund im Bericht (Karten mit Zeichnung waren schon vorher ruhig; Porträt und Querformat laufen über dieselben Maße).
- Beide Vorschläge für die Anleitung übernommen in `.claude/agents/kinder-redaktion.md` (Punkt 10 und Muster für „Was ist neu?“).
