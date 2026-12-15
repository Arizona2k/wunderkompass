# Higgsfield-Aufträge zum Kopieren in einen Claude-Chat (15.12.2026)

Seit 15.12.2026, 14:52 Uhr, lehnt Higgsfield neue Bilder auf dem unbegrenzten Kontingent ab, wenn der Auftrag aus Claude Code kommt („unbegrenzte Generierungen nicht verfügbar; verfügbar in Claude chat, Claude Cowork, ChatGPT“). Mit Guthaben erzeugen wir nicht (Regel „Kostenlos“). Darum steht hier eine fertige Nachricht: Der Nutzer kopiert den Block unten in einen normalen Claude-Chat (claude.ai oder App, mit verbundenem Higgsfield) oder in Cowork. Die fertigen Bilder holt Claude Code danach über die Auftragsnummern, prüft sie (keine Schrift, keine Menschen, keine persönlichen Daten, Herkunftszeichen vorhanden) und legt sie auf `claude/bildvorrat-originale` ab. Motive und Gründe stehen in der [Ideenliste](2026-12-15-bildvorrat-ideen.md), Abschnitt 1 (Nr. 2 bis 12 und 33 bis 36). Das Abo läuft bis 17.12.2026, 23:54 Uhr deutscher Zeit.

## Nachricht zum Kopieren

```text
Bitte erzeuge mit Higgsfield diese 14 Bilder. Regeln für jedes Bild:
- Modell gpt_image_2_6, nur mit dem unbegrenzten Kontingent (use_unlim: true). Niemals Guthaben verwenden. Wird unbegrenzt abgelehnt, nicht mit Guthaben wiederholen, sondern aufhören und es mir sagen.
- Höchstens zwei Bilder gleichzeitig; ist eins fertig, gleich das nächste starten.
- Den Prompt genau so übernehmen, nichts hinzufügen.
- Am Ende eine Liste: Nummer (z. B. W33), Auftragsnummer (job_id), Zustand.

TEIL W (Seitenverhältnis 16:9, ohne Vorlagebild). Jeder Prompt = Motiv + Stil W.
Stil W: "Horizon at 60 % height, main subject in the middle half, calm edges so it can be cropped to 21:9 and 4:3. Landscape 16:9. Premium handcrafted 3D diorama illustration, tactile materials (paper, wood, brass, clay), soft studio daylight, subtle gloss, gentle depth of field. Bright warm atlas-paper background (#EDF1EA) with faint topographic contour lines. Colour palette: deep ink blue #15314A, petrol #0B6B73, forest green #2E7A55, water blue #1F6FA8, orange #D9650A only as a small accent. Sophisticated, friendly and inviting for curious children aged 5 to 10. No people, no text, no letters, no numbers, no logos, no UI."
W33: "A stone arch bridge and a suspension bridge over a river, a canal lock with a small boat in front."
W34: "Night coast with a full moon over the sea, tide line on wet sand, a small telescope."
W35: "Earth and Moon in space, both lit from the same side by a distant Sun at left."
W36: "A river valley with a cliff of visible rock layers, forest and a quiet volcano far away."

TEIL M (Seitenverhältnis 1:1, transparenter Hintergrund). Vorlagebild für jedes M-Bild: der fertige Auftrag 4d821682-09df-46ee-85d6-76e8e083c4a4 als Referenzbild (medias, value = diese job_id). Jeder Prompt = Anfang M + Pose + Stil M.
Anfang M: "The same young green sea turtle explorer as in the reference image (same face, olive-brown shell pattern, correct front flippers, toothless beak, small canvas satchel with orange tab),"
Stil M: "Full body, three-quarter view, the character fully isolated on a transparent background with only a soft contact shadow. Premium handcrafted 3D diorama illustration, tactile materials (paper, wood, brass, clay), soft studio daylight, subtle gloss. Colour palette: deep ink blue #15314A, petrol #0B6B73, forest green #2E7A55, water blue #1F6FA8, orange #D9650A only as a small accent. Friendly and inviting for curious children aged 5 to 10. No people, no text, no letters, no numbers, no logos, no UI."
M2: "looking up in wonder, beak slightly open, eyes wide."
M3: "beaming, both front flippers raised, tiny leaves swirling around it."
M4: "with a warm encouraging look, holding out a small lantern as if to say: let's look again."
M5: "holding a magnifying glass over a fern leaf."
M6: "holding an open book seen from the plain cover side, absorbed in reading."
M7: "walking along a short dashed path with its satchel, side view."
M8: "looking through small binoculars to the right."
M9: "pointing to the right with one front flipper, friendly."
M11: "thinking, one flipper at its beak, looking at a pocket compass with no markings."
M12: "asleep on a small sandbank under a thin crescent moon."
```

## Danach in Claude Code

- Liste mit Auftragsnummern hier unten eintragen (oder im Chat nennen).
- Jedes Bild: ansehen, `strings` auf private Muster, `caBX` vorhanden, SHA-256 und Größe ins README im Ordner docs/bildvorrat auf dem Branch `claude/bildvorrat-originale`.

## Was daraus wurde

(offen)
