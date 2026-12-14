# Nachprüfung der Schlussprüfung PR #156 „Vier neue Fotos“ (14.12.2026)

Helfer: `schluss-pruefer` (fable / high), 14.12.2026, auf den Korrekturen nach der [Schlussprüfung](2026-12-14-restbilder-schlusspruefung.md). Bericht wörtlich, nur die Liste der Scratchpad-Dateien unter „Aufgeräumt“ zusammengefasst; was daraus wurde, steht am Ende.

Geprüft: `git diff 7c5c66a8..86dcc2b0`. Kopf am Anfang `86dcc2b0`, am Ende `610ee483`. Während der Prüfung kamen `645e23c5`, `9b99de25` und `610ee483` dazu (nur `BACKLOG.md` und zwei Z1-Unterlagen); die habe ich nur überflogen.

## 1. Ergebnis

**Bereit mit kleinen Punkten:** Nichts blockiert, aber drei kleine Punkte sollten vor dem Merge weg. Zwei davon ändern Testdateien und kosten einen neuen Beleg, also am besten vor den geplanten großen Läufen.

## 2. Befunde

### Vor dem Merge beheben

**V1. `tests/browser/discovery-central.mjs:432` und `:438` – der neue Fall prüft nur den Verlaufseintrag, nicht den Sitzungsstand.**
- **Beleg im Bericht:** `.qa-output/browser/chromium/home-visits/bericht.json` nennt 14-mal denselben Ersatz, `person-maria_sibylla_merian`. Das ist das Motiv vom ersten Laden.
- **Ursache:** Beim Verlassen schreibt die Seite ihr gezeigtes Motiv in den Sitzungsstand zurück (`pagehide` in `app/discovery-selection.ts`).
- **Messung** (Probe A, Kopf-Build, Chromium und Firefox): Beim Start des neuen Dokuments steht im Sitzungsstand das alte gültige Motiv, nur `history.state.wunderHero` ist das entfallene.
- **Folge:** Die Prüfung von `previous.heroId` (`app/discovery-visit.mjs:25`) deckt im Browser nichts; nur der Unit-Test `tests/discovery.test.mjs:96` hält sie. Das ist der Weg „Tab war beim Update offen, Kind lädt neu“.
- **Zu viel gesagt** wird an vier Stellen: Kommentar Zeile 427 („alter Sitzungsstand“), Berichtszeile, PR-Text („gespeichertes weggefallenes Motiv“) und „Was daraus wurde“ V1 („gesetzt im Sitzungsstand“).
- **Vorschlag**, eine Zeile in `setze`:
  ```js
  const setze=(page,id)=>page.evaluate(({id,trail})=>{history.replaceState({...history.state,wunderHero:id,wunderTrail:trail},'');const stand=JSON.stringify({heroId:id,trailId:trail,lastInputAt:Date.now(),idleDue:false});sessionStorage.setItem('wunderkompass-discovery-visit',stand);addEventListener('pagehide',()=>sessionStorage.setItem('wunderkompass-discovery-visit',stand),{once:true});},{id,trail});
  ```
- **Geprobt** mit der echten Funktion `discoveryVisitCases` aus einer gepatchten Kopie (Probe D):
  - Kopf-Build: grün nach 158 s, 162 Motive gemessen, 14 Ersatzmotive, davon 12 verschiedene. Der Sitzungsstand kommt jetzt an.
  - Build vor dem Filter: rot nach 1,6 s.
- **Kleiner Weg**, falls du die Suite nicht anfassen willst: nur PR-Text und „Was daraus wurde“ auf „im Verlaufseintrag gesetzt“ ändern. Der Kommentar in Zeile 427 bleibt dann ungenau.

