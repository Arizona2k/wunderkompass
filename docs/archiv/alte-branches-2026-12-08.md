# Alte Branches auf GitHub (Stand 08.12.2026)

Festgehalten in Werkzeug-PR D (PR #145), bevor alte Branches gelöscht werden. Neben `main`, `test-live`, `vorschau` und dem Arbeitsbranch gab es 146 Branches. Geprüft je Branch mit `git merge-base --is-ancestor origin/<branch> origin/test-live` (UTC-Datum des letzten Commits):

- **21 ganz in `test-live`:** Jeder ihrer Commits steckt in `test-live`; Löschen verliert nichts (OK des Nutzers vom 08.12.2026).
- **125 mit eigenen Commits:** bleiben. Darunter die alte Codex-Arbeit aus Oktober und November (der Endstand liegt in `b53f75f`, die einzelnen Commits nur auf diesen Branches), 5 davon sind in `main` enthalten. `claude/tender-goldberg-s4frcq` und `claude/tier-aufloesung-vorbereitung` nie normal mergen (Modellnamen in alten Betreffzeilen, `STATUS.md`).

Eine frühere Zählung (127 ganz in `test-live`) war falsch.

## Ganz in test-live (21)

| Branch | Stand | Datum |
|---|---|---|
| `claude/blissful-hawking-itgss4` | `1cb33666` | 2026-11-23 |
| `claude/charming-brahmagupta-95pzai` | `c7763407` | 2026-11-24 |
| `claude/determined-hamilton-o4ut1r` | `b9859dbe` | 2026-12-01 |
| `claude/epic-hamilton-kvbc80` | `566ba784` | 2026-12-02 |
| `claude/fervent-meitner-asxhow` | `6e417a71` | 2026-11-21 |
| `claude/gracious-hypatia-a2jweq` | `80c93bfe` | 2026-11-30 |
| `claude/great-heisenberg-q2c0fe` | `276d9498` | 2026-12-01 |
| `claude/great-lamport-xlf2fv` | `a2fcb615` | 2026-12-08 |
| `claude/haken-kurzbefehle` | `37c1de47` | 2026-11-30 |
| `claude/inspiring-ptolemy-hiawba` | `52195108` | 2026-12-07 |
| `claude/keen-galileo-nsv86s` | `b2bd887f` | 2026-11-23 |
| `claude/loving-euler-7r1t6p` | `114e7525` | 2026-12-01 |
| `claude/practical-cerf-av0jx4` | `8639e910` | 2026-11-24 |
| `claude/schriften-schritt-2` | `d428b28b` | 2026-11-30 |
| `claude/sleepy-ritchie-amr4s8` | `618f0177` | 2026-12-01 |
| `claude/sweet-ramanujan-gl9yhc` | `19242d30` | 2026-11-21 |
| `claude/tender-mccarthy-qz5aob` | `102a1492` | 2026-11-24 |
| `claude/trusting-galileo-ck3o23` | `eec7f58e` | 2026-11-24 |
| `claude/wunderkompass-weiter-ggbzba` | `edb9a658` | 2026-12-08 |
| `claude/wunderkompass-weiter-tz194g` | `23a47078` | 2026-11-25 |
| `claude/zealous-bell-6g9150` | `d28a1b79` | 2026-12-07 |

## Mit eigenen Commits (125)

| Branch | Stand | Datum | in `main` |
|---|---|---|---|
| `claude/tender-goldberg-s4frcq` | `4d550048` | 2026-11-30 | nein |
| `claude/tier-aufloesung-vorbereitung` | `7294e140` | 2026-11-30 | nein |
| `codex/agent-system-2026-10-09` | `7d04b3f7` | 2026-10-09 | ja |
| `codex/connected-discoveries-2026-10-09` | `729564f3` | 2026-10-09 | nein |
| `codex/fix-vercel-baseline-2026-10-09` | `aa7fcf9e` | 2026-10-09 | ja |
| `codex/individual-challenge-hints-2026-10-09` | `ca4a79ff` | 2026-10-09 | nein |
| `codex/master-quality-2026-10-09` | `96cdcb7f` | 2026-10-09 | nein |
| `codex/privacy-audit-2026-10-17` | `35a7ed7e` | 2026-10-17 | nein |
| `codex/quality-ci-2026-10-09` | `488de9f4` | 2026-10-09 | ja |
| `codex/test-release-2026-10-09` | `12783c61` | 2026-10-09 | nein |
| `codex/vercel-e2e-2026-10-09` | `ae2af4f5` | 2026-10-09 | ja |
| `codex/write-permission-probe-2026-10-09` | `8708c5b5` | 2026-10-09 | ja |
| `codex/wunderkompass-animal-diagnostics-2026-10-25` | `85a1de6d` | 2026-10-25 | nein |
| `codex/wunderkompass-animal-photos-chronicle-2026-10-20` | `03990fed` | 2026-10-20 | nein |
| `codex/wunderkompass-animal-save-compatibility-2026-10-20` | `4c13b524` | 2026-10-21 | nein |
| `codex/wunderkompass-animal-transfer-2026-10-24` | `8bcae39e` | 2026-10-25 | nein |
| `codex/wunderkompass-animal-wave-2026-10-18` | `f7238982` | 2026-10-20 | nein |
| `codex/wunderkompass-animal-workshops-solar-labels-2026-10-17` | `1dcaaffd` | 2026-10-17 | nein |
| `codex/wunderkompass-audit-learning-2026-10-30` | `a7a7e8fc` | 2026-10-30 | nein |
| `codex/wunderkompass-audit-process-2026-10-24` | `d6e65300` | 2026-10-24 | nein |
| `codex/wunderkompass-audit-safety-2026-10-24` | `f9141f24` | 2026-10-24 | nein |
| `codex/wunderkompass-audit-ui-2026-10-29` | `ff557c00` | 2026-10-29 | nein |
| `codex/wunderkompass-book-astronomy-2026-11-01` | `19284b0e` | 2026-11-01 | nein |
| `codex/wunderkompass-book-cells-2026-10-31` | `2b6bd4f6` | 2026-10-31 | nein |
| `codex/wunderkompass-book-connections-2026-11-02` | `92c73631` | 2026-11-02 | nein |
| `codex/wunderkompass-book-digital-2026-11-01` | `08d7acbd` | 2026-11-01 | nein |
| `codex/wunderkompass-book-ecology-2026-11-01` | `c3c20aeb` | 2026-11-02 | nein |
| `codex/wunderkompass-book-genetics-2026-10-31` | `c40d1794` | 2026-10-31 | nein |
| `codex/wunderkompass-book-heat-2026-10-28` | `05145925` | 2026-10-28 | nein |
| `codex/wunderkompass-book-measurement-2026-10-27` | `25a16aa3` | 2026-10-27 | nein |
| `codex/wunderkompass-book-measurement-2026-10-31` | `643a370c` | 2026-11-01 | nein |
| `codex/wunderkompass-book-mechanics-2026-10-31` | `3758bbb4` | 2026-10-31 | nein |
| `codex/wunderkompass-bronze-history-2026-10-25` | `a328721e` | 2026-10-25 | nein |
| `codex/wunderkompass-bronze-independent-2026-10-25` | `40e4c63a` | 2026-10-25 | nein |
| `codex/wunderkompass-building-media-2026-10-25` | `0d19f115` | 2026-10-25 | nein |
| `codex/wunderkompass-building-originals-2026-10-23` | `e0690916` | 2026-10-24 | nein |
| `codex/wunderkompass-calm-links-2026-10-10` | `e0275920` | 2026-10-10 | nein |
| `codex/wunderkompass-card-design-2026-10-09` | `3b801f24` | 2026-10-10 | nein |
| `codex/wunderkompass-chronicle-lab-confirmation-2026-10-18` | `c8545551` | 2026-10-18 | nein |
| `codex/wunderkompass-continents-countries-reviewed-2026-10-21` | `9ecaf1e9` | 2026-10-21 | nein |
| `codex/wunderkompass-current-orders-2026-10-26` | `a831e999` | 2026-10-26 | nein |
| `codex/wunderkompass-design-direction-2026-10-25` | `32f36ca5` | 2026-10-25 | nein |
| `codex/wunderkompass-desktop-public-2026-10-27` | `ce021a80` | 2026-10-27 | nein |
| `codex/wunderkompass-discovery-2026-10-09` | `216c50b1` | 2026-10-09 | nein |
| `codex/wunderkompass-discovery-design-2026-10-25` | `30069d2b` | 2026-10-26 | nein |
| `codex/wunderkompass-electrical-originals-2026-10-23` | `62620735` | 2026-10-23 | nein |
| `codex/wunderkompass-engine-isolation-public-2026-10-24` | `e0690916` | 2026-10-24 | nein |
| `codex/wunderkompass-excellence-3-5-2026-10-13` | `b8795c84` | 2026-10-13 | nein |
| `codex/wunderkompass-excellence-content-2026-10-13` | `d97dddab` | 2026-10-18 | nein |
| `codex/wunderkompass-factual-precision-2026-10-26` | `75b7e980` | 2026-10-26 | nein |
| `codex/wunderkompass-failure-artifacts-2026-10-25` | `3778dc6c` | 2026-10-25 | nein |
| `codex/wunderkompass-fallback-return-2026-11-03` | `bfaaec07` | 2026-11-04 | nein |
| `codex/wunderkompass-foundation-2a-2026-10-11` | `9e4e6f50` | 2026-10-11 | nein |
| `codex/wunderkompass-geography-facts-2026-10-21` | `9f477f15` | 2026-10-21 | nein |
| `codex/wunderkompass-handoff-2026-10-25` | `a0d644a3` | 2026-10-25 | nein |
| `codex/wunderkompass-handoff-2026-10-26` | `15d37305` | 2026-10-26 | nein |
| `codex/wunderkompass-history-evidence-2026-10-20` | `ed734054` | 2026-10-20 | nein |
| `codex/wunderkompass-history-evidence-2026-11-08` | `7e00bd04` | 2026-11-12 | nein |
| `codex/wunderkompass-history-polish-2026-10-11` | `e61385d3` | 2026-10-11 | nein |
| `codex/wunderkompass-home-public-2026-10-27` | `b9f936e0` | 2026-10-27 | nein |
| `codex/wunderkompass-home-updates-2026-10-10` | `ba771a60` | 2026-10-11 | nein |
| `codex/wunderkompass-invention-originals-2026-10-23` | `74ae8382` | 2026-10-23 | nein |
| `codex/wunderkompass-journey-diagrams-2026-10-20` | `3b870ec8` | 2026-10-20 | nein |
| `codex/wunderkompass-journey-support-2026-10-17` | `3f85694e` | 2026-10-16 | nein |
| `codex/wunderkompass-lab-feedback-2026-10-17` | `f5186216` | 2026-10-17 | nein |
| `codex/wunderkompass-landscapes-climate-integrated-2026-10-23` | `078fe34c` | 2026-10-23 | nein |
| `codex/wunderkompass-landscapes-climate-restored-2026-10-22` | `47628cb0` | 2026-10-22 | nein |
| `codex/wunderkompass-learning-chapters-transfer-2026-10-21` | `bf0792ca` | 2026-10-22 | nein |
| `codex/wunderkompass-light-earth-models-2026-10-28` | `0316a26e` | 2026-10-28 | nein |
| `codex/wunderkompass-media-illustrations-2026-10-24` | `af467bbb` | 2026-10-25 | nein |
| `codex/wunderkompass-media-integration-2026-10-25` | `38044d60` | 2026-10-25 | nein |
| `codex/wunderkompass-media-origin-2026-10-25` | `89c60e9e` | 2026-10-25 | nein |
| `codex/wunderkompass-modern-navigation-2026-10-26` | `83a0a9e2` | 2026-10-26 | nein |
| `codex/wunderkompass-native-navigation-checkpoint-2026-10-24` | `bfa0232d` | 2026-10-24 | nein |
| `codex/wunderkompass-native-return-2026-10-30` | `272a2a74` | 2026-10-30 | nein |
| `codex/wunderkompass-nature-2026-11-02` | `f8e1153d` | 2026-11-03 | nein |
| `codex/wunderkompass-nature-protect-reviewed-2026-10-21` | `bd337939` | 2026-10-21 | nein |
| `codex/wunderkompass-navigation-2026-10-11` | `073a2bf2` | 2026-10-11 | nein |
| `codex/wunderkompass-no-news-final-2026-10-18` | `1eb89729` | 2026-10-18 | nein |
| `codex/wunderkompass-offline-3-5-2026-10-16` | `bd906205` | 2026-10-16 | nein |
| `codex/wunderkompass-offline-rendered-layout-2026-10-24` | `54d61164` | 2026-10-24 | nein |
| `codex/wunderkompass-optics-learning-2026-10-20` | `1803ae3c` | 2026-10-20 | nein |
| `codex/wunderkompass-package-2b-2026-10-11` | `dfc0bc49` | 2026-10-12 | nein |
| `codex/wunderkompass-package-2c-2026-10-12` | `6f0730f6` | 2026-10-12 | nein |
| `codex/wunderkompass-package-3-2026-10-12` | `e5a89c56` | 2026-10-12 | nein |
| `codex/wunderkompass-particle-book-2026-10-29` | `74371c3d` | 2026-10-29 | nein |
| `codex/wunderkompass-pass-2026-10-10` | `14b3159d` | 2026-10-10 | nein |
| `codex/wunderkompass-pass-polish-2026-10-10` | `b672c356` | 2026-10-10 | nein |
| `codex/wunderkompass-people-evidence-2026-10-25` | `60500bb2` | 2026-10-26 | nein |
| `codex/wunderkompass-people-fourteen-2026-11-04` | `b2ac9b37` | 2026-11-05 | nein |
| `codex/wunderkompass-people-retained-2026-11-05` | `0c9d0f11` | 2026-11-07 | nein |
| `codex/wunderkompass-people-two-reviewed-2026-10-21` | `84da95f3` | 2026-10-21 | nein |
| `codex/wunderkompass-photo-back-checkpoint-2026-10-23` | `4efaa81d` | 2026-10-23 | nein |
| `codex/wunderkompass-photo-back-checkpoint-2026-10-24` | `84169566` | 2026-10-24 | nein |
| `codex/wunderkompass-planet-chapters-2026-10-28` | `823557d6` | 2026-10-28 | nein |
| `codex/wunderkompass-planet-inside-prepared-2026-10-21` | `a984022f` | 2026-10-21 | nein |
| `codex/wunderkompass-playground-2026-10-26` | `ce8f2ad7` | 2026-10-26 | nein |
| `codex/wunderkompass-playground-2026-10-27` | `894ff9c8` | 2026-10-27 | nein |
| `codex/wunderkompass-pr-review-rules-2026-10-09` | `a6e513e4` | 2026-10-09 | nein |
| `codex/wunderkompass-pr55-route-return-repair-2026-10-22` | `ae993f17` | 2026-10-23 | nein |
| `codex/wunderkompass-pr62-completion-2026-10-25` | `86ab652b` | 2026-10-25 | nein |
| `codex/wunderkompass-pr62-review-storage-2026-10-25` | `8bcae39e` | 2026-10-25 | nein |
| `codex/wunderkompass-pr95-timbuktu-source-checkpoint-2026-11-12` | `c287ce12` | 2026-11-12 | nein |
| `codex/wunderkompass-prepared-search-2026-10-17` | `37ce320f` | 2026-10-17 | nein |
| `codex/wunderkompass-quality-handoff-2026-10-16` | `6f5489fe` | 2026-10-16 | nein |
| `codex/wunderkompass-readable-journey-sources-2026-10-17` | `9c1ecf8b` | 2026-10-17 | nein |
| `codex/wunderkompass-redesign-foundation-2026-10-28` | `c3b99704` | 2026-10-28 | nein |
| `codex/wunderkompass-science-originals-2026-10-23` | `70bfc9dd` | 2026-10-23 | nein |
| `codex/wunderkompass-science-originals-public-2026-10-24` | `5529a4c1` | 2026-10-24 | nein |
| `codex/wunderkompass-science-pass-tabs-checkpoint-d150120-2026-10-23` | `e956e274` | 2026-10-24 | nein |
| `codex/wunderkompass-search-checkpoint-2026-10-17` | `e15e8393` | 2026-10-17 | nein |
| `codex/wunderkompass-seasons-ocean-reviewed-2026-10-21` | `7babc993` | 2026-10-21 | nein |
| `codex/wunderkompass-seismograph-link-2026-10-24` | `8e70f858` | 2026-10-24 | nein |
| `codex/wunderkompass-seismograph-media-2026-10-25` | `7a3e55e7` | 2026-10-25 | nein |
| `codex/wunderkompass-sewing-media-2026-10-25` | `525252df` | 2026-10-25 | nein |
| `codex/wunderkompass-solar-public-2026-10-27` | `6892c9ca` | 2026-10-27 | nein |
| `codex/wunderkompass-spielplatz-2026-10-11` | `47754f9a` | 2026-10-11 | nein |
| `codex/wunderkompass-sydney-geometry-2026-10-25` | `a9679675` | 2026-10-25 | nein |
| `codex/wunderkompass-test-quality-setup-2026-10-17` | `8d1152b4` | 2026-10-17 | nein |
| `codex/wunderkompass-update-chronik-2026-10-16` | `a33b898f` | 2026-10-16 | nein |
| `codex/wunderkompass-water-book-2026-10-29` | `7d26bd01` | 2026-10-29 | nein |
| `codex/wunderkompass-water-photosynthesis-2026-11-07` | `8847fd04` | 2026-11-08 | nein |
| `codex/wunderkompass-water-weather-reviewed-2026-10-21` | `154c2e05` | 2026-10-21 | nein |
| `codex/wunderkompass-world-games-reviewed-2026-10-21` | `6d8daa59` | 2026-10-21 | nein |
| `wk-vercel-e2e-37969985477-1` | `4b73cdb4` | 2026-10-09 | nein |
