#!/usr/bin/env bash
# Nur für die CI (über scripts/ci-browser.sh und .github/workflows/paketcache.yml): die Systempakete der Browser
# installieren, ohne dass ein langsamer Ubuntu-Spiegel den Lauf aufhält. Früher tat das „playwright install
# --with-deps“ in einem Zug (apt-get update, dann apt-get install); wurde ein Spiegel mitten darin langsam, lief der
# Schritt in seine Grenze. Jetzt in Schritten:
#   Paketcache: Gibt es einen Cache für dieses Runner-Image und diese Playwright-Version (Schlüssel: --schluessel,
#     angelegt von paketcache.yml) und wurde er geholt (WK_PAKETCACHE_TREFFER=true), installiert apt die Pakete
#     daraus ohne Netz. Scheitert das, geht es über das Netz weiter.
#   Netz: Spiegel-Rennen (ci-paketspiegel.sh), Paketlisten holen, Pakete nur herunterladen, dann ohne Netz
#     installieren. Holen und Herunterladen überwacht ein Tempo-Wächter (Funktion laden).
#   Probe: Am Ende muss „playwright install-deps --dry-run“ melden, dass nichts mehr fehlt.
#   Hinweis: Geht es gut, meldet das Skript den Weg als „::notice title=Paketcache::<ImageVersion>: …“ (aus dem
#     Cache mit Größe des Archivs, über das Netz, oder Cache half nicht); den alten Weg meldet ci-browser.sh. So
#     zeigen die Hinweise aller Jobs eines Commits Image und Weg (Paketcache zählen, STATUS.md).
# Welche Pakete fehlen, sagt Playwright selbst: „install-deps --dry-run“ simuliert mit apt-get die Installation
# seiner Paketliste (deps[<Plattform>][<Browser>] und „tools“ in playwright-core/lib/coreBundle.js) und nennt, was
# apt neu installieren würde. So bleibt die Liste dieselbe wie bei „install --with-deps“.
# Belegte Ausfälle (Verlauf der Ideen-Sammlung, docs/archiv/ideen-sammlung-verlauf.md, „Paketspiegel: hängende
# Einzelpakete“): 01.12.2026 einzelne Abrufe standen je rund 21 s (Firefox-Job 142898188768); 02.12.2026 gewann ein
# Spiegel das Rennen und war danach auf rund 57 kB/s gedrosselt (Pflicht-Check auf 936628c), eine Stunde später der
# andere auf 60 bis 75 kB/s (WebKit auf ffebf4b); beide Läufe endeten an der Grenze ihres Schritts.
# Nicht abgedeckt: beide Spiegel langsam und kein Paketcache (z. B. neues Runner-Image, bevor paketcache.yml lief).
# Dann endet der dritte Versuch erst an der Grenze des Schritts, mit Warnungen in der Zusammenfassung.
#
# Aufrufe (die Installation läuft als root; ohne root startet sich das Skript selbst mit sudo neu):
#   bash scripts/ci-systempakete.sh --schluessel           Cache-Schlüssel als „schluessel=…“ für $GITHUB_OUTPUT
#   bash scripts/ci-systempakete.sh <browser…>             aus dem Paketcache, sonst über das Netz
#   bash scripts/ci-systempakete.sh --nur-cache <browser…> nur aus dem Paketcache, sonst Fehler (Probe)
#   bash scripts/ci-systempakete.sh --anlegen <satz…>      Paketcache füllen; jeder Satz ein Argument
# Umgebung: WK_PAKETCACHE (Ordner, ohne Angabe ~/.cache/wk-apt), WK_PAKETCACHE_TREFFER (true: Cache wurde geholt).
# Im Cache-Ordner liegt neben listen/ und pakete/ die Datei archiv-mb: Größe des Archivs beim Anlegen (Funktion
# anlegen); ab ARCHIV_WARNUNG_MB warnt jeder Job, der den Cache bekommt.
# Test ohne Netz (tests/ci-systempakete.test.mjs): apt-get, curl und sudo kommen aus PATH; WK_PLAYWRIGHT ersetzt
# node_modules/.bin/playwright, WK_NETZ_DATEI /proc/net/dev, WK_SPIEGELLISTE /etc/apt/apt-mirrors.txt; WK_TAKT_S,
# WK_FENSTER_TAKTE und WK_MIN_KBS ersetzen 10 s, 6 Takte und 200 kB/s, WK_STOPP_TAKTE die 50 Takte zu 0,2 s, die
# stoppen nach TERM wartet. Die Funktionen tempo_zu_niedrig und stoppen prüft der Test einzeln, ohne Uhr und Netz.
# $pakete und $satz stehen absichtlich ohne Anführungszeichen: Paketnamen und Browser enthalten keine Leerzeichen,
# jedes Wort ist ein Argument.
set -euo pipefail
hier="$(cd "$(dirname "$0")" && pwd)"