**V2. `tests/discovery.test.mjs:122–126` – die Sperre hält nur die Schreibweisen in einer Zeile mit `.filter(`.**
- 13 Gegenproben in einer Kopie (`mutieren.log`), jede mit „tests 1“:

  | Gegenprobe | Ergebnis |
  |---|---|
  | alte Zeile 426 | rot |
  | Leerzeichen | rot |
  | `image&&homeQuestion` | rot |
  | `({homeQuestion,image})=>…` | rot |
  | heutiger App-Filter kopiert | rot |
  | neue Datei in `tests/browser/` | rot |
  | Zeilenumbruch nach `filter(` | grün |
  | Zeilenumbruch vor `.filter` | grün |
  | benannte Funktion (`.filter(hatFrage)`) | grün |
  | `flatMap` statt `filter` | grün |
  | Block mit Semikolon | grün |
  | Kopie in der Zeile mit `!motive.has` (Ausnahme gilt für die ganze Zeile) | grün |
  | `HOME_MOTIFS.filter(t=>t.homeQuestion.length<=80)` | rot, obwohl aus `HOME_MOTIFS` (Fehlalarm) |

- Die Sperre liest nur `tests/browser/*.mjs`, nicht über `browserDateien`. Die Fehlerliste, Zeile 61, verlangt das für alle Sperrklinken für Browser-Code. Die Werkzeuge unter `scripts/` (Rundgang, Stilvergleich) sieht sie also nicht. Genau der Anlass-Satz dazu wurde in diesem Commit aus Zeile 61 gekürzt.
- **Vorschlag** (geprobt: Kopf grün, alle 13 Gegenproben rot, `mutieren-vorschlag.log`):
  ```js
  test('Keine Browser-Suite baut die Startbild-Auswahl selbst',async()=>{
   const {browserDateien}=await import('./browser-dateien.mjs');
   const stellen=Object.fromEntries(browserDateien().map(({datei,text})=>[datei,text.split('homeQuestion').length-1]).filter(([,n])=>n));
   assert.deepEqual(stellen,{'discovery-central.mjs':3},'Startbilder aus HOME_MOTIFS (app/discovery-selection.ts) nehmen; homeQuestion nur lesen, nie danach auswählen');
  });
  ```
- Nimmst du bei V1 nur den kleinen Weg, kann V2 ins BACKLOG; die Vorfallsform ist gehalten.

**V3. `STATUS.md:63` widerspricht `BACKLOG.md:522` und dem Kürzungsbericht.**
- STATUS: Der Werkzeug-PR „kommt erst, wenn eine neue Lehre keinen Platz mehr in der Fehlerliste hat (39 988 von 40 000 Bytes)“.
- BACKLOG und Kürzungsbericht: „seit PR #156 fällig“, 39 997 Bytes. `wc -c` bestätigt 39 997.
- Dazu fehlt in `STATUS.md:63`, `:80` und `:91` der Stand der Zeitreise. Dort steht „als Nächstes die Nachprüfung der Zeitreise-Bilder“; laut BACKLOG sind Z1 und Z2 nachgeprüft, und die Bildtexte Z1 sind in Runde 2.
- Ein neuer Chat startet aus STATUS. Die Datei ist ein Übertrags-Pfad und kostet keinen Beleg.

### Später / Hinweise

- **H1, roter Eintrag in `restbilder/full.log`** (`FAIL core 346.8 s`, keine Zeile `EXIT`): fehlte in deiner Liste, ist aber geklärt. Es war dein `TaskStop` um 17:51:11 UTC (Sitzungsprotokoll, Zeile 2772); im Verlauf steht keine Zeile dazu. `core` und `offline-cold-full` sind damit auf keinem Stand dieses PR gelaufen.
- **H2, `home-visits` auf `bdc534b+geändert`:** inhaltlich gleich mit `86dcc2b0`, belegt:
  - `tests/browser/discovery-central.mjs` wurde um 17:53:03 UTC zuletzt geändert, der Lauf startete um 17:53:21.
  - Unter `tests`, `app`, `scripts`, `exports` und `public` ist danach keine Datei geändert; die Arbeitskopie ist sauber.
  - Der Bau ist derselbe (`index-jP6kWgt5.js`).
  - Nach Fehlerliste, Zeile 88, ist das trotzdem kein „grün“ für den Kopf. Der PR-Text sollte den geplanten Lauf nennen.
