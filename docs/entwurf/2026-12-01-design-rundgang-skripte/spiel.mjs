// gemeinsame Spielschleife für Welt-Spiele
export async function weltSpielLoesen(page) {
  for (let runde = 0; runde < 30; runde++) {
    if (await page.locator('.world-game-finish').isVisible()) return 'fertig';
    const n = await page.locator('.world-game-room .quiz-answer').count();
    let ok = false;
    for (let i = 0; i < n && !ok; i++) {
      const a = page.locator('.world-game-room .quiz-answer').nth(i);
      if (await a.isDisabled()) continue;
      await a.scrollIntoViewIfNeeded(); await a.tap(); await page.waitForTimeout(350);
      ok = (await page.locator('.world-game-room .lab-feedback strong').first().innerText().catch(() => '')).startsWith('Richtig');
    }
    const k = page.locator('.world-game-room .lab-feedback button').filter({hasText: /Nächste|Spielstempel/}).first();
    const txt = await k.innerText();
    await k.tap(); await page.waitForTimeout(800);
    if (txt.includes('Spielstempel')) return 'stempel';
  }
}
