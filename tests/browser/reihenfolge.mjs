// Reihenfolge der parallelen Suiten bei --jobs > 1: die längste zuerst, damit am Ende nicht eine lange Suite allein
// läuft, während die andere Bahn schon frei ist (BACKLOG, „Große lokale Läufe mit --jobs 2“).
// Die Dauern kommen aus .qa-output/browser/zeiten-verlauf.jsonl (eine Zeile je Lauf, run.mjs schreibt sie).
// Ohne Verlauf (frischer Container, CI-Runner) bleibt die Reihenfolge aus suites.mjs.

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

// Suiten ohne bekannte Dauer zuerst (in ihrer Reihenfolge: eine neue Suite kann lang sein), dann die bekannten
// absteigend nach Dauer; gleich lange behalten ihre Reihenfolge.
export function laengsteZuerst(suites, dauern) {
  const neu = suites.filter(suite => !dauern.has(suite.name));
  const bekannt = suites.filter(suite => dauern.has(suite.name));
  return [...neu, ...bekannt.map((suite, index) => ({suite, index}))
    .sort((a, b) => dauern.get(b.suite.name) - dauern.get(a.suite.name) || a.index - b.index)
    .map(({suite}) => suite)];
}
