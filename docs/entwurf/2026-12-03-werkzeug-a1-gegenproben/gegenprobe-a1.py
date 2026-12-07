import subprocess, sys, os
os.chdir(sys.argv[1])
SP='scripts/ci-systempakete.sh'; CB='scripts/ci-browser.sh'; Q='.github/workflows/quality.yml'; P='.github/workflows/paketcache.yml'
TESTS=['node', '--import', './scripts/test-runtime.mjs', '--test', 'tests/ci-systempakete.test.mjs', 'tests/ci-paketspiegel.test.mjs']
# (Name, Datei, alt, neu, erwartete rote Tests: mindestens einer davon muss rot sein)
M=[
 ('APT_CONFIG nicht gesetzt', SP, '  export APT_CONFIG="$arbeit/apt.conf"\n', '  :\n', ['Paketcache geholt: Installation']),
 ('Spiegeltausch tut nichts', SP, '  [ -f "$LISTE" ] || return 0\n  awk', '  return 0\n  awk', ['Spiegel wird beim Herunterladen langsam', 'Paketlisten langsam']),
 ('Probe meldet immer ok', SP, '    echo "Nach der Installation fehlen noch: $(tr \'\\n\' \' \' <<< "$rest")" >&2\n    return 1', '    return 0', ['dreimal Fehler']),
 ('lo wird mitgezählt', SP, 'substr($0, 1, n - 1) != "lo"', 'substr($0, 1, n - 1) != "xx"', ['Spiegel wird beim Herunterladen langsam', 'beide Spiegel langsam']),
 ('Gegenprobe fehlt', SP, '    installieren_aus_cache $satz || return $?\n', '    :\n', ['Paketcache anlegen']),
 ('APT_CONFIG bleibt nach Cache-Fehler', SP, '      unset APT_CONFIG\n', '', ['aber unvollständig']),
 ('dritter Versuch bricht auch ab', SP, 'if [ "$versuch" -lt 3 ]; then', 'if [ "$versuch" -lt 4 ]; then', ['beide Spiegel langsam']),
 ('keine Grenze für stehende Abrufe', SP, 'GRENZEN=(-o Acquire::http::Timeout=10 -o Acquire::https::Timeout=10)', 'GRENZEN=()', ['ohne Paketcache: Rennen']),
 ('Schlüssel ohne Prüfsumme', SP, '-pw$version-s$summe"\n  else', '-pw$version"\n  else', ['Prüfsumme über Skript und paketcache.yml']),
 ('Schlüssel nur über das Skript', SP, 'cat "$0" "$hier/../.github/workflows/paketcache.yml" | sha256sum', 'cat "$0" | sha256sum', ['ändert sich paketcache.yml']),
 ('Phased Updates fehlen', SP, '  printf \'APT::Get::Always-Include-Phased-Updates "true";\\n\' >> "$arbeit/apt.conf" || return $?\n', '', ['Paketcache geholt: Installation']),
 ('Parser prüft die Zahl nicht', SP, 'if [ "$(grep -c . <<< "$liste")" = "$zahl" ]; then', 'if true; then', ['nicht verstanden']),
 ('Wächter wartet ganzen Takt', SP, 'PAUSE="$(awk -v t="$TAKT" -v n="$TEILE" \'BEGIN { print t / n }\')"', 'TEILE=1; PAUSE="$TAKT"', ['wartet keinen ganzen Takt']),
 ('Tempo-Grenze zu niedrig', SP, 'MIN_KBS="${WK_MIN_KBS:-200}"', 'MIN_KBS="${WK_MIN_KBS:-2}"', ['Spiegel wird beim Herunterladen langsam']),
 ('kein Rückfall in ci-browser.sh', CB, '  pnpm exec playwright install --with-deps "$@"', '  exit "$status"', ['scheitert der eigene Weg']),
 ('Treffer fehlt in einem Job', Q, '        env:\n          WK_PAKETCACHE_TREFFER: ${{ steps.paketcache-holen.outputs.cache-hit }}\n        run: bash scripts/ci-browser.sh ${{ matrix.browser }}\n      - name: CI-Satz', '        run: bash scripts/ci-browser.sh ${{ matrix.browser }}\n      - name: CI-Satz', ['jeder Browser-Job holt']),
 ('Satz firefox fehlt im Anlegen', P, "--anlegen 'chromium webkit' chromium firefox webkit", "--anlegen 'chromium webkit' chromium webkit", ['Paketcache passt']),
 ('Auslöser package.json fehlt', P, '      - package.json\n', '', ['paketcache.yml legt']),
 ('Einheit falsch', SP, 'k = d / s / 1000;', 'k = d / s / 1000000;', ['gesunder Download']),
 ('Tausch ohne || return 0 (erwartete Lücke)', SP, '> "$arbeit/liste" || return 0', '> "$arbeit/liste"', ['LUECKE']),
 ('anlegen leert den Ordner nicht', SP, '  rm -rf "$CACHE/listen" "$CACHE/pakete"\n', '', ['Paketcache anlegen']),
 ('Teilstück-Grenze fehlt (alle)', Q, "        env:\n          SEGMENT_DOWNLOAD_TIMEOUT_MINS: '2'\n", '', ['jeder Browser-Job holt']),
 ('Schrittgrenze 5 min fehlt (alle)', Q, '        timeout-minutes: 5\n', '', ['jeder Browser-Job holt']),
 ('id paketcache-holen falsch (alle)', Q, '        id: paketcache-holen\n', '        id: paketcache-hole\n', ['jede Ausgabe']),
 ('id paketcache falsch (alle)', Q, '        id: paketcache\n', '        id: paketcach\n', ['jede Ausgabe']),
 ('lookup-only fehlt', P, '          lookup-only: true\n', '', ['paketcache.yml legt']),
 ('Speichern mit festem Schlüssel', P, "          key: ${{ steps.schluessel.outputs.schluessel }}\n\n  # Wie", "          key: fest\n\n  # Wie", ['paketcache.yml legt']),
 ('Speichern auch bei Treffer', P, "        if: steps.nachsehen.outputs.cache-hit != 'true'\n        uses: actions/cache/save", "        uses: actions/cache/save", ['paketcache.yml legt']),
 ('fail-on-cache-miss fehlt', P, '          fail-on-cache-miss: true\n', '', ['paketcache.yml legt']),
 ('push nach test-live fehlt', P, '  push:\n    branches: [test-live]\n', '', ['paketcache.yml legt']),
 ('Zeitplan fehlt', P, "  schedule:\n    - cron: '17 */6 * * *'\n", '', ['paketcache.yml legt']),
 ('Probe nimmt Netzweg', P, 'ci-systempakete.sh --nur-cache ${{ matrix.satz }}', 'ci-systempakete.sh ${{ matrix.satz }}', ['paketcache.yml legt']),
 ('Probe-if falsch', P, "    if: needs.anlegen.outputs.neu == 'true'\n", "    if: needs.anlegen.outputs.neu == 'ja'\n", ['paketcache.yml legt']),
 ('Holen-Pfad der Probe anders', P, "          path: ~/.cache/wk-apt\n          key: ${{ needs.anlegen.outputs.schluessel }}", "          path: ~/.cache/wk-ap\n          key: ${{ needs.anlegen.outputs.schluessel }}", ['Paketcache passt']),
]


