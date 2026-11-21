import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { locales, htmlLanguages } from '../../../../src/lib/i18n/config';
import { localePath } from '../../../../src/lib/i18n/routing';
import { toolsTerms } from '../../../../src/lib/vocabulary/catalog';

test.use({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
const path = '/zh/vocabulary/tools';

test('tools: English definitions preserve all 12 complete source entries', async ({ page }, testInfo) => {
  const source = JSON.parse(readFileSync('tests/e2e/vocabulary/tools/source.json', 'utf8'));
  await page.goto('/vocabulary/tools#open-graph');
  await expect(page.locator('.vocabulary-term')).toHaveCount(12);
  for (const [id] of toolsTerms) {
    await expect(page.locator(`#${id}-title`)).toHaveText(source.terms[id].title);
    const definition = await page.locator(`#${id} .vocabulary-definition`).innerText();
    expect(createHash('sha256').update(definition).digest('hex'), id).toBe(source.terms[id].sha256);
  }
  await testInfo.attach('Tools desktop', { body: await page.screenshot(), contentType: 'image/png' });
});

test('tools: all 12 demos respond to accessible controls with zero axe violations', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${path}#open-graph`);
  await expect(page.locator('.vocabulary-term')).toHaveCount(12);
  const card = (id: string) => page.locator(`#${id}`);

  await card('prototype').getByRole('button').click();
  await expect(card('prototype').locator('.tl-proto')).toHaveAttribute('data-screen', '2');

  for (const [id] of toolsTerms) {
    const tabs = card(id).getByRole('tab');
    const count = await tabs.count();
    for (let index = 0; index < count; index++) {
      await tabs.nth(index).click();
      await expect(tabs.nth(index)).toHaveAttribute('aria-selected', 'true');
    }
  }
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  expect(errors).toEqual([]);
});

for (const width of [1440, 390, 320]) {
  test(`tools: fits with zero overflow at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 960 });
    await page.goto(`${path}#open-graph`);
    await expect(page.locator('.vocabulary-term')).toHaveCount(12);
    expect(await page.locator('.vocabulary-term, .vocabulary-controls, .vocabulary-stage > div').evaluateAll(elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.id || element.className))).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    await page.locator('[data-slot=vocabulary-scroll]').evaluate(element => { element.scrollTop = 0; });
    await testInfo.attach(`Tools ${width}px`, { body: await page.screenshot(), contentType: 'image/png' });
  });
}

test('tools: five locales and sitemap routes work', async ({ page, request }) => {
  for (const locale of locales) {
    const messages = JSON.parse(readFileSync(`src/messages/vocabulary/${locale}.json`, 'utf8'));
    const url = localePath(locale, '/vocabulary/tools');
    await page.goto(`${url}#open-graph`);
    await expect(page.locator('html')).toHaveAttribute('lang', htmlLanguages[locale]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(messages.tools);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const locale of locales) expect(sitemap).toContain(localePath(locale, '/vocabulary/tools'));
});
