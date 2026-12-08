// Reihenfolge der parallelen Suiten bei --jobs > 1: die längste zuerst, damit am Ende nicht eine lange Suite allein
// läuft, während die andere Bahn schon frei ist (Verlauf der Ideen-Sammlung, „Große lokale Läufe mit `--jobs 2`“).
// Die Dauern kommen aus .qa-output/browser/zeiten-verlauf.jsonl (eine Zeile je Lauf, run.mjs schreibt sie). Fehlt dort
// eine lange Suite (jeder neue Chat beginnt mit leerem Verlauf), gilt ihre Dauer aus ERSATZ (Code-Prüfung B1, S1).
// Kennt keine Suite der Liste eine Dauer (z. B. der CI-Satz in einem frischen Container), bleibt die Reihenfolge aus suites.mjs.

// Ersatzdauern der langen Suiten, die bei --jobs > 1 parallel laufen (solo-Suiten wie offline-resilience laufen ohnehin
// danach allein): Sekunden nacheinander in CI-Lauf 262 (23.11.2026), dieselben Zahlen wie in shards.mjs.
export const ERSATZ = {
  chromium: {journeys: 2082, 'engine-journeys': 741, core: 718, animals: 462},
  firefox: {'engine-journeys': 1177, animals: 526},
  webkit: {'engine-journeys': 899, animals: 458},
};

// So lange gilt eine Suite ohne Dauer (neu, oder im Verlauf und in ERSATZ nicht da): nach den langen Suiten, vor den
// kurzen. Eine neue lange Suite startet so noch früh genug; nach ihrem ersten Lauf steht ihre Dauer im Verlauf.
export const UNBEKANNT_S = 300;

// Jüngste Dauer je Suite für `engine` aus dem Text von zeiten-verlauf.jsonl. Es zählen nur bestandene Suiten aus
// Läufen gegen den eigenen Build ohne Bremse: Ein Stresslauf (`stresslaufMs`), eine Tastenpause (`tastenPauseMs`) oder ein
// Lauf gegen eine Adresse (`adresse`, Netz) verschiebt die Dauern ungleich. Kaputte Zeilen (abgebrochener Schreibvorgang) werden übersprungen.
export function dauernAusVerlauf(text, engine) {
  const dauern = new Map();
  for (const zeile of String(text ?? '').split('\n')) {
    if (!zeile.trim()) continue;
    let lauf;
    try {
      lauf = JSON.parse(zeile);
    } catch {
      continue;
    }
    if (lauf?.stresslaufMs || lauf?.tastenPauseMs || lauf?.adresse || !Array.isArray(lauf?.suiten)) continue;
    for (const suite of lauf.suiten) {
      if (suite?.browser === engine && suite.bestanden === true && Number.isFinite(suite.sekunden)) dauern.set(suite.name, suite.sekunden);
    }
  }
  return dauern;
}

// Dauern aus dem Verlauf, ergänzt um ERSATZ für `engine`; der Verlauf geht vor.
export function mitErsatz(dauern, engine) {
  return new Map([...Object.entries(ERSATZ[engine] ?? {}), ...dauern]);
}

// Absteigend nach Dauer; eine Suite ohne Dauer zählt als UNBEKANNT_S, gleich lange behalten ihre Reihenfolge.
export function laengsteZuerst(suites, dauern) {
  const dauer = suite => dauern.get(suite.name) ?? UNBEKANNT_S;
  return suites.map((suite, index) => ({suite, index}))
    .sort((a, b) => dauer(b.suite) - dauer(a.suite) || a.index - b.index)
    .map(({suite}) => suite);
}

// Die Reihenfolge für run.mjs aus dem Text von zeiten-verlauf.jsonl. `dauern` ist null, wenn keine Suite der Liste eine
// Dauer kennt; dann bleibt die Liste, wie sie ist. `ausVerlauf` sagt fürs Log, welche Dauer gemessen ist.
export function ordne(liste, verlaufText, engine) {
  const ausVerlauf = dauernAusVerlauf(verlaufText, engine);
  const dauern = mitErsatz(ausVerlauf, engine);
  if (!liste.some(suite => dauern.has(suite.name))) return {liste, dauern: null, ausVerlauf};
  return {liste: laengsteZuerst(liste, dauern), dauern, ausVerlauf};
}
