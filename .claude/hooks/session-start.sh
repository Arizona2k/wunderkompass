#!/bin/bash
# Start-Haken (SessionStart), nur in der Cloud. Läuft bei Start, Fortsetzen, /clear und nach dem Zusammenfassen.
# 1. Node 24 für alle späteren Befehle (sonst ist im Container Node 22 aktiv; CLAUDE.md, „Befehle“).
# 2. Pakete nur nachziehen, wenn sich package.json, Lockfile oder dieses Skript seit der letzten Installation geändert
#    haben (das Start-Skript der Umgebung „wunderkompass“ installiert sie meist schon).
# 3. Nach dem Zusammenfassen an die Regel „Neuer Chat“ erinnern (CLAUDE.md, „Im Chat und beim Sichern“), dazu an Deutsch im Chat und
#    nachgesehene Uhrzeiten: Beides ging nach einer Zusammenfassung schon einmal verloren (Fehlerliste, 01.12.2026).
set -euo pipefail
[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0
cd "${CLAUDE_PROJECT_DIR:-.}"
# Mit node statt jq: node ist sicher da, jq nicht in jeder Umgebung.
quelle=$(node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>{try{process.stdout.write(String(JSON.parse(d).source||""))}catch{}})' 2>/dev/null || true)

if [ -d /opt/node24/bin ]; then
  export PATH="/opt/node24/bin:$PATH"
  zeile='export PATH="/opt/node24/bin:$PATH"'
  if [ -n "${CLAUDE_ENV_FILE:-}" ] && ! grep -qxF "$zeile" "$CLAUDE_ENV_FILE" 2>/dev/null; then echo "$zeile" >> "$CLAUDE_ENV_FILE"; fi
fi

# Vor der Installation, damit ein Fehler beim Installieren den Hinweis nicht verschluckt.
if [ "$quelle" = "compact" ]; then
  echo "Start-Haken: Dieser Chat wurde eben automatisch zusammengefasst. Weiterarbeiten, bis alles fertig ist (gemergt, /nach-merge durch, alles gesichert, nichts läuft mehr); dann kommt immer ein neuer Chat mit der Startnachricht aus STATUS.md, vorher nicht (CLAUDE.md, „Neuer Chat“). Nie mitten in laufenden Prüfungen wechseln. Laufende Hintergrund-Prüfungen und Helfer nicht neu starten, sondern auf ihre Meldung warten. Im Chat weiter nur Deutsch, auch die erste Zwischenmeldung; Uhrzeiten nur aus dem Zeit-Haken oder aus TZ=Europe/Berlin date, nie schätzen."
fi

hashes=node_modules/.session-start.sha256
if ! sha256sum --check --status "$hashes" 2>/dev/null; then
  rm -f "$hashes"
  # Ausgabe nach stderr: stdout käme sonst als Text in den Chat.
  pnpm install --frozen-lockfile >&2
  sha256sum .claude/hooks/session-start.sh package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc > "$hashes" 2>/dev/null || rm -f "$hashes"
fi

exit 0
