#!/bin/bash
# Baut eine frische Messkopie aus 114e752 und wendet entwurf.json an.
S=/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2
export PATH=/opt/node24/bin:$PATH
cd $S/skripte && node entwurf-bauen.cjs >/dev/null && rm -rf $S/neu && mkdir -p $S/neu && git -C /home/user/wunderkompass archive 114e752 | tar -x -C $S/neu && ln -s /home/user/wunderkompass/node_modules $S/neu/node_modules && node anwenden.cjs $S/neu entwurf.json
