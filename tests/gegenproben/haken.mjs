// Gegenproben zu den Haken (tests/haken.test.mjs). Lauf: node scripts/gegenprobe.mjs haken
const PW = '.claude/hooks/push-waechter.mjs';
const UNIT = 'Push-Wächter: Unit-Tests im Stand des Commits';
const GIT = 'Push-Wächter prüft die Commits der Quelle im Wegwerf-Repository';
const BT = '.claude/hooks/befehl-teile.mjs';
const TW = '.claude/hooks/text-waechter.mjs';
const SIT = 'scripts/suiten-im-text.mjs';
const TEXT = 'Text-Wächter: PR-Titel';
const BW = '.claude/hooks/beleg-waechter.mjs';
const PLATZ = 'Beleg-Wächter: Platzhalter #NNN';
const LINT = 'Push-Wächter: Lint für geänderte Skripte';
const RAUCH = 'Haken als Programm: Rauchprobe je Bash-Wächter';
const FEHLER = 'hakenPruefen: unerwarteter Fehler wie im Programm';
const PROBEN_U = 'Haken-Proben: jeder Grundfall jedes Bash-Wächters in jeder Umschreibung';
const PROBEN_G = 'Haken-Proben: Push- und Beleg-Wächter in jedem Git-Umfeld';
const GITORT = 'gitOrt: Repository und Wurzel absolut';
const ZERLEGUNG = 'Befehlszerlegung: Umleitungen, Klammern';
const PROZESS = 'Prozess-Wächter: Beenden nur mit fester PID';
const PW_VERBOTEN = 'Push-Wächter hält verbotene Pushes an';
const BELEG = 'Beleg-Wächter: Merge und Auto-Merge nur bei grünen Läufen';
const PRW = '.claude/hooks/prozess-waechter.mjs';