# Schlüssel des Paketcaches: Runner-Image (ImageOS, ImageVersion und RUNNER_ARCH setzt GitHub auf seinen Rechnern)
# und Playwright-Version (exakt gepinnt in package.json; das Lockfile hält sie gleich). Gleiches Image heißt gleiche
# installierte Pakete, also braucht jeder Lauf dieselben Pakete wie der Lauf, der den Cache anlegte. Dazu eine
# Prüfsumme über dieses Skript und paketcache.yml (dort steht, welche Browser-Sätze in den Cache kommen): Ändert sich
# eines davon, wird der Cache neu angelegt. Ein vorhandener Schlüssel wird nie überschrieben (paketcache.yml,
# lookup-only), und löschen können wir Caches von hier aus nicht (Technik-Prüfung des Bauplans, V2; Code-Prüfung am
# Code, W3).
# Playwright-Version aus package.json, nur wenn sie exakt gepinnt ist (sonst leer): Fehlt sie oder steht dort ein
# Bereich wie „^1.65.0“, sagte der Schlüssel nicht, welche Version installiert ist.
playwright_version() {
  local v
  v="$(node -p 'require("./package.json").devDependencies.playwright' 2>/dev/null)" || return 0
  if [[ "$v" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then echo "$v"; fi
}
# Ohne lesbare Version ein Rückfall-Schlüssel, den nie jemand anlegt (anlegen hält dann an, wie ohne Runner-Image):
# Der Job holt nichts und installiert über das Netz, statt rot zu werden (Messung code-pruefer xhigh, A6). Die
# Warnung geht nach stderr, weil stdout in $GITHUB_OUTPUT landet.
if [ "${1:-}" = --schluessel ]; then
  version="$(playwright_version)"
  if [ -z "$version" ]; then
    echo "::warning title=Paketcache::Playwright-Version in package.json nicht exakt lesbar: kein Paketcache, Systempakete über das Netz." >&2
    echo "schluessel=wk-apt-ohne-version"
    exit 0
  fi
  summe="$(cat "$0" "$hier/../.github/workflows/paketcache.yml" | sha256sum | cut -c1-8)"
  if [ -n "${ImageOS:-}" ] && [ -n "${ImageVersion:-}" ]; then
    echo "schluessel=wk-apt-$ImageOS-$ImageVersion-${RUNNER_ARCH:-X64}-pw$version-s$summe"
  else
    echo "schluessel=wk-apt-ohne-image-pw$version-s$summe"
  fi
  exit 0
fi

export WK_PAKETCACHE="${WK_PAKETCACHE:-$HOME/.cache/wk-apt}"
if [ "$(id -u)" != 0 ] && [ -z "${WK_ALS_ROOT:-}" ]; then
  exec sudo -E env "PATH=$PATH" WK_ALS_ROOT=1 bash "$0" "$@"
fi

modus=auto
case "${1:-}" in
  --nur-cache) modus=nur-cache; shift ;;
  --anlegen) modus=anlegen; shift ;;
esac
if [ "$#" -eq 0 ]; then
  echo "Aufruf: bash scripts/ci-systempakete.sh [--nur-cache|--anlegen] <browser …>" >&2
  exit 2
fi