def lauf():
    r = subprocess.run(TESTS, capture_output=True, text=True)
    rot = [z.split('✖ ', 1)[1].rsplit(' (', 1)[0] for z in r.stdout.splitlines() if z.startswith('✖ ') and 'failing tests' not in z]
    return r.returncode, list(dict.fromkeys(rot))


for i in range(3):
    code, rot = lauf()
    print(f'unverändert {i+1}: {"grün" if code == 0 else "ROT " + str(rot)}', flush=True)
    if code != 0:
        sys.exit(1)
fehler = 0
for name, datei, alt, neu, erwartet in M:
    text = open(datei, encoding='utf8').read()
    if text.count(alt) != (3 if '(alle)' in name else 1):
        print(f'NICHT ANWENDBAR ({text.count(alt)}x): {name}', flush=True)
        fehler += 1
        continue
    open(datei, 'w', encoding='utf8').write(text.replace(alt, neu))
    try:
        code, rot = lauf()
    finally:
        open(datei, 'w', encoding='utf8').write(text)
    treffer = [t for t in rot if any(e in t for e in erwartet)]
    if code == 0:
        erwartet_luecke = 'LUECKE' in erwartet
        print(f'GRÜN ({"erwartete Lücke" if erwartet_luecke else "Lücke!"}): {name}', flush=True)
        fehler += 0 if erwartet_luecke else 1
    elif not treffer:
        print(f'FALSCHER TEST rot: {name} -> {rot}', flush=True)
        fehler += 1
    else:
        andere = len(rot) - len(treffer)
        print(f'rot wie erwartet: {name} -> {treffer[0][:80]}{" (+%d weitere)" % andere if andere else ""}', flush=True)
print(f'Lücken, falsche Tests oder nicht anwendbar (ohne erwartete): {fehler} von {len(M)}')
