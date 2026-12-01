#!/usr/bin/env bash
# Nur für die CI (quality.yml, alle Install-Schritte): erst den schnelleren Ubuntu-Spiegel wählen
# (ci-paketspiegel.sh), dann die Browser mit ihren Systempaketen installieren und die Dauer melden.
# Gewöhnlich dauert die Installation unter 2 Minuten (111 grüne Schritte vom 24.11. bis 01.12.2026: Median 47 s,
# p90 98 s). Ab 3 Minuten kommt eine Warnung in die Zusammenfassung des Laufs: Am 01.12.2026 um 13:12 UTC war der
# Spiegel schon langsam (Installation 6:23, der Lauf blieb grün und fiel niemandem auf), eine Stunde später fiel er
# ganz aus. Die Warnung ist die Vorwarnung, die damals fehlte.
# Aufruf: bash scripts/ci-browser.sh <browser> [<browser> …]
# Test ohne Netz (tests/ci-paketspiegel.test.mjs): pnpm kommt aus PATH, WK_SPIEGELLISTE ersetzt
# /etc/apt/apt-mirrors.txt, WK_WARNUNG_AB_S die 180 s.
set -euo pipefail
if [ "$#" -eq 0 ]; then
  echo "Aufruf: bash scripts/ci-browser.sh <browser> [<browser> …]" >&2
  exit 2
fi
bash "$(dirname "$0")/ci-paketspiegel.sh" "${WK_SPIEGELLISTE:-/etc/apt/apt-mirrors.txt}"
browser="$*"
beginn=$SECONDS
# Dauer und Warnung auch, wenn die Installation scheitert oder abgebrochen wird (Code-Prüfung Beleg-Wächter, k7):
# Gerade dann braucht man sie. Der Exit-Code des Skripts bleibt der der Installation.
melden() {
  local status=$?
  local dauer=$((SECONDS - beginn))
  local meldung="Installation von $browser mit Systempaketen: $((dauer / 60)):$(printf '%02d' $((dauer % 60))) min"
  if [ "$status" -ne 0 ]; then meldung="$meldung, abgebrochen (Exit $status)"; fi
  echo "$meldung"
  if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then echo "- $meldung" >> "$GITHUB_STEP_SUMMARY"; fi
  if [ "$status" -ne 0 ]; then
    echo "::warning title=Paketspiegel::$meldung. Langsamer oder stummer Spiegel? Spiegelwahl oben im Log."
  elif [ "$dauer" -ge "${WK_WARNUNG_AB_S:-180}" ]; then
    echo "::warning title=Paketspiegel::$meldung, gewöhnlich unter 2 min. Ist ein Spiegel langsam? Spiegelwahl oben im Log."
  fi
}
trap melden EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
pnpm exec playwright install --with-deps "$@"
