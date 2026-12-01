import fs from 'node:fs'; import path from 'node:path';
const dir = process.argv[2] ?? 'dist/assets'; // gebautes CSS
let ungeschuetzt = [], geschuetzt = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.css'))) {
  const css = fs.readFileSync(path.join(dir, f), 'utf8');
  // einfache Klammer-Analyse
  const stack = []; let i = 0, start = 0;
  while (i < css.length) {
    const c = css[i];
    if (c === '{') { const sel = css.slice(start, i).trim(); stack.push(sel); if (sel.includes(':hover') && !stack.slice(0, -1).some(s => /hover:\s*hover|any-hover/.test(s))) ungeschuetzt.push(`${f}: ${sel.slice(0, 120)}`); else if (sel.includes(':hover')) geschuetzt++; start = i + 1; }
    else if (c === '}') { stack.pop(); start = i + 1; }
    else if (c === ';' ) start = i + 1;
    i++;
  }
}
console.log('geschützt', geschuetzt, 'ungeschützt', ungeschuetzt.length); console.log(ungeschuetzt.join('\n'));
