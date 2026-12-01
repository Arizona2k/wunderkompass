#!/usr/bin/env bash
# Nur für die CI (über scripts/ci-browser.sh, vor „playwright install --with-deps“): Welcher Ubuntu-Spiegel liefert
# gerade schneller, der des Rechenzentrums (Azure oder AWS; in der Liste der GitHub-Rechner der Eintrag mit der
# kleinsten Priorität außer dem offiziellen) oder der offizielle (archive.ubuntu.com)? Beide laden gleichzeitig dieselbe
# Datei (Paketliste von <codename>/main, rund 1,8 MB), höchstens 8 s; gezählt wird das Tempo, auch wenn die 8 s
# vorher ablaufen. Der schnellere bekommt Priorität 1, der andere 2 als Ersatz. Alle übrigen Einträge rücken in ihrer
# Reihenfolge dahinter (alte Priorität + 10); Einträge ohne Priorität sind für apt schon die letzten und bleiben.
# Nie zwei Spiegel mit derselben Priorität: apt verteilt die Pakete sonst auf beide (24.11.2026).
# Belegte Ausfälle, jeder hätte einen festen Vorzug für einen der beiden getroffen:
#   24.11.2026: AWS-Spiegel langsam, 170 kB/s, 13½ min Installation im Pflicht-Check (Lauf 45330432651).
#   01.12.2026, 13:12 UTC: offizieller Spiegel langsam, 408 kB/s, Installation 6:23, grün (Lauf 46653912166).
#   01.12.2026, ab 14:17 UTC: offizieller Spiegel stumm. apt wartete auf jede Datei 15 s, bevor es den Ersatz nahm,
#   und merkt sich das nicht; schon die Paketlisten kosteten 10 bis 12 Minuten je Job, alle Browser-Jobs liefen in
#   ihre 20-Minuten-Grenze (PR #127, Lauf 46665612991).
# Nicht abgedeckt: ein Spiegel, der erst während der Installation ausfällt oder langsam wird. Dafür warnt
# ci-browser.sh, wenn die Installation lange dauert. Liefert keiner der beiden, bleibt die Liste, wie sie ist.
# Jeder Ausfall kommt als Warnung in die Zusammenfassung des Laufs, damit er nicht still bleibt.
# Alle Spiegel liefern dieselben signierten Pakete.
# Aufruf: bash scripts/ci-paketspiegel.sh [spiegelliste]   (ohne Angabe /etc/apt/apt-mirrors.txt)
# Test ohne Netz (tests/ci-paketspiegel.test.mjs): curl kommt aus PATH, WK_OS_RELEASE ersetzt /etc/os-release.
set -euo pipefail
datei="${1:-/etc/apt/apt-mirrors.txt}"
OFFIZIELL='https://archive.ubuntu.com/ubuntu/'

zusammenfassung() { if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then echo "- $1" >> "$GITHUB_STEP_SUMMARY"; fi; }
warnen() { echo "::warning title=Paketspiegel::$1"; zusammenfassung "Warnung: $1"; }
rechnername() { echo "$1" | sed -E 's#^[a-z+]+://([^/]+).*#\1#'; }

if [ ! -f "$datei" ]; then
  echo "Keine Spiegelliste ($datei): apt nutzt seine Standardquellen."
  exit 0
fi