- **H3, Zahl in CHANGELOG und PR-Text:** „81 statt 92; 12 fallen weg“ geht nicht auf (92 − 12 = 80). Nachgezählt gegen `origin/test-live`: 12 fallen weg, `invention-airplane` kommt neu dazu. Ein Halbsatz „das Flugzeug kommt dazu“ genügt.
- **H4, CHANGELOG-Eintrag:** 2482 von 2500 Bytes, also 18 frei. Zählst du Funde dieser Nachprüfung in den Messwerten, muss woanders gekürzt werden.
- **H5, alter Zeilentitel:** `tests/browser/foto-ladeweg.mjs:7` zitiert die Fehlerliste noch mit „Text, Aufbau, Adresse oder Ladeweg geändert“; der Titel heißt jetzt „… Adresse, Ladeweg oder Auswahl …“. Sonst stützt sich nichts auf den gekürzten Wortlaut.
- **H6, `.claude/agents/bild-recherche.md:33`:**
  - „Klammern zählen als Wörter“ ist ungenau. `vereinfacht` (`scripts/foto-regeln.mjs:117`) macht aus Klammern Leerzeichen; gemeint ist „Wörter in Klammern zählen mit“.
  - Der Satz „die Ausgabe sagt trotzdem ‚Urheber passt‘“ beschreibt eine irreführende Ausgabe (`scripts/foto-einbau.mjs:99`), statt sie zu beheben. Fürs BACKLOG zum Zeitreise-PR: Ausgabe „Urheber weicht ab, Ausnahme: <Grund>“ mit einem Fall in `tests/foto-regeln.test.mjs`.
- **H7, Fehlerliste:** 3 Bytes frei, Zeile 90 bei 956 von 1000. Die Lehre aus V1 hat dort keinen Platz; mein Vorschlag steht unten bei „Für meine Anleitung“.
- **H8, Kleinigkeiten:**
  - `BACKLOG.md:522` nennt als wegfallende Zeilen in `/pruefen` nur „Kartenaufbau“ und „Testhilfen“; die neue Zeile „Startseite oder Fotos“ gehört dazu.
  - `STATUS.md:37` nennt die Lehren ohne `design-pruefer`.

### Für die Messwerte

Nur der `schluss-pruefer`, Nachprüfung: 3 (neuer Testfall hält den Sitzungsstand nicht; Sperre hält sechs Schreibweisen nicht und liest die Werkzeuge nicht; STATUS widerspricht BACKLOG).

## 3. Fragen

- **Commons-Sätze in `bild-recherche.md:32`:** Die Proxy-Zeile ist bestätigt (Kopfdatei: Zeile 1 „HTTP/1.1 200 Connection Established“, Zeile 3 „HTTP/2 429“). `cirrussearch-too-busy-error` und „ohne `url` kein `thumburl`“ konnte ich nicht nachstellen: Meine zwei Abfragen um 19:12 Uhr bekamen beide 429. Sie zählen auf dein Kontingent bei Commons. Der Code passt dazu (`iiprop: 'url|size|extmetadata'`, `scripts/foto-einbau.mjs:210`).
- **Zeitfenster meiner Proben:** 19:08 bis 19:18 Uhr deutscher Zeit, neben deiner Prüfkette (Chromium bis 19:15, WebKit bis 19:17). Sie endete trotzdem mit `EXIT 0`.

## 4. Geprüft und in Ordnung

- **Zu 1, neuer Fall in `immediateHomePhotoCases`:**
  - Gegenprobe mit der echten Funktion gegen den Build vor dem Filter: rot nach 1,6 s („person-henrietta_swan_leavitt: entfallenes Motiv wird nicht gezeigt“).
  - Die Schleife läuft 14-mal (13 entfallene und `topic-gibt-es-nicht`), danach 162 Motive. Die unbekannte ID hält den Fall auch dann am Leben, wenn später alle Fragen kurz sind.
  - Regeln im Kopf von `harness.mjs`: `reload`, dann `ready`, dann ein erwarteter Selektor; keine feste Pause, kein Pass, Meldungen nennen die ID. Einmal lesen ist hier kein Rennen, weil die Auswahl beim ersten Zeichnen feststeht.
  - **Nur Chromium reicht für diesen Weg.** Die Logik ist reines JavaScript mit Unit-Test, und am Stand `7c5c66a8` (App seither unverändert) habe ich die Wege in drei Engines gemessen. In WebKit wäre das Rezept ohnehin leer: Dort wird auch `history.state` beim Verlassen überschrieben (Probe A).
