// Gegenproben zu den Unterlagen-Tests (tests/unterlagen.test.mjs). Lauf: node scripts/gegenprobe.mjs unterlagen
const CL = 'Unterlagen: CHANGELOG ohne Modellnamen';
const KOPF = 'Helfer: Modell und Stufe in jeder Anleitung';

export const tests = ['tests/unterlagen.test.mjs'];

// Werkzeug-PR A3: Modellnamen im CHANGELOG, Kopfzeilen der Helfer (07.12.2026).
export const fehler = [
  { kennung: 'a3-changelog-modellname', name: 'Modellname im sichtbaren Text des CHANGELOG', datei: 'CHANGELOG.md',
    alt: '# CHANGELOG\n', neu: '# CHANGELOG\n\n- Schlussprüfung mit Opus nachgeholt.\n', erwartet: [CL] },
  { kennung: 'a3-kopf-stufe-geaendert', name: 'Stufe in der Kopfzeile weicht von CLAUDE.md und Einsatzplan ab', datei: '.claude/agents/bild-recherche.md',
    alt: 'effort: medium\n', neu: 'effort: high\n', erwartet: [KOPF] },
  { kennung: 'a3-kopf-effort-fehlt', name: 'Kopfzeile effort fehlt', datei: '.claude/agents/spieltester.md',
    alt: 'effort: high\n', neu: '', erwartet: [KOPF] },
  { kennung: 'a3-kopf-claude-anders', name: 'CLAUDE.md nennt eine andere Stufe als die Anleitung', datei: 'CLAUDE.md',
    alt: '| sonnet / medium |', neu: '| sonnet / high |', erwartet: [KOPF] },
  { kennung: 'a3-kopf-einsatzplan-anders', name: 'Einsatzplan nennt ein anderes Modell als die Anleitung', datei: 'docs/helfer-einsatzplan.md',
    alt: '| sonnet / medium |', neu: '| opus / medium |', erwartet: [KOPF] },
];
