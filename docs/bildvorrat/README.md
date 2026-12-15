# Bildvorrat: KI-Illustrationen aus der Higgsfield-Testphase

Dieser Branch (`claude/bildvorrat-originale`) wird nie gemergt. Er hält die Originale der KI-Illustrationen für das neue Design fest, unverändert und mit dem Herkunftszeichen (C2PA) des Anbieters. Entstanden sind sie in der Testphase vom 15. bis 17.12.2026 (Entscheidung des Nutzers vom 14.12.2026, 23:58 Uhr; Stil und Maskottchen wählte Claude am 15.12.2026).

## Warum ein eigener Branch

- Das Herkunftszeichen (C2PA-Block `caBX` in der PNG-Datei, 23 bis 39 KB) darf nicht entfernt werden (Nutzungsbedingungen des Anbieters, 5.5 und 6.4). Eine Umwandlung nach WebP verliert es. Darum bleiben die Originale hier erhalten.
- Jedes Original ist rund 1,7 MB groß. Im Baum von `test-live` würden sie jeden CI-Lauf und jeden Build größer machen. Eine eigene Veröffentlichung („Release“) war geplant, ist aus den Sitzungen von Claude aber nicht erlaubt (GitHub antwortet mit 403). Darum dieser Branch.
- Auf der Seite erscheinen die Bilder nur als WebP in 320, 640 und 960 px und immer mit dem Hinweis „KI-Illustration“. Der Bildnachweis (Modell, Datum, Auftragstext, Auftragsnummer, SHA-256 und Größe des Originals) kommt mit dem Design-PR, der ein Bild zuerst benutzt.
- Keine Bilder von Kindern, keine echten Menschen. Wissenskarten behalten echte Fotos.

## Was im Herkunftszeichen steht

Geprüft an allen Dateien (zuletzt W35 und W36 am 15.12.2026): Zertifikate des Anbieters und seiner Prüfstellen, Zeitstempel und die Auftragsnummer (dazu ein Textblock `hf-job-id`). Die Kennung `019bc403-5cd7-7669-afe6-fdb17177d428`, die in jedem Bild gleich ist, steht im Signaturzertifikat, das die Prüfstelle Trufo dem Anbieter ausgestellt hat; sie gehört zum Anbieter, nicht zu einem Konto. Kein Name, keine E-Mail.

## Die Originale