CACHE="$WK_PAKETCACHE"
LISTE="${WK_SPIEGELLISTE:-/etc/apt/apt-mirrors.txt}"
NETZ="${WK_NETZ_DATEI:-/proc/net/dev}"
PLAYWRIGHT="${WK_PLAYWRIGHT:-node_modules/.bin/playwright}"
TAKT="${WK_TAKT_S:-10}"
FENSTER="${WK_FENSTER_TAKTE:-6}"
MIN_KBS="${WK_MIN_KBS:-200}"
# Das Archiv lädt actions/cache in Teilstücken zu 128 MiB, jedes darf 2 Minuten brauchen (SEGMENT_DOWNLOAD_TIMEOUT_MINS
# in quality.yml); die Grenze des Schritts „Paketcache holen“ ist 5 Minuten. Bis 256 MiB (zwei Teilstücke) reicht
# sie, darüber macht ein langsamer Cache-Dienst den Pflicht-Check rot. Gemessen am 07.12.2026: 183 MB. Ab 230 MB
# kommt darum eine Warnung, solange noch Luft ist (Messung code-pruefer xhigh, A6).
ARCHIV_WARNUNG_MB=230
FENSTER_S="$(awk -v t="$TAKT" -v f="$FENSTER" 'BEGIN { print t * f }')"
# Innerhalb eines Takts alle 0,2 s nachsehen, ob der Befehl fertig ist: Sonst kostete jeder Schritt mindestens einen
# ganzen Takt, auch wenn apt nach einer Sekunde fertig war (echte Probe im Container, 02.12.2026: jeder Schritt 10 s).
TEILE="$(awk -v t="$TAKT" 'BEGIN { n = int(t / 0.2); if (n * 0.2 < t) n++; if (n < 1) n = 1; print n }')"
PAUSE="$(awk -v t="$TAKT" -v n="$TEILE" 'BEGIN { print t / n }')"
# Ein Abruf, der 10 s lang keine Daten bekommt, gilt als gescheitert, und apt nimmt den nächsten Spiegel der Liste.
# apt.conf(5): „this value applies to the connection as well as the data timeout“. Auf der Befehlszeile, weil
# Dateien in /etc/apt/apt.conf.d/ den Wert sonst überschreiben könnten.
GRENZEN=(-o Acquire::http::Timeout=10 -o Acquire::https::Timeout=10)
export DEBIAN_FRONTEND=noninteractive
arbeit="$(mktemp -d)"
trap 'rm -rf "$arbeit"' EXIT

zusammenfassung() { if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then echo "- $1" >> "$GITHUB_STEP_SUMMARY" || true; fi; }
warnen() { echo "::warning title=${2:-Paketspiegel}::$1"; zusammenfassung "Warnung: $1"; }
hinweis() { echo "::notice title=Paketcache::${ImageVersion:-Runner-Image unbekannt}: $1"; }
dauer() { local s=$((SECONDS - $1)); echo "$((s / 60)):$(printf '%02d' $((s % 60))) min"; }

# Listen und Pakete im Cache-Ordner statt in /var/lib/apt/lists und /var/cache/apt/archives. Über APT_CONFIG, damit
# auch das apt-get gilt, das Playwright für --dry-run startet. apt liest APT_CONFIG zuerst; die Ordner setzt sonst
# keine Datei in /etc/apt/apt.conf.d/. Kopieren nach /var/lib/apt/lists ginge nicht: Dort liegen Sperre und
# partial/ nur für root lesbar, und actions/cache packt als normaler Benutzer (Code-Prüfung des Bauplans, V1).
# Phased Updates immer mit: Sonst hängt die gewählte Version von der machine-id des Rechners ab, und ein frischer
# Rechner wollte womöglich eine andere Version als die im Cache (Code-Prüfung am Code, S3).
# Jeder Schritt mit „|| return“: In Funktionen, die mit „||“ aufgerufen werden, gilt set -e nicht.
cache_nutzen() {
  mkdir -p "$CACHE/listen/partial" "$CACHE/pakete/partial" || return $?
  printf 'Dir::State::Lists "%s/listen/";\nDir::Cache::Archives "%s/pakete/";\n' "$CACHE" "$CACHE" > "$arbeit/apt.conf" || return $?
  printf 'APT::Get::Always-Include-Phased-Updates "true";\n' >> "$arbeit/apt.conf" || return $?
  export APT_CONFIG="$arbeit/apt.conf"
}

