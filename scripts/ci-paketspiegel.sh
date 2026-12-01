#!/usr/bin/env bash
# Nur für die CI (quality.yml, vor „playwright install --with-deps“): Ubuntu-Pakete vom offiziellen Spiegel holen.
# Die GitHub-Rechner bringen einen Spiegel ihres Rechenzentrums mit (Azure oder AWS, z. B. us-east-2.ec2) mit
# Priorität 1. Gilt für den offiziellen Spiegel dieselbe Priorität, verteilt apt die Pakete auf beide. Am 24.11.2026
# lieferte der AWS-Spiegel so 170 kB/s: 13½ Minuten im Pflicht-Check, der nur 20 hat (Lauf 45330432651).
# Darum hat nur der offizielle Spiegel Priorität 1. Alle anderen bleiben in ihrer Reihenfolge als Ersatz dahinter:
# alte Priorität + 10; Einträge ohne Priorität sind für apt schon die letzten und bleiben, wie sie sind. Ein zweiter
# Aufruf schiebt die Ersatzspiegel nur weiter nach hinten. Alle Spiegel liefern dieselben signierten Pakete.
# Antwortet der offizielle Spiegel gar nicht, bleibt die Liste, wie sie ist: Am 01.12.2026 wartete apt bei jedem
# Paket 15 s auf ihn, bevor es den Ersatz nahm, und alle drei Browser-Jobs liefen in die 20-Minuten-Grenze
# (PR #127, Lauf 46665612991). Die Probe holt eine kleine Datei des Spiegels; WK_SPIEGEL_PROBE ersetzt ihre Adresse
# (für Proben von Hand). Gegen einen langsamen, aber erreichbaren Spiegel hilft sie nicht.
# Aufruf: bash scripts/ci-paketspiegel.sh [spiegelliste]   (ohne Angabe /etc/apt/apt-mirrors.txt)
set -euo pipefail
datei="${1:-/etc/apt/apt-mirrors.txt}"
if [ ! -f "$datei" ]; then
  echo "Keine Spiegelliste ($datei): apt nutzt seine Standardquellen."
  exit 0
fi
codename="$( (. /etc/os-release && echo "${VERSION_CODENAME:-}") 2>/dev/null || true)"
probe="${WK_SPIEGEL_PROBE:-https://archive.ubuntu.com/ubuntu/dists/${codename:-noble}/InRelease}"
if ! curl -fsS --max-time 10 --retry 1 -o /dev/null "$probe"; then
  echo "Offizieller Spiegel antwortet nicht ($probe): Spiegelliste bleibt unverändert."
  cat "$datei"
  exit 0
fi
neu="$(mktemp)"
awk -v OFS='\t' '
  /^[ \t]*(#|$)/ { print; next }
  {
    if ($1 ~ /^https?:\/\/archive\.ubuntu\.com\/ubuntu\/?$/) { gefunden = 1; rang = 1 }
    else if (match($0, /priority:[0-9]+/)) rang = substr($0, RSTART + 9, RLENGTH - 9) + 10
    else { print; next }
    zeile = $0
    if (zeile ~ /priority:[0-9]+/) sub(/priority:[0-9]+/, "priority:" rang, zeile)
    else zeile = zeile "\tpriority:" rang
    print zeile
  }
  END { if (!gefunden) print "https://archive.ubuntu.com/ubuntu/", "priority:1" }
' "$datei" > "$neu"
if [ -w "$datei" ]; then cat "$neu" > "$datei"; else sudo cp "$neu" "$datei"; fi
rm -f "$neu"
echo "Spiegelliste für apt ($datei):"
cat "$datei"