| Datei | Nr. | Motiv | Modell | Auftragsnummer | Größe | Bytes | SHA-256 |
|---|---|---|---|---|---|---|---|
| `originale/A1-schildkroete.png` | A1 | Schildkröte, Grundfigur und Vorlage für alle Posen | gpt_image_2_6 | `4d821682-09df-46ee-85d6-76e8e083c4a4` | 1024 × 1024 | 1876736 | `23c6b5285b6a8fcf723478fb26e94486e7e6ee11ffe1d10551a6cc13bb0f8578` |
| `originale/Start-startbild.png` | Start | Startbild | gpt_image_2_6 | `9b912f7e-6796-4749-b819-7f399b4303c4` | 1344 × 752 | 1743398 | `d1504f4ec5b51a316804cccfbe98d15ade53ccfe857b78db71a3263c382bf510` |
| `originale/W29-tierwelt.png` | W29 | Tierwelt | gpt_image_2_6 | `0051f482-32c6-42c1-aea4-7c3196ab4c28` | 1344 × 752 | 1655689 | `ab523b6572b6faa5df0c6e7f387701aba4ad17281bdb8644b075515c21fe57bd` |
| `originale/R19-spielplatz-band.png` | R19 | Spielplatz, Band | gpt_image_2_6 | `65cfc940-ffee-4797-b71b-3462915c0bb8` | 1344 × 752 | 1653773 | `4c4ec7c3103172d02ca9ef8974587cde9a385ee220e34807a143286a2a9c4a0c` |
| `originale/M10-stempel-schildkroete.png` | M10 | Stempel-Schildkröte, freigestellt (Alpha) | gpt_image_2_6 | `ec245802-6965-4fd2-a8ce-3fd8f0ff7689` | 1024 × 1024 | 1807785 | `a11b3d61ec305552dc9f7845142328e262063cd354b52f41d4a916d924c2d174` |
| `originale/R20-forscherlabor.png` | R20 | Forscherlabor: Forschertisch mit Lupe, Glaskolben und Fundgläsern | gpt_image_2_6 | `a1dc1f44-4c32-4040-8ce0-6faa0c77f6f2` | 1344 × 752 | 1596526 | `c2ccb3e395eeebcf9f2d1d208d9c49e72fe95b3505869ed5973a9fa957a5e7b9` |
| `originale/R21-lernreisen.png` | R21 | Lernreisen: Weg mit Stationen bis zum Leuchtturm | gpt_image_2_6 | `05f2b227-a0e8-4388-89ba-b7f93e3ca9ec` | 1344 × 752 | 1402366 | `b954a999b64e97920ece2c78b0e2cc3b3892ac71b3ee72a13d219a20667d712e` |
| `originale/R22-wissensbuch.png` | R22 | Wissensbuch: aufgeschlagenes leeres Buch mit Farnblatt, Lupe, Federn und Schneckenhaus | gpt_image_2_6 | `acfeecfc-0a70-4126-85e6-5486ec3e3c12` | 1344 × 752 | 1846828 | `9c7368cbc92e4d43e635d02f140bd5b2e4433331fb438d53fb7dd7e9229358ec` |
| `originale/W30-zeitreise.png` | W30 | Zeitreise: Weg von links nach rechts an Faustkeil, Pyramide, Schriftrolle, Druckerpresse und Rakete vorbei (zweite Fassung; die erste aus Nano Banana, `73f90c19-52cd-449e-80ca-f14c019ec973`, passte nicht zum Stil und kommt nicht hierher) | gpt_image_2_6 | `34d6fff0-c24b-4ba4-b959-dffec393a471` | 1344 × 752 | 1581160 | `79e37a335fa9e7936bedaafed4e17f7e12c87e5b9123ae6d79e5c2f033e27c94` |
| `originale/W31-grosse-koepfe.png` | W31 | Große Köpfe: Forschertisch mit Messingfernrohr, Mikroskop, Feder und Tintenfass, Muscheln und Reagenzgläsern | gpt_image_2_6 | `c46820fa-37e7-47e8-adb9-50d2ea46904f` | 1344 × 752 | 1741222 | `912f30b0e4786a47e778e5e06658504f59857ed25c9f87f88983a66a437b1919` |
| `originale/W32-erfindungen.png` | W32 | Erfindungen: Werkbank mit Zahnrädern, Glühbirne, Fahrradrad, Kompass ohne Beschriftung und Papierflieger | gpt_image_2_6 | `cea5a8fe-f6bb-4ddb-bf9f-9eae1f48b7c7` | 1344 × 752 | 1595042 | `320412b7f798360bd39992913fed7f1af1ea2c75d0c4ef1580e396746e4bb3fe` |
| `originale/W33-bruecken.png` | W33 | Brücken: Steinbogenbrücke und Hängebrücke über einem Fluss, davor eine Schleuse mit kleinem Boot (Qualität „low“, 1k) | gpt_image_2_6 | `5605e9dd-6d71-4ba5-a8e7-c047b93d4e85` | 1344 × 752 | 1764017 | `bb401160ce41e1c548e157aebdb19732aed80993554cd54a284c25dea4a24966` |
| `originale/W34-mondkueste.png` | W34 | Mondküste: Vollmond über dem Meer, Flutsaum auf nassem Sand, kleines Fernrohr und Laterne (Qualität „low“, 1k) | gpt_image_2_6 | `990ada5c-236c-4a4a-a2c7-d3d275876ac1` | 1344 × 752 | 1688222 | `846955eed21d1e925399b336707b89c592797ab63c25c8c7c55604f30fb0e1d7` |
| `originale/W35-erde-mond.png` | W35 | Erde und Mond: Globus aus Ton auf Messingständer, der Mond auf seiner Bahn, links die Sonne (Qualität „low“, 1k) | gpt_image_2_6 | `202e5330-bbb6-46e7-b8ef-faa1c5c1524d` | 1344 × 752 | 1670450 | `77ae8fc004881308af4edfdf7010ac8e678ef8bf8f9b4aca5bdaf10964edd2e6` |
| `originale/W36-flusstal-schichten.png` | W36 | Flusstal: Felswand mit sichtbaren Gesteinsschichten, Wald und ein ruhender Vulkan in der Ferne (Qualität „low“, 1k) | gpt_image_2_6 | `d08dcd70-5be3-4eae-8039-7424625719bb` | 1344 × 752 | 1738509 | `3ca259e2e4b26de67c6dba1b7837155b10bfbdc3d53705b5f984c47019b2b783` |

Die Auftragstexte stehen in `docs/entwurf/2026-12-15-bildvorrat-ideen.md` (auf `test-live`), der Ablauf der Testphase in `docs/entwurf/2026-12-15-higgsfield-design-bilder.md`.

## Noch offen

W33 bis W36 entstanden in der Stufe „low“ (1k). Mehr liefert das unbegrenzte Kontingent nicht; sie sehen gut aus und bleiben. Offen sind noch M2 bis M12 (M2 und M3 laufen seit dem 15.12.2026). Was als Nächstes entsteht, steht in den Auftragstexten.

Weitere Bilder kommen als eigene Commits auf diesen Branch, sobald sie fertig und angesehen sind. Bis 17.12.2026, 23:54 Uhr deutscher Zeit lassen sie sich über die Auftragsnummern beim Anbieter auch erneut holen.