- **Zu 3:**
  - `--liste home home-visits animals` und mit `core offline-cold-full`: Exit 0.
  - Die Zeile in `/pruefen` stimmt; `animals` ruft `worldPhotoFlow` und `offlineWorldPhotos` auf.
  - `.claude/agents/design-pruefer.md:22` stimmt mit `alleStartfragen` überein (Verlaufseintrag, `#updates`, `goBack()`). Orte und die 80-Zeichen-Grenze sind richtig.
- **Zu 4:** H1, H2 und H5 aus dem ersten Bericht sind umgesetzt. Der PR-Text hat keinen Modellnamen. Die „übernommen“-Stichwörter in „Was daraus wurde“ treffen den Kern.
- **Zu 5, Fehlerliste:** Der Kürzungsbericht stimmt wortgenau mit dem Diff überein (zehn gekürzte Zeilen, Zeile 90 ergänzt, eine neue Zeile 37). Kein Gegenmittel und kein Test fällt weg. Die Gegenprobe `ohne-git-ungeordnet` gibt es weiter in `tests/gegenproben/css-reihenfolge.mjs`.
- **Zu 6:**
  - Der neue Punkt in `.claude/agents/schluss-pruefer.md:40` stimmt; nach ihm lief Probe B.
  - Urheberprüfung in `bild-recherche.md`: beide Richtungen und die zusammenhängende Wortfolge stimmen mit `enthaeltWoerter` überein, `autor_abweichung_ok` ebenso.
- **Zu 7:** In den Berichten zu Z1 und Z2 steht nichts, was die App dieses PR schon braucht. `wright-flyer-1903` wird nur als Nachbarbild genannt.
- **Stand und Belege:**
  - `check3.log` endet mit `EXIT 0`; `node scripts/beleg.mjs HEAD` meldet „Prüfkette grün auf 86dcc2b (lokal), danach bis 610ee48 nur Übertrags-Pfade“.
  - Im Verlauf trägt die Chromium-Zeile `commitAmEnde 9b99de25` (Unterlagen-Commits während des Laufs).
  - GitHub um 19:18 Uhr: `86dcc2b0` mit Pflicht-Check, Firefox und WebKit grün. `645e23c5` und `9b99de25` liefen noch. `bdc534b1` hat keine Läufe, `610ee483` war noch nicht gepusht.
  - Einzeln gelaufen: `discovery`, `unterlagen`, `foto-regeln` (42 von 42), am Kopf `610ee483` noch einmal `unterlagen` und `discovery` (30 von 30).
  - `git diff --check` ist leer; Autor und Committer stimmen.

## 5. Nicht geprüft

- Die geplanten Läufe: `home`, `animals`, `core`, `offline-cold-full`, `home-visits` am Kopf, die Vollprüfung von Hand, der Rauchtest, der Stresslauf und die Vorschau.
- Ein Build mit einem absichtlichen Fehler in der App. V1 ist über die Messung beim Dokumentstart und den alten Build belegt, nicht über einen solchen Build.
- Die Abschnitte „Was kann man sich ansehen?“ und „Prüfung“ im PR-Text (noch „Folgt“).
- Die Commits `645e23c5`, `9b99de25` und `610ee483` im Einzelnen.
- Lizenzen gegen Commons.

**Aufgeräumt:** Meine Server (Ports 4391 und 4392, PID 8362 und 8363) sind beendet und nachgesehen. Im Repository ist nichts geändert, `git status` ist leer, und den Runner habe ich nicht benutzt. Alles liegt im Scratchpad der Sitzung unter `nach156/` (Proben A bis D, Patch zu V1, Gegenproben der Sperre, Vorschlag zu V2).

## Ideen

