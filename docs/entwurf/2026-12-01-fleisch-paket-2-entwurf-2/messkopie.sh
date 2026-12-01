#!/bin/bash
# Baut eine frische Messkopie aus origin/test-live und wendet entwurf-2.json an (Fleisch-Paket 2, Entwurf 2).
S=/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2b
export PATH=/opt/node24/bin:$PATH
cd $S && node entwurf-bauen.cjs >/dev/null && rm -rf $S/neu && mkdir -p $S/neu && git -C /home/user/wunderkompass archive origin/test-live | tar -x -C $S/neu && ln -s /home/user/wunderkompass/node_modules $S/neu/node_modules && node anwenden.cjs $S/neu entwurf-2.json && node tipp-anwenden.cjs $S/neu
