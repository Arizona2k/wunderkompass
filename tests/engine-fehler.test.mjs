// Bekannte Engine-Fehler (tests/browser/engine-fehler.mjs): Hinweis nur, wo er gilt, und eine Sperrklinke auf die
// Engine-Versionen, die Playwright mitbringt; dazu die Kennung des Stands, die der Runner an eine rote Suite hängt.
import assert from 'node:assert/strict';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {BEKANNTE_ENGINE_FEHLER, bauKennung, engineHinweise} from './browser/engine-fehler.mjs';

const REKURSION = 'Browserfehler während der Suite:\n  errors: ["InternalError: too much recursion\\n foldSearch@…"]';

test('Bekannte Engine-Fehler: Hinweis nur in der Engine, unter der behobenen Version und mit dem Fehlertext', () => {
  assert.equal(engineHinweise('firefox', '159.0', REKURSION).length, 1);
  assert.match(engineHinweise('firefox', '161.0b3', REKURSION)[0], /Bug 2096645/);
  assert.deepEqual(engineHinweise('firefox', '162.0', REKURSION), []);
  assert.deepEqual(engineHinweise('firefox', '170.1', REKURSION), []);
  assert.deepEqual(engineHinweise('chromium', '159.0.8154.6', REKURSION), []);
  assert.deepEqual(engineHinweise('firefox', '159.0', 'Timeout 26000ms exceeded'), []);
  assert.deepEqual(engineHinweise('firefox', '', REKURSION), [], 'ohne Version kein Hinweis');
});

test('Bekannte Engine-Fehler: Sonderfall entfernen, sobald Playwright die behobene Version bringt', () => {
  // browsers.json steht nicht in den exports von playwright-core: über den Ordner des Pakets lesen.
  const kern = createRequire(createRequire(import.meta.url).resolve('playwright')).resolve('playwright-core');
  const {browsers} = JSON.parse(readFileSync(path.join(path.dirname(kern), 'browsers.json'), 'utf8'));
  for (const fehler of BEKANNTE_ENGINE_FEHLER) {
    const eintrag = browsers.find(browser => browser.name === fehler.engine);
    assert.ok(eintrag?.browserVersion, `${fehler.engine} fehlt in browsers.json von playwright-core`);
    const haupt = Number.parseInt(eintrag.browserVersion, 10);
    assert.ok(haupt < fehler.behobenAb,
      `Playwright bringt ${fehler.engine} ${eintrag.browserVersion}: Sonderfall „${fehler.text}“ aus tests/browser/engine-fehler.mjs entfernen und den BACKLOG-Punkt schließen`);
  }
});

test('Stand einer roten Suite: Einstiegsskript, Adresse oder Ersatztext, nie ein Fehler (Code-Prüfung W, K1)', () => {
  const dist = mkdtempSync(path.join(os.tmpdir(), 'wk-dist-'));
  try {
    assert.equal(bauKennung({base: 'http://127.0.0.1:4173/', dist}), 'http://127.0.0.1:4173/', 'mit --base die Adresse');
    assert.equal(bauKennung({dist}), `${path.join(dist, 'index.html')} fehlt`);
    writeFileSync(path.join(dist, 'index.html'), '<script type="module" src="/assets/index-Ab_9-x.js"></script>');
    assert.equal(bauKennung({dist}), 'assets/index-Ab_9-x.js');
    writeFileSync(path.join(dist, 'index.html'), '<p>leer</p>');
    assert.equal(bauKennung({dist}), 'ohne Einstiegsskript');
  } finally {
    rmSync(dist, {recursive: true, force: true});
  }
});
