# Code-Nachprüfung zu PR #148: Korrektur der nummerierten Legende (09.12.2026)

Bericht des `code-pruefer` (opus/high), ungekürzt. Auftrag nach dem [Vorausdenken](2026-12-09-technik-vorausdenken-pr148.md), D2: Die Korrektur `5688d1c` hatte noch kein Helfer gesehen. Geprüft: `git diff 1e9d304..5688d1c -- app tests components lib scripts build`. Kopf-SHA zu Beginn: `5688d1c`. Am Ende: `af7197d`. Dazwischen kam nur `af7197d` („Vorausdenken zu PR #148“), und der ändert ausschließlich Unterlagen und `.claude/agents/technik-pruefer.md`. Code und Tests sind in beiden Ständen gleich. Im Anhang stehen die Proben-Skripte beider Helfer (sie lagen im Scratchpad). Was daraus wurde, steht am Ende.

## 1. Ergebnis

**Bereit.** Ich habe nichts gefunden, das den Merge blockiert oder vorher behoben werden muss. Es gibt zwei kleine Befunde für später.

## 2. Befunde

**Kritisch:** keine.
**Wichtig:** keine.

**Klein**

- **K1, `tests/browser/wissenskarte.mjs:156-157`: Der Test hängt daran, dass der Komet kein Foto hat.**
  - Er wartet auf `[data-science-diagram="comet"] .science-keyed-labels li`.
  - Die Zeichnung erscheint nur, solange `science-comet` kein `image` hat (`app/kern/karte/kartenbild.tsx:22,36`; heute bei allen fünf Karten mit nummerierter Legende `undefined`).
  - Nach der Bildregel („immer zuerst freie Originale“) bekommt der Komet über den Bilder-Strang wahrscheinlich ein Commons-Foto. Dann wird der Schritt nach 10 s mit einem nackten Playwright-Timeout rot, statt die Ursache zu nennen (Regel 9).
  - Vorschlag: vorher `assert.equal(await page.locator('[data-bildart]').first().getAttribute('data-bildart'), 'zeichnung', 'Komet zeigt keine Zeichnung mehr (Foto?), andere Karte mit nummerierter Legende wählen')`. Oder die Karte aus `keyedMarkers` wählen, nachdem die Liste exportiert ist, nur unter Karten ohne `image`.
- **K2: Die Tagesentdeckung zeigt dieselbe Legende ohne eigenen Testschritt (nicht gemessen).**
  - Die fünf Karten liegen in der Wissenschafts-Gruppe der Tagesentdeckung (`app/discovery-selection.ts:16-17`, Pool aus allen `WORLD_INDEX`). Dort erscheint die nummerierte Legende ebenfalls, über `DiscoveryTopicMedia` → `ScienceDiagram preview`, also nicht kompakt.
  - Laut CSS gilt die Korrektur dort genauso: `.discovery-daily .topic-illustration .topic-diagram-label` setzt nur `color`. Gemessen ist das nicht.
  - Kein Merge-Thema. Eine Zeile im BACKLOG reicht, oder ein Fall mit `festeTagesentdeckung(context, 'world:science-comet')` in `nummerierteLegendeLinks`.

### Antworten auf die Fragen

**Frage 1: Gewinnt die neue Regel ungewollt?** Nein.
- Die Regel steht in `app/science-diagram.css:13`, Spezifität 0,3,0. Sie setzt `display:flex`, `align-items`, `gap`, `text-align:left` und `padding:0`.
- `science-keyed-labels` wird nur bei `!compact` gezeichnet (`app/science-diagram.tsx:48`), und nur für `heat-transfer`, `elasticity`, `symmetry`, `cell` und `comet` (`:22`).
- Die Wege im Einzelnen:
  - **Wissenskarte:** Kartenkopf über `Kartenbild groesse="gross"` → `TopicIllustration compact={false}`. Hier ist die Legende sichtbar. Gewollt verliert nur `.topic-illustration .topic-diagram-label` (`app/article-atlas.css:7`, 0,2,0) bei `text-align` und `padding`.
  - **„Dazu passt“:** `groesse="kachel"` → kompakt (`app/kern/karte/dazu-passt.tsx:62`, `kartenbild.tsx:36`), also keine Legende im DOM. `.dazu-passt-bild .topic-diagram-label{display:none}` (`karte.css:279`, 0,2,0) würde zwar verlieren, trifft aber nichts. Das stimmt mit D2 im Vorausdenken-Bericht überein. Die Lage ist latent: Zeigt eine Kachel je Legenden, gewinnt `display:flex`.
  - **Welt-Übersicht (TopicTile):** kompakt (`app/world-view.tsx:43`), also keine Legende.
  - **Startseite „Eine Frage. Zwei Welten.“:** Keine der fünf Karten steht in `app/discovery-connections.json` oder `app/discovery-data.ts` (je 0 Treffer). Auch `HOME_MOTIFS` scheidet aus, denn sie verlangen ein `image`. Selbst wenn eine dort erschiene, gibt es keinen Widerspruch: `.discovery-pair .science-diagram-labels .topic-diagram-label` (0,3,0, später im CSS) setzt ebenfalls `padding:0`.
  - **Tagesentdeckung:** Die Legende ist möglich (siehe K2). Es gibt keine Gegenregel für `text-align` oder `padding`. Damit gilt dort wieder der Stand von `test-live`, wo `science-diagram.css` als nachgeladener Chunk hinter `article-atlas.css` stand.
  - **Wissensbuch:** Es bindet weder `ScienceDiagram` noch `TopicIllustration` ein. Ich habe beide Schreibweisen der Importe gesucht.
- Gleichstand-Probe am gebauten CSS (`dist/` = `5688d1c` laut `.qa-output/browser/zeiten-verlauf.jsonl`, alle Läufe bestanden):
  - Das Skript `gleichstand.mjs` (Anhang A) vergleicht jede Regel aus dem vorgezogenen Bereich der Haupt-CSS (nature-photo, topic-map, science-diagram; Bytes 0 bis 3050) mit allen späteren Regeln gleicher Spezifität, gleichem Schluss-Teil und gleicher Eigenschaft mit anderem Wert, auch über alle 19 CSS-Dateien hinweg.
  - Mit gemeinsamer Klasse bleibt nur ein Fall: `.science-diagram-labels.science-keyed-labels` gegen `.discovery-pair .science-diagram-labels` (Padding 16px 24px → 8px 0). Er ist nicht erreichbar (siehe oben).
  - Die Figcaption-Gleichstände in Paar und Tagesentdeckung sind die gewollte Änderung aus `3205c26` (`app/discovery.css:217-226`, jetzt ausdrücklich 0,3,1).
  - Die Treffer bei `.science-keyed-labels strong` liegen alle in fremden Bausteinen (Pass, Quiz, Memory …), die die Zeichnung nicht umschließen.

**Frage 2: Ist der Test robust?** Ja, bis auf K1.
- Er erwartet einen bestimmten Selektor, bevor er misst (Regel 8). Er wartet mit `waitFor` statt mit fester Pause und liest den Pass weder noch schreibt er ihn (Regeln 6 und 7 nicht berührt).
- Beide Gegenregeln liegen in der Haupt-CSS, die das Zeichnen blockiert. Es gibt also kein Rennen mit nachgeladenem CSS.
- Die Zahl 3 ist richtig: Der Komet hat drei Labels und drei Marker (`app/science-diagram.tsx`, `comet.labels`, `keyedMarkers.comet`).
- Bei einem Rückfall wäre der Test rot: Die alte Regel liefert `text-align:center` und `padding-bottom:12px` (`article-atlas.css:7`), und der Test prüft genau beides für jede Zeile, in 390 und 1440 px. Selbst gemessen habe ich das nicht (Build und Browser waren nicht erlaubt). Der Commit-Text von `5688d1c` sagt „gegen den alten Build rot“.
- Engines: Die Suite `wissenskarte` hat `set: 'ci'` ohne `chromiumOnly` (`tests/browser/suites.mjs:81`). Sie läuft also im Pflicht-Check (Chromium), in der Engine-Schnellprüfung (Firefox, WebKit) und in den Gruppen der Vollprüfung.
- Auf GitHub ist der PR-Lauf für `5688d1c` grün: Required quality checks sowie Engine-Schnellprüfung Firefox und WebKit. Die Vollprüfung lief noch, als ich nachsah.

**Frage 3: Sonst etwas vor dem Merge?** Nein.
- `tests/browser/kern-huelle.mjs:388-392` (neue Prüfung „Foto angekommen“): Sie liest erst nach `ladeanfragen()`, also nach Ruhezeit und zwei Bildwechseln, nicht nach einer festen Pause. Der Fall „Platzhalter-`img` ohne `src`“ ergibt `naturalWidth 0` und damit rot, wie gewollt.
- `tests/laden-ohne-sprung.test.mjs`: Beide Sperren laufen grün. Das Muster `fallback={<></>}` (leeres Fragment) fängt die Suspense-Sperre nicht. Das ist eine Randlücke ohne Vorkommen, kein Befund.
- `app/kern/neuigkeiten.ts:14`: Die `id` bleibt `nichts-springt`, das Symbol `stern` ist erlaubt (`NeuigkeitSymbol`, `neuigkeiten-ansicht.tsx:7`).
- `app/globals.css:39` (`color:transparent` am Foto): Ein Ladefehler ersetzt das Bild ohnehin durch `photo-unavailable` (`onError`). Nicht gemessen ist der Fall „Bilder im Browser abgeschaltet“.

## 3. Geprüft und in Ordnung

- Ich habe den ganzen Diff `1e9d304..5688d1c -- app tests components lib scripts build` gelesen, dazu `science-diagram.tsx` und `.css`, `topic-illustration.tsx`, `kartenbild.tsx`, `dazu-passt.tsx`, `discovery-topic-media.tsx`, `discovery-daily.tsx`, `discovery-selection.ts`, `article-atlas.css`, `karte.css` und `discovery.css`.
- Ich habe die Reihenfolge der Regeln im gebauten `dist/assets/index-HXP1apO8.css` nachgesehen und die Gleichstände wie oben ausgewertet.
- `docs/fehler-nicht-wiederholen.md` habe ich ganz gelesen (121 Zeilen).
- `pnpm test`: 734 von 734 grün, Exit 0, `git status` vorher und nachher gleich. Einschränkung: Während des Laufs ging HEAD von `5688d1c` auf `af7197d`, ein reiner Unterlagen-Commit. Für Code und Tests gilt das Ergebnis voll, für `tests/unterlagen.test.mjs` auf gemischtem Stand.

## 4. Nicht geprüft

- Eine Gegenprobe im Browser (Kopie ohne `5688d1c`, nur der neue Schritt) und eine Messung der Legende in der Tagesentdeckung: Build und Browser-Lauf waren laut Auftrag nicht erlaubt.
- Das Ergebnis der laufenden Vollprüfung.
- Große Schrift (`large-reading`) auf der Kometenkarte. Laut CSS ändert sich durch die Korrektur nichts: Die neue Regel setzt keine Schriftgröße, und `.topic-illustration .topic-diagram-label` (0,2,0) schlägt weiter `.large-reading li` (0,1,1).

## Ideen

1. **Toten Fotosynthese-Zweig aus dem Startpaket streichen.**
   - `app/science-diagram.tsx:25-31` und `app/science-diagram.css:1-7` werden nie erreicht. `TopicIllustration` schließt `science-photosynthesis` aus (`topic-illustration.tsx:6,9`), `DiscoveryTopicMedia` ruft immer mit `preview` auf (`discovery-topic-media.tsx:27`), und kein Test berührt `data-photosynthesis-role`.
   - Seit PR #148 lädt jedes Kind diesen Teil mit der ersten Seite (rund 1,7 kB roh).
   - Die Gleichstand-Probe zeigt außerdem: `.photosynthesis-diagram figcaption` (0,1,1) verliert jetzt gegen `.topic-illustration figcaption` (0,1,1). Würde der Zweig wieder erreichbar, wäre sein Nachweis 12 px klein und dunkel hinterlegt.
   - Streichen nimmt eine Falle der Art „gleiche Stärke, falsche Reihenfolge“ weg.
2. **Probe als Startpunkt für die geplante statische CSS-Prüfung:** Mein Skript (Anhang A) läuft auf dem gebauten CSS in unter einer Sekunde. Auf dem Stand vor `5688d1c` hätte es V1 gemeldet.

## Für meine Anleitung

1. Eine Zeile zu „CSS gewandert“ für Punkt 5: „Ändert ein PR, ob ein Modul statisch oder nachgeladen kommt, die Gleichstände im gebauten CSS suchen (gleiche Spezifität, gleicher Schluss-Teil, andere Werte) und dann jeden Weg der betroffenen Klasse nach `compact`/`preview` durchgehen.“ Genau so ließ sich diese Nachprüfung ohne Browser beantworten.
2. Punkt 3 sagt „Kopf-SHA am Anfang und am Ende notieren“. Ergänzen: „auch direkt nach `pnpm test`“. Hier lief der Branch genau während des 50-s-Laufs weiter, und erst der Vergleich danach zeigte, dass der Lauf auf gemischtem Stand war (nur Unterlagen).

## Was daraus wurde

- **Ergebnis:** Nichts blockiert; damit ist D2 aus dem Vorausdenken erledigt.
- **K1 und K2:** in `BACKLOG.md` im Eintrag „Statische CSS-Prüfung, vor Umbau-Schritt 3 „Hülle““ unter „Dabei mitnehmen“; der nächste PR ändert ohnehin Tests. Jetzt nicht, weil eine Teständerung den Beleg dieses PR neu verlangte und der Komet heute kein Foto hat.
- **Idee 1:** in `BACKLOG.md`, ebenda („den nie erreichten Fotosynthese-Zweig … streichen“).
- **Idee 2:** Die Skripte stehen in Anhang A und B dieses Berichts; der Eintrag im BACKLOG verweist hierher.
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/code-pruefer.md` („suchst du die Gleichstände im gebauten CSS“, „auch direkt nach `pnpm test`“).

## Anhang A: `gleichstand.mjs` (code-pruefer, gebautes CSS)

Aufruf: `node gleichstand.mjs dist/assets/index-<hash>.css <Byte-Grenze des vorgezogenen Bereichs>`. Den Pfad zu `postcss` an den Stand von `node_modules` anpassen.

```js
// Sucht Gleichstände: Regeln aus dem vorgezogenen Bereich (Anfang der Haupt-CSS) gegen spätere Regeln gleicher Spezifität,
// die dieselbe Klasse im letzten Teil des Wählers tragen und dieselbe Eigenschaft setzen.
import fs from 'node:fs';
const postcss = (await import('/home/user/wunderkompass/node_modules/.pnpm/postcss@8.5.23/node_modules/postcss/lib/postcss.js')).default;
const [datei, grenze] = [process.argv[2], Number(process.argv[3])];
const css = fs.readFileSync(datei, 'utf8');
const root = postcss.parse(css);
function splitTop(s, ch = ',') { const out = []; let d = 0, cur = ''; for (const c of s) { if (c === '(' ) d++; if (c === ')') d--; if (c === ch && d === 0) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out.map(x => x.trim()); }
function spec(sel) {
  let a = 0, b = 0, c = 0; let s = sel;
  // pseudo-Funktionen
  s = s.replace(/:(not|is|has)\(((?:[^()]|\([^()]*\))*)\)/g, (_, f, inner) => { const best = splitTop(inner).map(spec).sort(cmp).at(-1); a += best[0]; b += best[1]; c += best[2]; return ''; });
  s = s.replace(/:where\(((?:[^()]|\([^()]*\))*)\)/g, '');
  s = s.replace(/::?(before|after|placeholder|backdrop|marker|selection|first-line|first-letter)\b/g, () => { c++; return ''; });
  s = s.replace(/\[[^\]]*\]/g, () => { b++; return ''; });
  s = s.replace(/#[\w-]+/g, () => { a++; return ''; });
  s = s.replace(/\.[\w-]+/g, () => { b++; return ''; });
  s = s.replace(/:[\w-]+(\([^)]*\))?/g, () => { b++; return ''; });
  s.replace(/(^|[\s>+~])([a-zA-Z][\w-]*)/g, () => { c++; });
  return [a, b, c];
}
function cmp(x, y) { return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; }
function subjekt(sel) { const teile = sel.split(/[\s>+~]+/).filter(Boolean); const last = teile.at(-1) ?? ''; return { klassen: (last.replace(/:(not|is|where|has)\([^)]*\)/g,'').match(/\.[\w-]+/g) ?? []), tag: last.match(/^[a-z][\w-]*/)?.[0] ?? null }; }
function kontext(node) { const k = []; let p = node.parent; while (p && p.type !== 'root') { if (p.type === 'atrule') k.unshift('@' + p.name + ' ' + p.params); p = p.parent; } return k.join(' '); }
const regeln = [];
root.walkRules(r => { if (r.parent?.type === 'atrule' && /keyframes/.test(r.parent.name)) return; const props = new Map(); r.walkDecls(d => props.set(d.prop, d.value)); for (const sel of splitTop(r.selector)) regeln.push({ sel, pos: r.source.start.offset, spec: spec(sel), subj: subjekt(sel), props, ctx: kontext(r) }); });
const frueh = regeln.filter(r => r.pos < grenze), spaet = regeln.filter(r => r.pos >= grenze);
for (const f of frueh) for (const s of spaet) {
  if (cmp(f.spec, s.spec) !== 0) continue;
  const gemeinsam = f.subj.klassen.filter(k => s.subj.klassen.includes(k));
  const tagGleich = false;
  if (!gemeinsam.length && !tagGleich) continue;
  const props = [...f.props.keys()].filter(p => s.props.has(p) && s.props.get(p) !== f.props.get(p));
  if (!props.length) continue;
  console.log(`${f.spec.join(',')} | ${f.sel}  [${f.ctx}]\n      verliert gegen ${s.sel} [${s.ctx}] @${s.pos}: ${props.map(p => `${p}: ${f.props.get(p)} -> ${s.props.get(p)}`).join('; ')}`);
}
```

## Anhang B: `paare2.mjs` (technik-pruefer, Quelldateien eines Git-Stands)

Aufruf: `node paare2.mjs <git-stand> <gewanderte Dateien, mit Komma getrennt>`, Vorgabe `origin/test-live` und `app/science-diagram.css,app/topic-map.css`. Ergebnis dort: 8 Kandidaten in 0,4 s, davon W1, K4 und V1 echt ([Vorausdenken](2026-12-09-technik-vorausdenken-pr148.md), 9.1).

```js
// Probe: gleich starke Regeln mit gleichem Schluss-Teil in einer gewanderten Datei und einer anderen Datei.
import {execSync} from 'node:child_process';
const ref=process.argv[2]||'origin/test-live';
const gewandert=(process.argv[3]||'app/science-diagram.css,app/topic-map.css').split(',');
const files=execSync(`git -C /home/user/wunderkompass ls-tree -r --name-only ${ref} app components`).toString().trim().split('\n').filter(f=>f.endsWith('.css'));
const read=f=>execSync(`git -C /home/user/wunderkompass show ${ref}:${f}`,{maxBuffer:1e8}).toString();
function parse(css,file,ctx='',out=[]){css=css.replace(/\/\*[\s\S]*?\*\//g,'');let i=0;
 while(i<css.length){const o=css.indexOf('{',i);if(o<0)break;const head=css.slice(i,o).trim();let d=1,j=o+1;while(j<css.length&&d){if(css[j]==='{')d++;else if(css[j]==='}')d--;j++;}
  const body=css.slice(o+1,j-1);
  if(head.startsWith('@media')||head.startsWith('@container')||head.startsWith('@supports')||head.startsWith('@layer'))parse(body,file,ctx+head+' ',out);
  else if(!head.startsWith('@')){const decl={};for(const p of body.split(';')){const k=p.indexOf(':');if(k>0)decl[p.slice(0,k).trim()]=p.slice(k+1).trim();}
   for(const sel of splitSel(head))out.push({file,ctx:ctx.trim(),sel:sel.trim(),decl});}
  i=j;}
 return out;}
function splitSel(s){const r=[];let d=0,c='';for(const ch of s){if(ch==='('||ch==='[')d++;if(ch===')'||ch===']')d--;if(ch===','&&!d){r.push(c);c='';}else c+=ch;}r.push(c);return r;}
function spec(sel){let s=sel.replace(/:not\(([^)]*)\)|:is\(([^)]*)\)/g,(m,a,b)=>' '+(a||b).split(',')[0]+' ');const ids=(s.match(/#[\w-]+/g)||[]).length;const cls=(s.match(/\.[\w-]+|\[[^\]]*\]|:(?!:)[\w-]+/g)||[]).length;const typ=(s.replace(/\[[^\]]*\]/g,'').replace(/\.[\w-]+|#[\w-]+|::?[\w-]+(\([^)]*\))?/g,'').match(/(^|[\s>+~])([a-z][\w-]*)/gi)||[]).length;return [ids,cls,typ].join(',');}
function key(sel){const parts=sel.replace(/\([^)]*\)/g,'').trim().split(/[\s>+~]+/);const last=parts[parts.length-1];const cls=last.match(/\.[\w-]+/g)||[];const typ=last.match(/^[a-z][\w-]*/i);return [...cls,...(typ?[typ[0]]:[])];}
const rules=files.flatMap(f=>parse(read(f),f));
const tsx=execSync(`git -C /home/user/wunderkompass ls-tree -r --name-only ${ref} app components`).toString().trim().split('\n').filter(f=>/\.(tsx|ts|mjs)$/.test(f));
const sets=[];for(const f of tsx){const t=read(f);for(const m of t.matchAll(/className=(?:\{?["'`]([^"'`]+)["'`]|\{([^}]{0,300})\})/g)){const raw=(m[1]||m[2]||'').replace(/\$\{[^}]*\}/g,' ');const c=new Set(raw.match(/[a-z][\w-]+/gi)||[]);if(c.size>1)sets.push(c);}}
const zusammen=(x,y)=>x===y||sets.some(c=>c.has(x)&&c.has(y));
const klassen=sel=>(sel.match(/\.[\w-]+/g)||[]).map(k=>k.slice(1));
const paare=[];
for(const a of rules.filter(r=>gewandert.includes(r.file)))for(const b of rules){if(gewandert.includes(b.file)||a.ctx!==b.ctx)continue;
 const ka=key(a.sel),kb=key(b.sel);const gem=ka.filter(k=>kb.includes(k));if(!gem.length)continue;
 if(!gem.some(k=>k.startsWith('.'))){const A=klassen(a.sel),B=klassen(b.sel);if(!A.some(x=>B.some(y=>zusammen(x,y))))continue;}if(spec(a.sel)!==spec(b.sel))continue;
 const konflikt=Object.keys(a.decl).filter(p=>p in b.decl&&a.decl[p]!==b.decl[p]);if(konflikt.length)paare.push(`${a.file} «${a.sel}» gegen ${b.file} «${b.sel}» [${spec(a.sel)}] ${konflikt.join(',')}`);}
console.log(rules.length+' Regeln in '+files.length+' Dateien; Kandidaten: '+paare.length);for(const p of paare)console.log(p);
```
