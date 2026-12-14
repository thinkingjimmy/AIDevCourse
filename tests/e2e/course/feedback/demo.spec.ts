import { expect, test } from '@playwright/test';
import { menu } from './helpers';

const lesson = '/zh/courses/getting-started/about-this-course';
const summary = '用鼠标选中文字，点击「提问」或「纠错」';

test.skip(process.env.CONTENT_TEST === '1', 'Uses the published introduction lesson.');

test('the demo selects text and shows both actions without changing the real selection', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-01T12:00:00Z') });
  await page.clock.pauseAt(new Date('2026-12-01T12:00:01Z'));
  await page.goto(lesson);
  const demo = page.getByRole('figure', { name: '划线提问和纠错演示' });
  const highlight = demo.locator('[data-selection-highlight]');
  const caption = demo.getByRole('status');
  await demo.scrollIntoViewIfNeeded();
  const pause = demo.getByRole('button', { name: '暂停演示' });
  await expect(pause).toBeVisible();
  await page.clock.runFor(1100);
  await expect(highlight).toHaveText('根据上');
  await expect(demo.locator('[data-action]')).toHaveCount(0);
  await pause.click();
  await page.clock.runFor(1000);
  await expect(highlight).toHaveText('根据上');

  await demo.getByRole('button', { name: '继续播放' }).click();
  await page.clock.runFor(1200);
  await expect(highlight).toHaveText('根据上下文');
  await expect(demo.locator('[data-action]')).toHaveText(['提问', '纠错']);
  await page.clock.runFor(1500);
  await expect(demo.locator('[data-active="question"]')).toBeVisible();
  await expect(caption).toContainText('点击「提问」');
  await page.clock.runFor(1700);
  await expect(demo.locator('[data-active="correction"]')).toBeVisible();
  await expect(caption).toContainText('点击「纠错」');
  await page.clock.runFor(1200);
  await expect(caption).toHaveText(summary);
  await expect(demo.locator('a')).toHaveCount(0);
  await expect(menu(page)).toHaveCount(0);
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe('');
  await demo.getByRole('button', { name: '重新播放' }).click();
  await expect(highlight).toBeEmpty();
});

for (const javaScriptEnabled of [true, false]) {
  test(`the demo shows a static guide ${javaScriptEnabled ? 'with reduced motion' : 'without JavaScript'}`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, javaScriptEnabled, viewport: { width: 320, height: 840 },
      reducedMotion: javaScriptEnabled ? 'reduce' : 'no-preference' });
    try {
      await page.goto(lesson);
      await page.evaluate(() => { document.documentElement.style.fontSize = '20px'; });
      const demo = page.locator('[data-selection-demo]');
      await expect(demo.getByRole('status')).toHaveText(summary);
      await expect(demo.locator('[data-action]')).toHaveText(['提问', '纠错']);
      await expect(demo.getByRole('button')).toHaveCount(0);
      expect(await demo.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    } finally { await page.close(); }
  });
}
