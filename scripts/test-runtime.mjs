import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Git wie auf dem Runner der CI, für jeden Lauf von `pnpm test`: im Container, im Push-Wächter (er startet das
// `test`-Skript des Commits), in `pnpm run check`, in der Gegenprobe und in der CI. Wirkt auch in den Prozessen der
// Testdateien und in allem, was sie starten. Dieselbe Umgebung bekommen alle, die diese Datei laden: der Browser-Runner
// (tests/browser/run.mjs), einige Browser-Suiten und scripts/foto-einbau.mjs (Code-Prüfung B1, S4; für deren `git`-Aufrufe
// geprüft, dass sich nichts ändert). Anlass: später Fund im Pflicht-Check von PR #140 (Wegwerf-Repository
// ohne eigenen Namen; der Container hat ihn global, der Runner nicht; Technik-Prüfung zum späten Fund von E).
// - Keine globale und keine System-Datei (/root/.gitconfig mit Name, Mail und Signatur; /etc/gitconfig mit LFS-Filtern).
// - Keine geerbten GIT_*-Angaben: Der Container setzt GIT_EDITOR=true (ein `git commit` ohne -m liefe still durch und
//   hielte auf dem Runner an) und über GIT_CONFIG_COUNT Einstellungen von der Befehlszeile.
// Bekannte Unterschiede, die das nicht abdeckt:
// - Programme: Der Runner hat andere (parallel, busybox; tests/haken-schalter.test.mjs vergleicht nur, was es gibt).
// - Benutzer: Der Container läuft als root, der Runner als `runner`. Ein Test auf fehlende Rechte (chmod 000) ist im
//   Container blind; der Weg mit dem Ersatz-sudo in tests/ci-systempakete.test.mjs läuft nur auf dem Runner.
// - Node liegt im Container unter /opt/node24/bin, auf dem Runner kommt es von setup-node.
// - Netz: Der Container geht über einen Proxy; Unit-Tests brauchen kein Netz.
// - Checkout: Der Runner holt nur den letzten Commit; kein Test liest den Verlauf des echten Repositorys.
// `tests/haken.test.mjs` setzt GIT_CONFIG_GLOBAL zusätzlich selbst, damit `node --test tests/haken.test.mjs` ohne
// diese Datei genauso läuft. Sperrklinke: tests/test-runtime.test.mjs.
for (const name of Object.keys(process.env)) if (name.startsWith('GIT_')) delete process.env[name];
process.env.GIT_CONFIG_GLOBAL = '/dev/null';
process.env.GIT_CONFIG_NOSYSTEM = '1';

registerHooks({resolve(specifier,context,next){
 if(specifier.startsWith('.')&&!/\.[a-z]+$/.test(specifier)){
  for(const extension of ['.ts','.tsx']){const candidate=new URL(specifier+extension,context.parentURL);if(existsSync(fileURLToPath(candidate)))return next(candidate.href,context);}
 }
 return next(specifier,context);
},
// Vite importiert JSON ohne `with {type:'json'}`. Damit Tests dieselben App-Dateien laden können,
// ergänzt dieser Hook das Attribut für .json-Dateien.
load(url,context,next){
 if(url.endsWith('.json'))return next(url,{...context,importAttributes:{...context.importAttributes,type:'json'}});
 return next(url,context);
}});