export const tests = ['tests/haken.test.mjs', 'tests/haken-proben.test.mjs'];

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
    alt: '  const wecker = setTimeout(() => weckerKlingelt(), rest());\n', neu: '  const wecker = null;\n', erwartet: [UNIT] },
  { kennung: 'a2-enkel-halten-auf', name: 'Nach dem Testlauf wartet der Wächter auf offene Enkel', datei: PW,
    alt: "      kind.on('exit', () => { try { process.kill(-kind.pid, 'SIGKILL'); } catch { /* keine mehr da */ } });\n", neu: '', erwartet: [UNIT] },
  { kennung: 'a2-waisen-bei-frist', name: 'Bei Fristablauf bleiben die Tests samt Enkeln stehen', datei: PW,
    alt: "    try { process.kill(-laufenderTest.pid, 'SIGKILL'); } catch { /* schon beendet */ }\n", neu: '', erwartet: [UNIT] },
  { kennung: 'a2-wegwerf-bleibt-bei-frist', name: 'Bei Fristablauf bleibt der Wegwerf-Ordner liegen', datei: PW,
    alt: '  for (const ort of wegwerf) rmSync(ort, { recursive: true, force: true });\n', neu: '', erwartet: [UNIT] },
  { kennung: 'a2-git-umgebung-geerbt', name: 'Geerbte GIT_*-Angaben erreichen git init und git add', datei: PW,
    alt: "Object.entries(UMGEBUNG).filter(([name]) => !name.startsWith('GIT_'))", neu: 'Object.entries(UMGEBUNG)', erwartet: [UNIT] },
  { kennung: 'a2-hinweise-verschluckt', name: 'Hinweise bei Exit 0 erreichen Claude nicht', datei: PW,
    alt: 'if (hinweise.length) return { exit: 0, stdout: JSON.stringify(', neu: 'if (false) return { exit: 0, stdout: JSON.stringify(', erwartet: [UNIT] },
  { kennung: 'a2-frist-in-den-einstellungen-fehlt', name: 'Frist des Push-Wächters in den Einstellungen fehlt', datei: '.claude/settings.json',
    alt: 'push-waechter.mjs", "timeout": 240 }', neu: 'push-waechter.mjs" }', erwartet: ['Einstellungen: gültig, jeder Haken am richtigen Ereignis'] },

  // Werkzeug-PR E1: Haken als Prüffunktion, Tests im selben Prozess (07.12.2026).
  { kennung: 'e1-frist-verschluckt', name: 'Eine Frist, die in einer Git-Prüfung abläuft, wird verschluckt', datei: PW,
    alt: '      if (fristAus || rest() <= 0) fristStopp();\n', neu: '', erwartet: [GIT] },
  { kennung: 'e1-absturz-laesst-durch', name: 'Ein abgestürzter Haken lässt im selben Prozess durch', datei: BT,
    alt: '{ exit: beiFehler, stderr:', neu: '{ exit: 0, stderr:', erwartet: [FEHLER] },
  { kennung: 'e1-programm-prueft-nichts', name: 'Als Programm gestartet prüft kein Haken', datei: BT,
    alt: '    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(metaUrl));\n', neu: '    return false;\n', erwartet: [RAUCH] },

  { kennung: 'e1-backticks-uebersehen', name: 'Befehle in Backticks bleiben ungeprüft', datei: BT,
    alt: "      unterbefehl(text.slice(i + 1, bis));\n      wort = (wort ?? '') + ersetzung(text.slice(i + 1, bis));\n", neu: "      wort = (wort ?? '') + ersetzung(text.slice(i + 1, bis));\n", erwartet: [PROBEN_U] },
  { kennung: 'e1-vorsatz-vergessen', name: 'Ein Vorsatz (nohup) fehlt in der Liste', datei: BT,
    alt: "'time', 'nohup', 'exec'", neu: "'time', 'exec'", erwartet: [PROBEN_U] },
  // e1-wurzel-*: seit Schritt 2 an der gemeinsamen Git-Hilfe (gitOrt) statt am alten -C im Push-Wächter.
  { kennung: 'e1-wurzel-immer', name: 'Relative Ortsangaben des Befehls (-C, --git-dir) gelten auch ab der Wurzel und zeigen ins Leere (N1)', datei: BT,
    alt: '  const basis = [...uebrige, ', neu: '  const basis = [...optionen, ', erwartet: [PROBEN_G] },
  { kennung: 'e1-wurzel-nie', name: 'Git-Aufrufe laufen im Unterordner statt an der Wurzel (V2)', datei: BT,
    alt: '{ cwd: wurzel ?? ordner, env }', neu: '{ cwd: ordner, env }', erwartet: [PROBEN_G, GITORT] },

  // Werkzeug-PR E, Schritt 2: gemeinsame Git-Hilfe (07.12.2026).
  { kennung: 'e2-pfadspec-variablen-bleiben', name: 'GIT_LITERAL_PATHSPECS aus der Umgebung bleibt, Pfadangaben gelten nicht mehr wörtlich (N3)', datei: BT,
    alt: '  for (const name of GIT_PFADSPEC_VARIABLEN) delete env[name];\n', neu: '', erwartet: [PROBEN_G, GITORT] },
  { kennung: 'e2-pfadspec-schalter-bleiben', name: '--literal-pathspecs aus den Optionen bleibt', datei: BT,
    alt: '|^--(no-)?(literal|glob|noglob|icase)-pathspecs$', neu: '', erwartet: [GITORT] },
  // Seit der Code-Prüfung zu Schritt 2 (V1) nennt Git die Pfade selbst; beide Proben zielen auf den neuen Code.
  { kennung: 'e2-pfade-nicht-absolut', name: 'Relative GIT_*-Pfade der Umgebung bleiben relativ', datei: BT,
    alt: '  for (const name of GIT_PFAD_VARIABLEN) {', neu: '  for (const name of []) {', erwartet: [GITORT] },
  { kennung: 'e2-c-kette-vergessen', name: 'Relative GIT_*-Pfade gelten ab dem Ordner vor -C (die Frage an Git ohne -C)', datei: BT,
    alt: "const frage = (...args) => ausfuehren('git', [...optionen, ...args]",
    neu: "const frage = (...args) => ausfuehren('git', [...optionen.filter((o, i, a) => o !== '-C' && a[i - 1] !== '-C'), ...args]", erwartet: [GITORT] },
  // Code-Prüfung zu Schritt 2 (V1, V2, S1; 07.12.2026).
  { kennung: 'e2-v1-pfade-ab-aufrufordner', name: 'Objekte und Index ab dem Aufrufordner statt ab der Wurzel (V1)', datei: BT,
    alt: '    if (absolut[name]) env[name] = absolut[name];', neu: '    if (absolut[name]) env[name] = path.resolve(ordner, env[name]);', erwartet: [GITORT, GIT] },
  { kennung: 'e2-v1-alternates-ohne-halt', name: 'Relative Alternates gehen ungeprüft weiter (V1)', datei: BT,
    alt: '  if (alternativ && alternativ.split(', neu: '  if (false && alternativ.split(', erwartet: [GITORT] },
  { kennung: 'e2-v2-z3-nur-git-dir', name: 'Neben dem Push hält nur GIT_DIR= an (V2)', datei: PW,
    alt: '(GIT_[A-Z0-9_]+)/);', neu: '(GIT_DIR)=/);', erwartet: [PROBEN_G, PW_VERBOTEN] },
  { kennung: 'e2-v2-quelle-jeder-fehler', name: 'Jeder Fehler beim Lesen der Quelle heißt „Quelle fehlt“ (V2)', datei: PW,
    alt: '      if (fehler?.status === 1 && !nameBekannt(git, quelle)) continue;\n', neu: '      continue;\n', erwartet: [GIT] },
  { kennung: 'e2-v2-objekt-fehlt-durch', name: 'Name da, Objekt fehlt: gilt als „Quelle fehlt“ (V2)', datei: PW,
    alt: '      if (fehler?.status === 1 && !nameBekannt(git, quelle)) continue;\n', neu: '      if (fehler?.status === 1) continue;\n', erwartet: [GIT] },
  { kennung: 'e2-v2-beleg-gitort-durch', name: 'Beleg-Wächter: Git kann das Repository nicht lesen, und nichts wird verglichen (V2)', datei: BW,
    alt: 'return stopp(`${was}: ${String(fehler.message)', neu: 'return null; (`${was}: ${String(fehler.message)', erwartet: [PLATZ] },
  { kennung: 'e2-s1-anfuehrungszeichen', name: 'GI""T_DIR= neben einem Push geht durch (S1)', datei: PW,
    alt: "befehl.replace(/[\"'\\\\]/g, '').match(", neu: 'befehl.match(', erwartet: [PW_VERBOTEN] },
  { kennung: 'e2-fehler-als-kein-repository', name: 'Jeder Git-Fehler gilt als „kein Repository“, und nichts wird geprüft (Idee 3)', datei: BT,
    alt: '    if (/not a git repository/i.test(meldung)) return null;\n', neu: '    return null;\n', erwartet: [GITORT] },
  { kennung: 'e2-git-angabe-geht-durch', name: 'GIT_DIR= neben einem Push geht durch (Z3)', datei: PW,
    alt: '  if (angabe) stopp(', neu: '  if (false) stopp(', erwartet: [PROBEN_G] },

  // Werkzeug-PR E, Schritt 3: Lücken im Leser (07.12.2026).
  { kennung: 'e3-find-exec-ungelesen', name: 'Befehle hinter find -exec bleiben ungelesen', datei: BT,
    alt: "  if (rest[0] === 'find' && tiefe < MAX_TIEFE) for", neu: "  if (false && rest[0] === 'find' && tiefe < MAX_TIEFE) for", erwartet: [ZERLEGUNG, PROZESS, PROBEN_U] },
  { kennung: 'e3-find-ende-nur-semikolon', name: 'find -exec … {} + wird nicht als Ende erkannt', datei: BT,
    alt: " && !(woerter[ende] === '+' && woerter[ende - 1] === '{}')) ende++;", neu: ') ende++;', erwartet: [ZERLEGUNG] },
  { kennung: 'e3-find-execdir-fehlt', name: 'find -execdir fehlt in der Liste', datei: BT,
    alt: "new Set(['-exec', '-execdir', '-ok', '-okdir'])", neu: "new Set(['-exec', '-ok', '-okdir'])", erwartet: [ZERLEGUNG] },
  { kennung: 'e3-versteckt-nur-ohne-push', name: 'Push in find -exec geht durch, weil er nun auch einzeln dasteht', datei: PW,
    alt: '  if (versteckt) stopp(', neu: '  if (versteckt && pushes.length === 0) stopp(', erwartet: [PW_VERBOTEN, PROBEN_U] },
  // Werkzeug-PR E, Schritt 3b: Programm erst von der Shell eingesetzt (which, command -v, Variablen mit festem Wert).
  { kennung: 'e3-which-ungelesen', name: '$(which git) bleibt $(…)', datei: BT,
    alt: 'const ersetzung = inhalt => { const treffer = PROGRAMM_SUCHE.exec(inhalt);', neu: 'const ersetzung = inhalt => { const treffer = null;', erwartet: [ZERLEGUNG, PROBEN_U] },
  { kennung: 'e3-which-nicht-eingesetzt', name: '$(→git) vorn wird nicht zum Programm', datei: BT,
    alt: '    if (gesucht) w[0] = gesucht[1];\n', neu: '', erwartet: [ZERLEGUNG, PROBEN_U] },
  { kennung: 'e3-variable-nicht-eingesetzt', name: '$G mit festem Wert bleibt $G', datei: BT,
    alt: 'if (wert !== undefined && wert !== null && tiefe < MAX_TIEFE) {', neu: 'if (false) {', erwartet: [ZERLEGUNG, PROBEN_U] },
  { kennung: 'e3-zuweisung-nicht-gemerkt', name: 'G=git allein wird nicht gemerkt', datei: BT,
    alt: '{ merken(woerter, variablen); return; }', neu: 'return;', erwartet: [ZERLEGUNG, PROBEN_U] },
  { kennung: 'e3-export-nicht-gemerkt', name: 'export G=git wird nicht gemerkt', datei: BT,
    alt: '  if (ZUWEISER.has(rest[0])) merken(rest.slice(1), variablen);\n', neu: '', erwartet: [ZERLEGUNG, PROBEN_U] },
  { kennung: 'e3-variablen-nicht-in-bash-c', name: 'Variablen gelten nicht in bash -c', datei: BT,
    alt: 'teile.push(...zerlegen(innen, tiefe + 1, variablen, skripte));', neu: 'teile.push(...zerlegen(innen, tiefe + 1, new Map(), skripte));', erwartet: [ZERLEGUNG, PROBEN_U] },
  { kennung: 'e3-command-v-fuehrt-aus', name: 'command -v pkill zählt als pkill (alter Fehlalarm)', datei: BT,
    alt: '      if (w.slice(1, ende).some(schalter => /[vV]/.test(schalter))) return w;\n', neu: '', erwartet: [ZERLEGUNG, PROBEN_U] },
  { kennung: 'e3-offen-durch', name: 'Push mit offenem Programm ("$GIT" push) geht durch', datei: PW,
    alt: '  if (offen) stopp(', neu: '  if (false && offen) stopp(', erwartet: [PW_VERBOTEN, PROBEN_U] },
  { kennung: 'e3-find-variable-nicht-versteckt', name: 'find -execdir $P push gilt nicht als versteckter Push', datei: PW,
    alt: "(istGit(x) || (w[0] === 'find' && x.includes('$')))", neu: 'istGit(x)', erwartet: [PW_VERBOTEN, PROBEN_U] },
  { kennung: 'e3-git-aus-which-nicht-versteckt', name: 'strace $(which git) push gilt nicht als versteckter Push', datei: PW,
    alt: "wort.replace(/^\\$\\(→(.+)\\)$/, '$1').split('/')", neu: "wort.split('/')", erwartet: [PW_VERBOTEN] },
  { kennung: 'e3-beleg-programm-nur-vorn', name: 'Beleg-Wächter: $ nur am Anfang des Programms streng', datei: BW,
    alt: "if (programm.includes('$') && VERDAECHTIG.test(roh)) {", neu: "if (programm.startsWith('$') && VERDAECHTIG.test(roh)) {", erwartet: [BELEG] },
  { kennung: 'e3-text-programm-offen', name: 'Text-Wächter: $GH api … title= geht durch', datei: TW,
    alt: "  if (programm.includes('$') && /", neu: '  if (false && /', erwartet: [PROBEN_U] },
  { kennung: 'e3-prozess-programm-offen', name: 'Prozess-Wächter: $(echo pkill) node geht durch', datei: PRW,
    alt: "  if (programm.includes('$') && /", neu: '  if (false && /', erwartet: [PROBEN_U] },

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
    alt: 'woerter.slice(stelle + 1).some(wort => GH_TEXTBEFEHLE.has(wort))', neu: 'false', erwartet: [TEXT] },
  { kennung: 'a3-text-get-schreibt', name: 'GET mit Feldern gilt als schreibend', datei: TW,
    alt: "const LESEN = new Set(['GET', 'HEAD']);", neu: "const LESEN = new Set(['HEAD']);", erwartet: [TEXT] },
  { kennung: 'a3-text-abschluss-ueberall', name: 'Abschlusszeile mit Modellnamen auch in PR-Texten erlaubt', datei: TW,
    alt: "!(feld === 'commit_message' && ABSCHLUSSZEILE.test(zeile))", neu: '!ABSCHLUSSZEILE.test(zeile)', erwartet: [TEXT] },
  { kennung: 'a3-text-abschluss-irgendwo', name: 'Abschlusszeile auch mitten in einer Zeile erlaubt', datei: TW,
    alt: 'const ABSCHLUSSZEILE = /^Co-Authored-By: /;', neu: 'const ABSCHLUSSZEILE = /Co-Authored-By: /;', erwartet: [TEXT] },
  { kennung: 'a3-text-relativer-pfad', name: 'Relativer Pfad zur Textdatei geht durch', datei: TW,
    alt: "if (datei.includes('$') || !datei.startsWith('/')) stopp(", neu: "if (datei.includes('$')) stopp(", erwartet: [TEXT] },
  // Code-Prüfung A2 (07.12.2026): W2 und K1.
  { kennung: 'a2-gh-nur-erste-stelle', name: 'Nur das erste Wort, das ein Unterbefehl sein kann, zählt (gh -t api api …)', datei: BT,
    alt: 'return woerter.flatMap((wort, stelle) => (stelle > 0 && GH_BEFEHLE.has(wort) ? [stelle] : []));',
    neu: 'return [woerter.findIndex((wort, stelle) => stelle > 0 && GH_BEFEHLE.has(wort))].filter(stelle => stelle > 0);',
    erwartet: [TEXT, 'Beleg-Wächter: Merge und Auto-Merge nur bei grünen Läufen'] },
  { kennung: 'a2-text-curl-durch', name: 'curl und wget an PRs und Issues gehen am Text-Wächter vorbei', datei: TW,
    alt: "  if ((programm === 'curl' || programm === 'wget') && (", neu: "  if (false && (", erwartet: [TEXT] },
  // Schlussprüfung A2 (07.12.2026): Pfade aus einem Unterordner gelten ab der Wurzel (V1, V2, K-d).
  { kennung: 'a2-archiv-im-unterordner', name: 'git archive packt aus einem Unterordner nur diesen', datei: PW,
    alt: "archiv: ziel => git('archive', '--format=tar', `--output=${ziel}`, quelle),",
    neu: "archiv: ziel => ausfuehren('git', [...optionen, 'archive', '--format=tar', `--output=${ziel}`, quelle], { cwd: ordner }),", erwartet: [UNIT] },
  { kennung: 'a2-ls-tree-im-unterordner', name: 'Symlink aus einem Unterordner nicht erkannt', datei: PW,
    alt: "if (git('ls-tree', quelle, '--', pfad).startsWith('120000'))",
    neu: "if (ausfuehren('git', [...optionen, 'ls-tree', quelle, '--', pfad], { cwd: ordner }).startsWith('120000'))", erwartet: [LINT] },
  // Seit Werkzeug-PR E an der gemeinsamen Git-Hilfe: Der Repository-Pfad bleibt relativ und zeigt ab der Wurzel ins Leere.
  // Das geschieht nur von außerhalb des Arbeitsbaums (`--git-dir=arbeit/.git --work-tree=arbeit`); sonst nennt Git den
  // Pfad selbst absolut oder relativ zur Wurzel (erste Gegenprobe in E: Lücke, dafür kam der Fall dazu).
  { kennung: 'a2-wurzel-ungeprueft', name: 'Wurzel ungeprüft übernommen: relatives --git-dir zeigt ins Leere', datei: BT,
    alt: "'--path-format=absolute', '--absolute-git-dir', '--git-common-dir'", neu: "'--git-dir', '--git-common-dir'", erwartet: [GIT, PROBEN_G, GITORT] },
  // Werkzeug-PR A4: Platzhalter für die PR-Nummer im Beleg-Wächter (07.12.2026).
  { kennung: 'a4-merge-ungeprueft', name: 'Merge prüft den Platzhalter nicht', datei: BW,
    alt: '    platzhalterPruefen(was, prLesen(fund.repo, fund.nummer, was), fund.sha, ordner, fund.nummer);\n', neu: '', erwartet: [PLATZ] },
  { kennung: 'a4-auto-merge-ungeprueft', name: 'Auto-Merge prüft den Platzhalter nicht', datei: BW,
    alt: '    platzhalterPruefen(was, pr, sha, ordner, fund.nummer);\n', neu: '', erwartet: [PLATZ] },
  { kennung: 'a4-zwei-punkte', name: 'Vergleich mit der Spitze von test-live statt ab dem gemeinsamen Vorfahren', datei: BW,
    alt: '`${basis}...${kopf}`', neu: '`${basis}..${kopf}`', erwartet: [PLATZ] },
  { kennung: 'a4-platzhalter-im-unterordner', name: 'Vergleich der Platzhalter-Dateien aus einem Unterordner ist leer', datei: BW,
    alt: '...PLATZHALTER_DATEIEN.map(datei => `:(top)${datei}`)', neu: '...PLATZHALTER_DATEIEN', erwartet: [PLATZ],
    entfallen: 'Seit Schritt 2 läuft git ab der Wurzel (gitOrt, Gegenprobe e1-wurzel-nie); :(top) entfiel als doppelte Sicherung, die kein Test einzeln sehen konnte.' },
  { kennung: 'a4-backticks-zaehlen', name: 'Platzhalter in Backticks zählt mit', datei: BW,
    alt: "PLATZHALTER.test(inhalt.replace(/`[^`]*`/g, ''))", neu: 'PLATZHALTER.test(inhalt)', erwartet: [PLATZ] },
  { kennung: 'a4-entfernte-zaehlen', name: 'Entfernte Zeilen zählen als neu', datei: BW,
    alt: "    if (!text.startsWith('+')) continue;\n", neu: "    if (!/^[+-]/.test(text)) continue;\n", erwartet: [PLATZ] },
  { kennung: 'a4-kopf-nicht-gelesen', name: 'Dateiname aus der Kopfzeile fehlt in der Meldung', datei: BW,
    alt: "      if (text.startsWith('+++ b/')) datei = text.slice(6);\n", neu: '', erwartet: [PLATZ] },
  { kennung: 'a4-zeile-zaehlt-nicht', name: 'Zeilennummer wird nicht weitergezählt', datei: BW,
    alt: '    zeile += 1;\n  }\n  if (funde.length) {', neu: '  }\n  if (funde.length) {', erwartet: [PLATZ] },
  { kennung: 'a4-stand-fehlt-still', name: 'Fehlender Stand ohne Hinweis auf git fetch', datei: BW,
    alt: '  if (fehlt.length) {\n', neu: '  if (false) {\n', erwartet: [PLATZ] },
  { kennung: 'a4-basis-fehlt-still', name: 'Fehlende Basis des PR ohne eigene Meldung', datei: BW,
    alt: "  if (!/^[0-9a-f]{40}$/.test(basis ?? '')) stopp(", neu: '  if (false) stopp(', erwartet: [PLATZ] },
  { kennung: 'a4-backlog-fehlt', name: 'BACKLOG.md wird nicht verglichen', datei: BW,
    alt: "const PLATZHALTER_DATEIEN = ['CHANGELOG.md', 'STATUS.md', 'BACKLOG.md'];", neu: "const PLATZHALTER_DATEIEN = ['CHANGELOG.md', 'STATUS.md'];", erwartet: [PLATZ] },
  { kennung: 'a4-alle-dateien', name: 'Jede Datei wird verglichen, nicht nur die drei', datei: BW,
    alt: "'--', ...PLATZHALTER_DATEIEN);", neu: "'--', '.');", erwartet: [PLATZ] },
  { kennung: 'a4-nur-mit-pr', name: 'Nur „PR #NNN“ zählt, ein nacktes #NNN nicht', datei: BW,
    alt: 'const PLATZHALTER = /#NNN\\b/;', neu: 'const PLATZHALTER = /PR #NNN\\b/;', erwartet: [PLATZ] },
];
