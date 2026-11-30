#!/usr/bin/env node
// Zeit- und Limit-Haken (UserPromptSubmit). Gibt jeder Nachricht des Nutzers zwei Dinge mit:
//   - die deutsche Uhrzeit, damit Zeiten im Chat stimmen (Wunsch des Nutzers; Container-Uhr läuft auf UTC),
//   - bei einer hohen Prozentzahl (z. B. „90 %“, „87,5 Prozent“) oder dem Wort „Nutzungslimit“ den Hinweis auf /sichern.
//     Lieber einmal zu oft: Der Hinweis sagt selbst, dass er bei anderen Prozentzahlen nicht gilt.
// Blockiert nie (immer Exit 0). Auf „Go“ oder das bloße Wort „Limit“ reagiert er bewusst nicht (Vercel-Limit u. a.),
// und auch nicht auf Prozentzahlen in Helferberichten und Hintergrund-Meldungen (`<agent-message>`, `<task-notification>`).
import { readFileSync } from 'node:fs';

let prompt = '';
try { prompt = String(JSON.parse(readFileSync(0, 'utf8')).prompt ?? ''); } catch { /* ohne Eingabe weiter */ }

const zeit = new Intl.DateTimeFormat('de-DE', {
  timeZone: 'Europe/Berlin', weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
}).format(new Date());
const teile = [`Deutsche Zeit: ${zeit}.`];
// Berichte von Helfern und Hintergrund-Meldungen kommen als eigene Runde an und enthalten oft Prozentzahlen. Sie stammen
// nicht vom Nutzer (Fehlalarm vom 30.11.2026). Geprüft wird nur, was nach dem Entfernen dieser Blöcke übrig bleibt.
const eigeneWorte = prompt
  .replace(/<agent-message\b[\s\S]*?(<\/agent-message>|$)/gi, ' ')
  .replace(/<task-notification\b[\s\S]*?(<\/task-notification>|$)/gi, ' ');
if (/\b(8[5-9]|9\d|100)([,.]\d+)?\s?(%|prozent)/i.test(eigeneWorte) || /nutzungslimit/i.test(eigeneWorte)) {
  teile.push('Die Nachricht nennt eine hohe Prozentzahl oder das Nutzungslimit. Falls damit der Stand des Nutzungslimits gemeint ist: sofort /sichern (alles committen und pushen, STATUS.md nachführen), dann kurz sagen, was als Nächstes käme (CLAUDE.md, „Laufend sichern“). Steht ein „Go“ dabei, danach weitermachen. Geht es um etwas anderes (z. B. „85 % Wasser“), den Hinweis übergehen.');
}
process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: teile.join(' ') } }));
process.exit(0);
