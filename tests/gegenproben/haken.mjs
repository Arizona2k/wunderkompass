// Gegenproben zu den Haken (tests/haken.test.mjs). Lauf: node scripts/gegenprobe.mjs haken
const PW = '.claude/hooks/push-waechter.mjs';
const UNIT = 'Push-Wächter: Unit-Tests im Stand des Commits';
const GIT = 'Push-Wächter prüft die Commits der Quelle im Wegwerf-Repository';
const BT = '.claude/hooks/befehl-teile.mjs';
const TW = '.claude/hooks/text-waechter.mjs';
const SIT = 'scripts/suiten-im-text.mjs';
const TEXT = 'Text-Wächter: PR-Titel';

export const tests = ['tests/haken.test.mjs'];

// Werkzeug-PR A2: Unit-Tests vor dem Push (07.12.2026).
export const fehler = [
  { kennung: 'a2-tests-in-der-arbeitskopie', name: 'Tests laufen in der Arbeitskopie statt im Stand des Commits', datei: PW,
    alt: '        cwd: ordner, detached: true,', neu: '        cwd: auftrag.wurzel, detached: true,', erwartet: [UNIT] },
  { kennung: 'a2-node-aus-dem-haken', name: 'Node des Hakens statt Node wie in der CI', datei: PW,
    alt: "existsSync('/opt/node24/bin/node') ? '/opt/node24/bin' : path.dirname(process.execPath)", neu: 'path.dirname(process.execPath)', erwartet: [UNIT] },
  { kennung: 'a2-merker-ungenutzt', name: 'Derselbe Baum läuft jedes Mal neu', datei: PW,
    alt: '    if (existsSync(merker)) continue;\n', neu: '', erwartet: [UNIT] },
  { kennung: 'a2-merker-auch-bei-rot', name: 'Rote Läufe werden gemerkt', datei: PW,
    alt: "    const text = ausgabe.join('');\n", neu: "    mkdirSync(path.dirname(merker), { recursive: true }); writeFileSync(merker, '{}\\n');\n    const text = ausgabe.join('');\n", erwartet: [UNIT] },
  { kennung: 'a2-rot-geht-durch', name: 'Rote Tests halten nicht an', datei: PW,
    alt: '    if (ende.code === 0) {\n', neu: '    if (true) {\n', erwartet: [UNIT] },
  { kennung: 'a2-ohne-hauptordner', name: 'Nebenordner findet node_modules des Hauptordners nicht', datei: PW,
    alt: '[auftrag.wurzel, auftrag.hauptordner].map', neu: '[auftrag.wurzel].map', erwartet: [UNIT] },
  { kennung: 'a2-zwischenstand-ueberall', name: 'Zwischenstand gilt auch mitten in der Betreffzeile', datei: PW,
    alt: 'const ZWISCHENSTAND = /\\(Zwischenstand, Tests rot\\)\\s*$/;', neu: 'const ZWISCHENSTAND = /\\(Zwischenstand, Tests rot\\)/;', erwartet: [UNIT] },
  { kennung: 'a2-zwischenstand-haelt-an', name: 'Ehrlicher Zwischenstand hält trotzdem an', datei: PW,
    alt: '    if (ZWISCHENSTAND.test(auftrag.betreff)) {\n', neu: '    if (false) {\n', erwartet: [UNIT] },
  { kennung: 'a2-frist-verlaengerbar', name: 'WK_PUSH_FRIST_S kann die Frist verlängern', datei: PW,
    alt: '(wert > 0 ? Math.min(150, wert) : 150)', neu: '(wert > 0 ? wert : 150)', erwartet: [UNIT] },
  { kennung: 'a2-kein-wecker', name: 'Ohne Wecker wartet der Wächter auf einen hängenden Test', datei: PW,
    alt: 'setTimeout(() => fristStopp(), rest()).unref();\n', neu: '', erwartet: [UNIT] },
  { kennung: 'a2-enkel-halten-auf', name: 'Nach dem Testlauf wartet der Wächter auf offene Enkel', datei: PW,
    alt: "      laufenderTest.on('exit', () => { try { process.kill(-laufenderTest.pid, 'SIGKILL'); } catch { /* keine mehr da */ } });\n", neu: '', erwartet: [UNIT] },
  { kennung: 'a2-waisen-bei-frist', name: 'Bei Fristablauf bleiben die Tests samt Enkeln stehen', datei: PW,
    alt: "    try { process.kill(-laufenderTest.pid, 'SIGKILL'); } catch { /* schon beendet */ }\n", neu: '', erwartet: [UNIT] },
  { kennung: 'a2-wegwerf-bleibt-bei-frist', name: 'Bei Fristablauf bleibt der Wegwerf-Ordner liegen', datei: PW,
    alt: '  for (const ort of wegwerf) rmSync(ort, { recursive: true, force: true });\n', neu: '', erwartet: [UNIT] },
  { kennung: 'a2-git-umgebung-geerbt', name: 'Geerbte GIT_*-Angaben erreichen git init und git add', datei: PW,
    alt: "Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_'))", neu: 'Object.entries(process.env)', erwartet: [UNIT] },
  { kennung: 'a2-hinweise-verschluckt', name: 'Hinweise bei Exit 0 erreichen Claude nicht', datei: PW,
    alt: "if (hinweise.length) process.stdout.write(", neu: "if (false) process.stdout.write(", erwartet: [UNIT] },
  { kennung: 'a2-frist-in-den-einstellungen-fehlt', name: 'Frist des Push-Wächters in den Einstellungen fehlt', datei: '.claude/settings.json',
    alt: 'push-waechter.mjs", "timeout": 240 }', neu: 'push-waechter.mjs" }', erwartet: ['Einstellungen: gültig, jeder Haken am richtigen Ereignis'] },

  // Werkzeug-PR A3: Modellnamen in Betreffzeilen (07.12.2026).
  { kennung: 'a3-modellname-nicht-geprueft', name: 'Betreffzeilen mit Modellnamen gehen durch', datei: PW,
    alt: '    if (mitModell.length) {\n', neu: '    if (false) {\n', erwartet: [GIT] },
  { kennung: 'a3-modellname-ohne-wortgrenze', name: 'Modellname auch mitten in einem Wort', datei: BT,
    alt: 'export const MODELLNAMEN = /\\b(fable|opus|sonnet|haiku)\\b/i;', neu: 'export const MODELLNAMEN = /(fable|opus|sonnet|haiku)/i;', erwartet: [GIT, TEXT] },
  { kennung: 'a3-modellname-nur-klein', name: 'Modellname nur in Kleinbuchstaben erkannt', datei: BT,
    alt: 'export const MODELLNAMEN = /\\b(fable|opus|sonnet|haiku)\\b/i;', neu: 'export const MODELLNAMEN = /\\b(fable|opus|sonnet|haiku)\\b/;', erwartet: [GIT, TEXT] },

  // Werkzeug-PR A3: Text-Wächter für PR-Titel, PR-Texte, Kommentare und Merge-Texte (07.12.2026).
  { kennung: 'a3-text-modellname-aus', name: 'Modellnamen im Text gehen durch', datei: TW,
    alt: '.filter(([, zeile]) => MODELLNAMEN.test(zeile));', neu: '.filter(() => false);', erwartet: [TEXT] },
  { kennung: 'a3-text-im-selben-aufruf', name: 'Datei, die im selben Aufruf entsteht, geht durch', datei: TW,
    alt: '    if (befehl.split(datei).length - 1 >= 2) stopp(', neu: '    if (false) stopp(', erwartet: [TEXT] },
  { kennung: 'a3-text-ohne-commit-message', name: 'Text eines Squash-Merge wird nicht geprüft', datei: TW,
    alt: 'const TEXTFELD = /(^|\\[)(title|body|commit_title|commit_message)\\]?$/;', neu: 'const TEXTFELD = /(^|\\[)(title|body|commit_title)\\]?$/;', erwartet: [TEXT] },
  { kennung: 'a3-text-ohne-issues', name: 'Kommentare (issues/…/comments) werden nicht geprüft', datei: TW,
    alt: 'const TEXT_ENDPUNKT = /^repos\\/[^/]+\\/[^/]+\\/(pulls|issues)(\\/|$)/;', neu: 'const TEXT_ENDPUNKT = /^repos\\/[^/]+\\/[^/]+\\/(pulls)(\\/|$)/;', erwartet: [TEXT] },
  { kennung: 'a3-text-suiten-uebergangen', name: 'Suitennamen im Text werden nicht geprüft', datei: TW,
    alt: "    for (const meldung of suitenPruefen(suitenAufrufe(text), WURZEL)) funde.push(`${feld}: ${meldung}`);\n", neu: '', erwartet: [TEXT] },
  { kennung: 'a3-text-satz-egal', name: 'Suitennamen gelten für jeden Satz', datei: SIT,
    alt: "'--suite', satz, '--liste'", neu: "'--suite', 'full', '--liste'", erwartet: [TEXT] },
  { kennung: 'a3-text-fliesstext', name: 'Suitennamen auch im Fließtext statt nur im Code', datei: SIT,
    alt: '  for (const stueck of codeStuecke(text)) {', neu: '  for (const stueck of [String(text)]) {', erwartet: [TEXT] },
  { kennung: 'a3-text-direkt-erlaubt', name: 'Text direkt auf der Befehlszeile geht durch', datei: TW,
    alt: '    if (!dateiFelder.has(feld)) stopp(', neu: '    if (false) stopp(', erwartet: [TEXT] },
  { kennung: 'a3-text-input-durch', name: '--input an pulls geht ungeprüft durch', datei: TW,
    alt: '  if (eingabe) stopp(', neu: '  if (false) stopp(', erwartet: [TEXT] },
  { kennung: 'a3-text-gh-pr-durch', name: 'gh pr create und gh issue comment gehen am Wächter vorbei', datei: TW,
    alt: 'rest.some(wort => GH_TEXTBEFEHLE.has(wort))', neu: 'false', erwartet: [TEXT] },
  { kennung: 'a3-text-get-schreibt', name: 'GET mit Feldern gilt als schreibend', datei: TW,
    alt: "const LESEN = new Set(['GET', 'HEAD']);", neu: "const LESEN = new Set(['HEAD']);", erwartet: [TEXT] },
  { kennung: 'a3-text-abschluss-ueberall', name: 'Abschlusszeile mit Modellnamen auch in PR-Texten erlaubt', datei: TW,
    alt: "!(feld === 'commit_message' && ABSCHLUSSZEILE.test(zeile))", neu: '!ABSCHLUSSZEILE.test(zeile)', erwartet: [TEXT] },
  { kennung: 'a3-text-abschluss-irgendwo', name: 'Abschlusszeile auch mitten in einer Zeile erlaubt', datei: TW,
    alt: 'const ABSCHLUSSZEILE = /^Co-Authored-By: /;', neu: 'const ABSCHLUSSZEILE = /Co-Authored-By: /;', erwartet: [TEXT] },
  { kennung: 'a3-text-relativer-pfad', name: 'Relativer Pfad zur Textdatei geht durch', datei: TW,
    alt: "if (datei.includes('$') || !datei.startsWith('/')) stopp(", neu: "if (datei.includes('$')) stopp(", erwartet: [TEXT] },
];