1. **Entfallenes Motiv auch in `alleStartfragen`** (`tests/browser/kern-huelle.mjs`, CI-Satz, alle Engines): ein Durchgang mit `wunderHero: 'topic-gibt-es-nicht'` über den Rückweg, erwartet wird ein Motiv aus `HOME_MOTIFS`. Anlass: `home-visits` läuft nur im Satz `full` und nur in Chromium. Der Weg „alter Verlaufseintrag“ käme so bei jedem PR und in WebKit dran, für wenige Sekunden.
2. Keine weitere.

## Für meine Anleitung

1. **Testfall, der einen Zustand setzt und dann neu lädt:** den Zustand beim Start des neuen Dokuments mit `addInitScript` aufzeichnen (Sitzungsstand, `history.state`) und die Ersatzwerte im Bericht der Suite ansehen. 14-mal derselbe Ersatz heißt, der gesetzte Zustand kam nicht an; hier schrieb die Seite ihn bei `pagehide` zurück.
2. **Sperre über eine Schreibweise (Regex je Zeile):** feste Gegenproben fahren, nämlich Leerzeichen, Reihenfolge, Zeilenumbruch, benannte Funktion, anderes Listenverfahren (`flatMap`), Block mit Semikolon, Kopie in der Ausnahmezeile, neue Datei. Dazu prüfen, ob sie über `browserDateien` auch die Werkzeuge liest. Meist hält Zählen der Fundstellen des Kennworts je Datei mehr als ein Muster.

## Was daraus wurde

Alle drei Punkte „vor dem Merge“ sind behoben, bevor die großen Läufe am neuen Kopf starten.

- V1: der Vorschlag übernommen, `setze` schreibt den Sitzungsstand auch bei `pagehide`; Kommentar über `immediateHomePhotoCases` berichtigt, PR-Text und „Was daraus wurde“ der Schlussprüfung sagen „Verlaufseintrag und Sitzungsstand“. `home-visits` lief danach am Kopf (siehe PR-Text, „Prüfung“).
- V2: der Vorschlag übernommen (Fundstellen je Datei über `browserDateien`); drei eigene Gegenproben in einer Kopie: Grundstand grün, neue Datei mit Umbruch rot, `flatMap` im Rundgang rot.
- V3: `STATUS.md` nennt den Werkzeug-PR als fällig (39 997 Bytes) und den Stand der Zeitreise an allen drei Stellen.
- H1 und H2: Die Läufe `home`, `home-visits`, `animals`, `core` und `offline-cold-full` laufen am neuen Kopf; ein angefangener Lauf am alten Kopf wurde für die Korrektur angehalten (Vermerk im Protokoll).
- H3: CHANGELOG und PR-Text sagen jetzt, dass das Flugzeug dazukommt.
- H4: CHANGELOG-Eintrag gekürzt, damit die Funde dieser Nachprüfung in die Messwerte passen.
- H5: Zeilentitel in `tests/browser/foto-ladeweg.mjs` berichtigt.
- H6: gleich gebaut statt ins BACKLOG: `vergleicheCommons` gibt zurück, wie der Urheber passt, `--nur-pruefen` sagt bei einer Ausnahme „Urheber weicht ab, Ausnahme: <Grund>“, Fall in `tests/foto-regeln.test.mjs`; `bild-recherche.md` berichtigt.
- H7: Die Lehre aus V1 steht in der Anleitung des `schluss-pruefer` und wartet auf Platz in der Fehlerliste: übernommen in `BACKLOG.md`: „Zustand setzen und neu laden“.
- H8: beide berichtigt (`BACKLOG.md` mit „Startseite oder Fotos“, `STATUS.md` mit `design-pruefer`).
- Idee 1: nicht übernommen. Die „Vollprüfung als Pflicht“ (BACKLOG, fälliger Werkzeug-PR) bringt `home-visits` vor jeden Merge, und in WebKit liefe der Fall laut Abschnitt 4 leer.
- Idee 2: keine Idee, nichts zu tun.
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/schluss-pruefer.md`: „Zustand setzen und neu laden“.
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/schluss-pruefer.md`: „Sperre über eine Schreibweise“.