# Fehlende Pakete laut Playwright, eine Zeile je Paket, nichts, wenn nichts fehlt. Exit 3: Ausgabe nicht verstanden
# (dann nimmt ci-browser.sh den alten Weg). Playwright gibt aus: „Missing system dependencies (<n>):“ und je Paket
# eine Zeile mit zwei Leerzeichen davor (Exit 1), oder „All system dependencies are installed.“.
fehlende() {
  local ausgabe status=0 zahl liste
  ausgabe="$("$PLAYWRIGHT" install-deps --dry-run "$@" 2>&1)" || status=$?
  if grep -qx 'All system dependencies are installed.' <<< "$ausgabe"; then return 0; fi
  zahl="$(sed -nE 's/^Missing system dependencies \(([0-9]+)\):$/\1/p' <<< "$ausgabe")"
  if [ -n "$zahl" ]; then
    liste="$(awk '/^Missing system dependencies \([0-9]+\):$/ { an = 1; next }
      an && /^  [^ ]+$/ { print substr($0, 3); next }
      an { exit }' <<< "$ausgabe")"
    if [ "$(grep -c . <<< "$liste")" = "$zahl" ]; then
      printf '%s\n' "$liste"
      return 0
    fi
  fi
  echo "Ausgabe von „playwright install-deps --dry-run $*“ (Exit $status) nicht verstanden:" >&2
  printf '%s\n' "$ausgabe" >&2
  return 3
}

# Probe: Playwright vermisst nichts mehr.
pruefen() {
  local rest
  rest="$(fehlende "$@")" || return $?
  if [ -n "$rest" ]; then
    echo "Nach der Installation fehlen noch: $(tr '\n' ' ' <<< "$rest")" >&2
    return 1
  fi
  echo "Probe: playwright install-deps --dry-run $* meldet alles installiert."
}

# Empfangene Bytes aller Netzschnittstellen außer lo, aus /proc/net/dev („  eth0: <bytes> <pakete> …“). Das zählt,
# was wirklich ankommt, auch wenn apt Dateien in partial/ ablegt, entpackt oder alte Listen ersetzt.
empfangen() {
  awk 'NR > 2 {
      sub(/^[ \t]+/, ""); n = index($0, ":")
      if (n && substr($0, 1, n - 1) != "lo") { split(substr($0, n + 1), f, " "); s += f[1] }
    }
    END { printf "%.0f\n", s }' "$NETZ" 2>/dev/null || echo 0
}

spiegel_vorn() {
  if [ -f "$LISTE" ]; then
    awk 'match($0, /priority:[0-9]+/) && substr($0, RSTART + 9, RLENGTH - 9) + 0 == 1 {
      sub(/^[a-z+]+:\/\//, "", $1); sub(/\/.*/, "", $1); print $1; exit
    }' "$LISTE"
  fi
}

# Priorität 1 und 2 tauschen (ci-paketspiegel.sh vergibt sie an die beiden schnellsten Spiegel).
tauschen() {
  [ -f "$LISTE" ] || return 0
  awk '/^[ \t]*(#|$)/ { print; next }
    match($0, /priority:[0-9]+/) {
      r = substr($0, RSTART + 9, RLENGTH - 9) + 0
      if (r == 1 || r == 2) $0 = substr($0, 1, RSTART + 8) (3 - r) substr($0, RSTART + RLENGTH)
    }
    { print }' "$LISTE" > "$arbeit/liste" || return 0
  cat "$arbeit/liste" > "$LISTE"
}

