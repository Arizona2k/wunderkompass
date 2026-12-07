// Gegenproben zu den CI-Skripten und Workflows aus Werkzeug-PR A1 (übernommen aus
// docs/entwurf/2026-12-03-werkzeug-a1-gegenproben/gegenprobe-a1.py, 03.12.2026). Lauf: node scripts/gegenprobe.mjs ci-systempakete
const SP = 'scripts/ci-systempakete.sh';
const CB = 'scripts/ci-browser.sh';
const Q = '.github/workflows/quality.yml';
const P = '.github/workflows/paketcache.yml';

export const tests = ['tests/ci-systempakete.test.mjs', 'tests/ci-paketspiegel.test.mjs'];

export const fehler = [
  { kennung: "a1-apt-config-nicht-gesetzt", name: "APT_CONFIG nicht gesetzt", datei: SP, alt: "  export APT_CONFIG=\"$arbeit/apt.conf\"\n", neu: "  :\n", erwartet: ["Paketcache geholt: Installation"] },
  { kennung: "a1-spiegeltausch-tut-nichts", name: "Spiegeltausch tut nichts", datei: SP, alt: "  [ -f \"$LISTE\" ] || return 0\n  awk", neu: "  return 0\n  awk", erwartet: ["Spiegel wird beim Herunterladen langsam", "Paketlisten langsam"] },
  { kennung: "a1-probe-meldet-immer-ok", name: "Probe meldet immer ok", datei: SP, alt: "    echo \"Nach der Installation fehlen noch: $(tr '\\n' ' ' <<< \"$rest\")\" >&2\n    return 1", neu: "    return 0", erwartet: ["dreimal Fehler"] },
  { kennung: "a1-lo-wird-mitgezaehlt", name: "lo wird mitgezählt", datei: SP, alt: "substr($0, 1, n - 1) != \"lo\"", neu: "substr($0, 1, n - 1) != \"xx\"", erwartet: ["Spiegel wird beim Herunterladen langsam", "beide Spiegel langsam"] },
  { kennung: "a1-gegenprobe-fehlt", name: "Gegenprobe fehlt", datei: SP, alt: "    installieren_aus_cache $satz || return $?\n", neu: "    :\n", erwartet: ["Paketcache anlegen"] },
  { kennung: "a1-apt-config-bleibt-nach-cache-fehler", name: "APT_CONFIG bleibt nach Cache-Fehler", datei: SP, alt: "      unset APT_CONFIG\n", neu: "", erwartet: ["aber unvollständig"] },
  { kennung: "a1-dritter-versuch-bricht-auch-ab", name: "dritter Versuch bricht auch ab", datei: SP, alt: "if [ \"$versuch\" -lt 3 ]; then", neu: "if [ \"$versuch\" -lt 4 ]; then", erwartet: ["beide Spiegel langsam"] },
  { kennung: "a1-keine-grenze-fuer-stehende-abrufe", name: "keine Grenze für stehende Abrufe", datei: SP, alt: "GRENZEN=(-o Acquire::http::Timeout=10 -o Acquire::https::Timeout=10)", neu: "GRENZEN=()", erwartet: ["ohne Paketcache: Rennen"] },
  { kennung: "a1-schluessel-ohne-pruefsumme", name: "Schlüssel ohne Prüfsumme", datei: SP, alt: "-pw$version-s$summe\"\n  else", neu: "-pw$version\"\n  else", erwartet: ["Prüfsumme über Skript und paketcache.yml"] },
  { kennung: "a1-schluessel-nur-ueber-das-skript", name: "Schlüssel nur über das Skript", datei: SP, alt: "cat \"$0\" \"$hier/../.github/workflows/paketcache.yml\" | sha256sum", neu: "cat \"$0\" | sha256sum", erwartet: ["ändert sich paketcache.yml"] },
  { kennung: "a1-phased-updates-fehlen", name: "Phased Updates fehlen", datei: SP, alt: "  printf 'APT::Get::Always-Include-Phased-Updates \"true\";\\n' >> \"$arbeit/apt.conf\" || return $?\n", neu: "", erwartet: ["Paketcache geholt: Installation"] },
  { kennung: "a1-parser-prueft-die-zahl-nicht", name: "Parser prüft die Zahl nicht", datei: SP, alt: "if [ \"$(grep -c . <<< \"$liste\")\" = \"$zahl\" ]; then", neu: "if true; then", erwartet: ["nicht verstanden"] },
  { kennung: "a1-waechter-wartet-ganzen-takt", name: "Wächter wartet ganzen Takt", datei: SP, alt: "PAUSE=\"$(awk -v t=\"$TAKT\" -v n=\"$TEILE\" 'BEGIN { print t / n }')\"", neu: "TEILE=1; PAUSE=\"$TAKT\"", erwartet: ["wartet keinen ganzen Takt"] },
  { kennung: "a1-tempo-grenze-zu-niedrig", name: "Tempo-Grenze zu niedrig", datei: SP, alt: "MIN_KBS=\"${WK_MIN_KBS:-200}\"", neu: "MIN_KBS=\"${WK_MIN_KBS:-2}\"", erwartet: ["Spiegel wird beim Herunterladen langsam"] },
  { kennung: "a1-kein-rueckfall-in-ci-browser-sh", name: "kein Rückfall in ci-browser.sh", datei: CB, alt: "  pnpm exec playwright install --with-deps \"$@\"", neu: "  exit \"$status\"", erwartet: ["scheitert der eigene Weg"] },
  { kennung: "a1-treffer-fehlt-in-einem-job", name: "Treffer fehlt in einem Job", datei: Q, alt: "        env:\n          WK_PAKETCACHE_TREFFER: ${{ steps.paketcache-holen.outputs.cache-hit }}\n        run: bash scripts/ci-browser.sh ${{ matrix.browser }}\n      - name: CI-Satz", neu: "        run: bash scripts/ci-browser.sh ${{ matrix.browser }}\n      - name: CI-Satz", erwartet: ["jeder Browser-Job holt"] },
  { kennung: "a1-satz-firefox-fehlt-im-anlegen", name: "Satz firefox fehlt im Anlegen", datei: P, alt: "--anlegen 'chromium webkit' chromium firefox webkit", neu: "--anlegen 'chromium webkit' chromium webkit", erwartet: ["Paketcache passt"] },
  { kennung: "a1-ausloeser-package-json-fehlt", name: "Auslöser package.json fehlt", datei: P, alt: "      - package.json\n", neu: "", erwartet: ["paketcache.yml legt"] },
  { kennung: "a1-einheit-falsch", name: "Einheit falsch", datei: SP, alt: "k = d / s / 1000;", neu: "k = d / s / 1000000;", erwartet: ["gesunder Download"] },
  { kennung: "a1-tausch-ohne-return-0", name: "Tausch ohne || return 0", datei: SP, alt: "> \"$arbeit/liste\" || return 0", neu: "> \"$arbeit/liste\"", erwartet: [], luecke: "Tausch ohne `|| return 0`: bekannte Lücke aus A1 (im Skript als erwartet markiert)" },
  { kennung: "a1-anlegen-leert-den-ordner-nicht", name: "anlegen leert den Ordner nicht", datei: SP, alt: "  rm -rf \"$CACHE/listen\" \"$CACHE/pakete\"\n", neu: "", erwartet: ["Paketcache anlegen"] },
  { kennung: "a1-teilstueck-grenze-fehlt", name: "Teilstück-Grenze fehlt", datei: Q, alt: "        env:\n          SEGMENT_DOWNLOAD_TIMEOUT_MINS: '2'\n", neu: "", erwartet: ["jeder Browser-Job holt"], anzahl: 3 },
  { kennung: "a1-schrittgrenze-5-min-fehlt", name: "Schrittgrenze 5 min fehlt", datei: Q, alt: "        timeout-minutes: 5\n", neu: "", erwartet: ["jeder Browser-Job holt"], anzahl: 3 },
  { kennung: "a1-id-paketcache-holen-falsch", name: "id paketcache-holen falsch", datei: Q, alt: "        id: paketcache-holen\n", neu: "        id: paketcache-hole\n", erwartet: ["jede Ausgabe"], anzahl: 3 },
  { kennung: "a1-id-paketcache-falsch", name: "id paketcache falsch", datei: Q, alt: "        id: paketcache\n", neu: "        id: paketcach\n", erwartet: ["jede Ausgabe"], anzahl: 3 },
  { kennung: "a1-lookup-only-fehlt", name: "lookup-only fehlt", datei: P, alt: "          lookup-only: true\n", neu: "", erwartet: ["paketcache.yml legt"] },
  { kennung: "a1-speichern-mit-festem-schluessel", name: "Speichern mit festem Schlüssel", datei: P, alt: "          key: ${{ steps.schluessel.outputs.schluessel }}\n\n  # Wie", neu: "          key: fest\n\n  # Wie", erwartet: ["paketcache.yml legt"] },
  { kennung: "a1-speichern-auch-bei-treffer", name: "Speichern auch bei Treffer", datei: P, alt: "        if: steps.nachsehen.outputs.cache-hit != 'true'\n        uses: actions/cache/save", neu: "        uses: actions/cache/save", erwartet: ["paketcache.yml legt"] },
  { kennung: "a1-fail-on-cache-miss-fehlt", name: "fail-on-cache-miss fehlt", datei: P, alt: "          fail-on-cache-miss: true\n", neu: "", erwartet: ["paketcache.yml legt"] },
  { kennung: "a1-push-nach-test-live-fehlt", name: "push nach test-live fehlt", datei: P, alt: "  push:\n    branches: [test-live]\n", neu: "", erwartet: ["paketcache.yml legt"] },
  { kennung: "a1-zeitplan-fehlt", name: "Zeitplan fehlt", datei: P, alt: "  schedule:\n    - cron: '17 */6 * * *'\n", neu: "", erwartet: ["paketcache.yml legt"] },
  { kennung: "a1-probe-nimmt-netzweg", name: "Probe nimmt Netzweg", datei: P, alt: "ci-systempakete.sh --nur-cache ${{ matrix.satz }}", neu: "ci-systempakete.sh ${{ matrix.satz }}", erwartet: ["paketcache.yml legt"] },
  { kennung: "a1-probe-if-falsch", name: "Probe-if falsch", datei: P, alt: "    if: needs.anlegen.outputs.neu == 'true'\n", neu: "    if: needs.anlegen.outputs.neu == 'ja'\n", erwartet: ["paketcache.yml legt"] },
  { kennung: "a1-holen-pfad-der-probe-anders", name: "Holen-Pfad der Probe anders", datei: P, alt: "          path: ~/.cache/wk-apt\n          key: ${{ needs.anlegen.outputs.schluessel }}", neu: "          path: ~/.cache/wk-ap\n          key: ${{ needs.anlegen.outputs.schluessel }}", erwartet: ["Paketcache passt"] },
];
