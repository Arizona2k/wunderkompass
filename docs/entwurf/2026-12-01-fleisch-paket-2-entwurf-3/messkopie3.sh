#!/bin/bash
# Baut die Messkopie neu3/ frisch aus origin/test-live und wendet entwurf-3.json an (Fleisch-Paket 2, Entwurf 3).
# Arbeitsordner im Scratchpad mit entwurf-2.json (aus ../2026-12-01-fleisch-paket-2-entwurf-2/) und diesen Skripten.
S=${S:?S auf einen Arbeitsordner im Scratchpad setzen}
export PATH=/opt/node24/bin:$PATH
set -e
cd "$S" && node entwurf-3-bauen.cjs >/dev/null
rm -rf "${S:?}/neu3" && mkdir -p "$S/neu3"
git -C /home/user/wunderkompass archive origin/test-live | tar -x -C "$S/neu3"
ln -s /home/user/wunderkompass/node_modules "$S/neu3/node_modules"
node anwenden3.cjs "$S/neu3" entwurf-3.json
node tipp-anwenden3.cjs "$S/neu3" entwurf-3.json