# Erst TERM, nach 10 s KILL. apt-get ist hier direktes Kind (das Skript läuft selbst als root), nie ein sudo: KILL an
# sudo ließe apt-get als Waise weiterlaufen, und es hielte die Sperre des Paketordners (Code-Prüfung des Bauplans,
# V1, gemessen). Herunterladen hält nur die Sperre des Paketordners, nicht die von dpkg; ein Abbruch schadet dpkg nicht.
stoppen() {
  kill -TERM "$1" 2>/dev/null || true
  local i
  for i in $(seq 1 "${WK_STOPP_TAKTE:-50}"); do
    kill -0 "$1" 2>/dev/null || break
    sleep 0.2
  done
  kill -KILL "$1" 2>/dev/null || true
  wait "$1" 2>/dev/null || true
}

# tempo_zu_niedrig <stand…>: Zählerstände der empfangenen Bytes, einer je Takt. Liegen mehr als $FENSTER vor, das
# Tempo über die letzten $FENSTER Takte ($FENSTER_S s) in kB/s, wenn es unter $MIN_KBS liegt; sonst nichts.
tempo_zu_niedrig() {
  local -a z=("$@")
  local n=${#z[@]}
  [ "$n" -gt "$FENSTER" ] || return 0
  awk -v d="$((z[n - 1] - z[n - 1 - FENSTER]))" -v s="$FENSTER_S" -v min="$MIN_KBS" \
    'BEGIN { k = d / s / 1000; if (k < min) printf "%d", k }'
}

# laden <was> <befehl…>: Befehl mit Tempo-Wächter. Alle $TAKT s zählt er, was ankam (ob der Befehl fertig ist, sieht
# er alle $PAUSE s nach); kamen in den letzten $FENSTER Takten (60 s) weniger als $MIN_KBS kB/s an, bricht er ab.
# Fertige Pakete bleiben liegen (halbe fängt apt in der Probe der Code-Prüfung von vorn an). Endet ein Versuch zu
# langsam oder mit Fehler, tauscht er die beiden ersten Spiegel und versucht es neu, höchstens dreimal; den dritten
# Versuch bricht er nicht ab und gibt ihm den schnelleren der beiden. Gewöhnlich dauert jeder Schritt nur Sekunden:
# Was in 60 s fertig ist, misst er gar nicht und hält es nicht auf. 200 kB/s liegen fast dreimal über den
# gedrosselten Spiegeln (57 bis 75 kB/s) und weit unter gesunden (mehrere MB/s). Ein Abbruch zu viel kostet nur
# einen Spiegeltausch und eine Warnung.
laden() {
  local was="$1"
  shift
  local versuch=1 pid status langsam grund vorn beginn teil tempo1=""
  local -a stand
  while :; do
    vorn="$(spiegel_vorn)"
    beginn=$SECONDS
    "$@" &
    pid=$!
    langsam=""
    if [ "$versuch" -lt 3 ]; then
      stand=("$(empfangen)")
      while kill -0 "$pid" 2>/dev/null; do
        for ((teil = 0; teil < TEILE; teil++)); do
          sleep "$PAUSE"
          kill -0 "$pid" 2>/dev/null || break
        done
        kill -0 "$pid" 2>/dev/null || break
        stand+=("$(empfangen)")
        langsam="$(tempo_zu_niedrig "${stand[@]}")"
        if [ -n "$langsam" ]; then break; fi
      done
    fi
    if [ -z "$langsam" ]; then
      status=0
      wait "$pid" || status=$?
      if [ "$status" = 0 ]; then
        echo "$was: fertig in $(dauer "$beginn")${vorn:+ (zuerst über $vorn)}."
        return 0
      fi
      if [ "$versuch" -ge 3 ]; then
        warnen "$was scheiterte auch im dritten Versuch (Exit $status)."
        return "$status"
      fi
      grund="endete mit Exit $status"
    else
      stoppen "$pid"
      grund="nur $langsam kB/s in den letzten $FENSTER_S s"
    fi
    # Vor dem dritten Versuch: Waren beide zu langsam und der erste schneller, zurück zu ihm.
    if [ "$versuch" = 1 ]; then
      tempo1="$langsam"
      tauschen
    elif [ -n "$tempo1" ] && [ -n "$langsam" ] && [ "$tempo1" -gt "$langsam" ]; then
      tauschen
    fi
    versuch=$((versuch + 1))
    if [ -f "$LISTE" ]; then
      warnen "$was${vorn:+ über $vorn}: $grund. Versuch $versuch von 3 über $(spiegel_vorn)."
    else
      warnen "$was: $grund. Versuch $versuch von 3 (keine Spiegelliste zum Tauschen)."
    fi
  done
}

installieren_aus_cache() {
  local pakete
  cache_nutzen || return $?
  pakete="$(fehlende "$@")" || return $?
  if [ -n "$pakete" ]; then
    echo "Fehlende Systempakete ($(grep -c . <<< "$pakete")): $(tr '\n' ' ' <<< "$pakete")"
    apt-get install -y --no-install-recommends --no-download $pakete || return $?
  fi
  pruefen "$@" || return $?
  zusammenfassung "Systempakete für $* aus dem Paketcache: $(grep -c . <<< "$pakete") Pakete, ohne Netz."
}

# Für das Log: Wiederholungen und Grenzen, die das Runner-Image für apt einstellt (Technik-Prüfung des Bauplans,
# H4: Wiederholungen mit Wartezeit verlängern einen stehenden Abruf).
apt_einstellungen() {
  local zeilen
  zeilen="$(apt-config dump 2>/dev/null | grep -iE '^Acquire::(Retries|https?::Timeout|https?::Pipeline-Depth|Queue-Mode)' | tr '\n' ' ')" || true
  echo "Einstellungen von apt: ${zeilen:-keine eigenen}"
}

installieren_uebers_netz() {
  local pakete beginn=$SECONDS
  apt_einstellungen
  bash "$hier/ci-paketspiegel.sh" "$LISTE"
  laden "Paketlisten" apt-get "${GRENZEN[@]}" update || return $?
  pakete="$(fehlende "$@")" || return $?
  if [ -n "$pakete" ]; then
    echo "Fehlende Systempakete ($(grep -c . <<< "$pakete")): $(tr '\n' ' ' <<< "$pakete")"
    laden "Herunterladen" apt-get "${GRENZEN[@]}" install -y --no-install-recommends --download-only $pakete || return $?
    apt-get install -y --no-install-recommends --no-download $pakete || return $?
  fi
  pruefen "$@" || return $?
  zusammenfassung "Systempakete für $* über das Netz: $(grep -c . <<< "$pakete") Pakete in $(dauer "$beginn")."
}

# Größe des Archivs in MB (gerundet), gepackt ungefähr wie actions/cache (tar --posix, zstd mit allen Kernen); leer, wenn das
# nicht geht. Den Vergleich mit der Größe, die actions/cache beim Speichern meldet, zeigt der Lauf von paketcache.yml.
# Der Ordner selbst ist größer, weil die Paketlisten darin ungepackt liegen.
archiv_mb() {
  local bytes
  bytes="$(tar --posix -cf - -C "$CACHE" . 2>/dev/null | zstd -T0 -q -c 2>/dev/null | wc -c)" || return 0
  echo "$(((bytes + 500000) / 1000000))"
}

# archiv_text <MB>: für Hinweis und Zusammenfassung.
archiv_text() { if [ -n "$1" ]; then echo "Archiv $1 MB"; else echo "Archivgröße unbekannt"; fi; }

# archiv_pruefen <MB>: Warnung ab ARCHIV_WARNUNG_MB.
archiv_pruefen() {
  if [ -n "$1" ] && [ "$1" -ge "$ARCHIV_WARNUNG_MB" ]; then
    warnen "Archiv des Paketcaches $1 MB: Ab 256 MiB reichen die 5 Minuten für „Paketcache holen“ (quality.yml) bei einem langsamen Cache-Dienst nicht mehr. Grenze anheben oder weniger in den Cache." Paketcache
  fi
}

# Für paketcache.yml: Listen und Pakete aller Sätze in den Cache-Ordner. Jeder Satz (z. B. „chromium webkit“)
# einzeln und alle, bevor etwas installiert ist, weil apt für einen Satz allein andere Abhängigkeiten wählen kann als
# für alle zusammen. Danach eine Gegenprobe auf diesem Rechner: jeden Satz ohne Netz aus dem Cache installieren.
# Voll belegt sie nur den ersten Satz; danach ist schon vieles installiert, und die späteren brauchen weniger. Den
# Beweis für jeden Satz auf einem frischen Rechner liefert die Probe in paketcache.yml (Matrix „satz“). Scheitert die
# Gegenprobe, endet das Skript mit Fehler, und paketcache.yml speichert nichts (Technik-Prüfung, V2).
anlegen() {
  local satz pakete mb
  if [ -z "${ImageVersion:-}" ]; then
    warnen "Runner-Image unbekannt (ImageVersion fehlt): kein Paketcache."
    return 1
  fi
  # Rot ist hier Absicht: Ohne exakte Version passt kein Cache sicher zu den Paketen, und der rote Job „Paketcache
  # anlegen“ zeigt das. „Nie Rot“ gilt nur für die Browser-Jobs in quality.yml; dort geht es über das Netz weiter
  # (Bauplan A6; Code-Prüfung A2, K4).
  if [ -z "$(playwright_version)" ]; then
    warnen "Playwright-Version in package.json nicht exakt lesbar: kein Paketcache." Paketcache
    return 1
  fi
  rm -rf "$CACHE/listen" "$CACHE/pakete" "$CACHE/archiv-mb"
  cache_nutzen
  apt_einstellungen
  bash "$hier/ci-paketspiegel.sh" "$LISTE"
  laden "Paketlisten" apt-get "${GRENZEN[@]}" update || return $?
  for satz in "$@"; do
    pakete="$(fehlende $satz)" || return $?
    [ -n "$pakete" ] || continue
    laden "Herunterladen ($satz)" apt-get "${GRENZEN[@]}" install -y --no-install-recommends --download-only $pakete || return $?
  done
  for satz in "$@"; do
    echo "Gegenprobe ohne Netz: $satz"
    installieren_aus_cache $satz || return $?
  done
  # Sperrdateien gehören root und sind nicht lesbar; actions/cache packt den Ordner als normaler Benutzer.
  rm -rf "$CACHE/listen/partial" "$CACHE/pakete/partial" "$CACHE/listen/lock" "$CACHE/pakete/lock"
  mb="$(archiv_mb)"
  if [ -n "$mb" ]; then echo "$mb" > "$CACHE/archiv-mb"; fi
  if [ -n "${SUDO_UID:-}" ]; then chown -R "$SUDO_UID:${SUDO_GID:-$SUDO_UID}" "$CACHE"; fi
  zusammenfassung "Paketcache angelegt: $(find "$CACHE/pakete" -name '*.deb' | wc -l) Pakete, $(archiv_text "$mb"), Ordner $(du -sm "$CACHE" | cut -f1) MB."
  archiv_pruefen "$mb"
}

case "$modus" in
  anlegen)
    anlegen "$@"
    ;;
  nur-cache)
    if [ ! -d "$CACHE/pakete" ]; then
      echo "Kein Paketcache in $CACHE." >&2
      exit 1
    fi
    installieren_aus_cache "$@"
    ;;
  auto)
    if [ "${WK_PAKETCACHE_TREFFER:-}" = true ] && [ -d "$CACHE/pakete" ]; then
      status=0
      installieren_aus_cache "$@" || status=$?
      if [ "$status" = 0 ]; then
        mb="$(cat "$CACHE/archiv-mb" 2>/dev/null || true)"
        [[ "$mb" =~ ^[0-9]+$ ]] || mb=""
        hinweis "aus dem Cache ($(archiv_text "$mb"))"
        archiv_pruefen "$mb"
        exit 0
      fi
      warnen "Paketcache half nicht (Exit $status), weiter über das Netz."
      unset APT_CONFIG
      weg="Cache half nicht, über das Netz"
    else
      echo "Kein Paketcache für dieses Runner-Image geholt: Systempakete über das Netz."
      weg="über das Netz"
    fi
    installieren_uebers_netz "$@"
    hinweis "$weg"
    ;;
esac