# Spiegel des Rechenzentrums: kleinste Priorität außer dem offiziellen, bei Gleichstand der erste.
rechner="$(awk '
  /^[ \t]*(#|$)/ { next }
  $1 ~ /^https?:\/\/archive\.ubuntu\.com\/ubuntu\/?$/ { next }
  {
    rang = match($0, /priority:[0-9]+/) ? substr($0, RSTART + 9, RLENGTH - 9) + 0 : 1000000000
    if (url == "" || rang < bester) { url = $1; bester = rang }
  }
  END { print url }
' "$datei")"
if [ -z "$rechner" ]; then
  echo "Kein zweiter Spiegel in der Liste ($datei): nichts zu vergleichen, die Liste bleibt."
  cat "$datei"
  exit 0
fi

codename="$( (. "${WK_OS_RELEASE:-/etc/os-release}" && echo "${VERSION_CODENAME:-}") 2>/dev/null || true)"
probe="dists/${codename:-noble}/main/binary-amd64/Packages.gz"
ordner="$(mktemp -d)"
trap 'rm -rf "$ordner"' EXIT

# Schreibt Tempo (Bytes je Sekunde) und Exit-Code von curl nach $ordner/<seite> und $ordner/<seite>.code.
messen() {
  if curl -fsS -o /dev/null --max-time 8 -w '%{speed_download}' "${2%/}/$probe" > "$ordner/$1" 2> "$ordner/$1.fehler"
  then echo 0 > "$ordner/$1.code"
  else echo "$?" > "$ordner/$1.code"
  fi
}
messen rechner "$rechner" &
messen offiziell "$OFFIZIELL" &
wait

# Gültig sind ein ganzer Abruf (0) und einer, den die 8 s abbrachen (28), wenn bis dahin etwas kam. Sonst 0.
tempo() {
  local code
  code="$(cat "$ordner/$1.code")"
  if [ "$code" = 0 ] || [ "$code" = 28 ]; then awk 'BEGIN { v = 0 } NR == 1 { v = $1 + 0 } END { printf "%d", v }' "$ordner/$1"
  else echo 0
  fi
}
kbs() { awk -v b="$1" 'BEGIN { printf "%d kB/s", b / 1000 }'; }
grund() { echo "curl $(cat "$ordner/$1.code"): $(head -c 200 "$ordner/$1.fehler" | tr '\n' ' ')"; }

t_rechner="$(tempo rechner)"
t_offiziell="$(tempo offiziell)"
name_rechner="$(rechnername "$rechner")"
if [ "$t_rechner" = 0 ] && [ "$t_offiziell" = 0 ]; then
  warnen "Keiner der beiden Spiegel lieferte in 8 s ($name_rechner: $(grund rechner); archive.ubuntu.com: $(grund offiziell)). Die Spiegelliste bleibt unverändert."
  cat "$datei"
  exit 0
fi
if [ "$t_rechner" = 0 ]; then warnen "$name_rechner lieferte nicht ($(grund rechner)), archive.ubuntu.com zuerst."; fi
if [ "$t_offiziell" = 0 ]; then warnen "archive.ubuntu.com lieferte nicht ($(grund offiziell)), $name_rechner zuerst."; fi

# Bei Gleichstand bleibt der Spiegel des Rechenzentrums vorn, wie in der Liste des Rechners.
if [ "$t_offiziell" -gt "$t_rechner" ]; then erster="$OFFIZIELL"; zweiter="$rechner"
else erster="$rechner"; zweiter="$OFFIZIELL"
fi

neu="$(mktemp)"
awk -v OFS='\t' -v erster="$erster" -v zweiter="$zweiter" '
  function offiziell(url) { return url ~ /^https?:\/\/archive\.ubuntu\.com\/ubuntu\/?$/ }
  function ist(url, ziel) { return url == ziel || (offiziell(url) && offiziell(ziel)) }
  /^[ \t]*(#|$)/ { print; next }
  {
    if (ist($1, erster)) { rang = 1; da1 = 1 }
    else if (ist($1, zweiter)) { rang = 2; da2 = 1 }
    else if (match($0, /priority:[0-9]+/)) rang = substr($0, RSTART + 9, RLENGTH - 9) + 10
    else { print; next }
    zeile = $0
    if (zeile ~ /priority:[0-9]+/) sub(/priority:[0-9]+/, "priority:" rang, zeile)
    else zeile = zeile "\tpriority:" rang
    print zeile
  }
  END { if (!da1) print erster, "priority:1"; if (!da2) print zweiter, "priority:2" }
' "$datei" > "$neu"
if [ -w "$datei" ]; then cat "$neu" > "$datei"; else sudo cp "$neu" "$datei"; fi
rm -f "$neu"

meldung="Paketspiegel: zuerst $(rechnername "$erster"), Ersatz $(rechnername "$zweiter") ($name_rechner $(kbs "$t_rechner"), archive.ubuntu.com $(kbs "$t_offiziell"))."
echo "$meldung"
zusammenfassung "$meldung"
echo "Spiegelliste für apt ($datei):"
cat "$datei"
