import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { locales, htmlLanguages } from '../../../../src/lib/i18n/config';
import { localePath } from '../../../../src/lib/i18n/routing';
import { copywritingTerms } from '../../../../src/lib/vocabulary/catalog';

test.use({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
const path = '/zh/vocabulary/copywriting';

test('copywriting: English definitions preserve all 15 complete source entries', async ({ page }, testInfo) => {
  const source = JSON.parse(readFileSync('tests/e2e/vocabulary/copywriting/source.json', 'utf8'));
  await page.goto('/vocabulary/copywriting#numeric-formatting');
  await expect(page.locator('.vocabulary-term')).toHaveCount(15);
  for (const [id] of copywritingTerms) {
    await expect(page.locator(`#${id}-title`)).toHaveText(source.terms[id].title);
    const definition = await page.locator(`#${id} .vocabulary-definition`).innerText();
    expect(createHash('sha256').update(definition).digest('hex'), id).toBe(source.terms[id].sha256);
  }
  await testInfo.attach('Copywriting desktop', { body: await page.screenshot(), contentType: 'image/png' });
});

test('copywriting: all 15 demos respond to accessible controls with zero axe violations', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${path}#numeric-formatting`);
  await expect(page.locator('.vocabulary-term')).toHaveCount(15);
  const card = (id: string) => page.locator(`#${id}`);

  for (const [id] of copywritingTerms) {
    const tabs = card(id).getByRole('tab');
    const count = await tabs.count();
    for (let index = 0; index < count; index++) {
      await tabs.nth(index).click();
      await expect(tabs.nth(index)).toHaveAttribute('aria-selected', 'true');
    }
  }
  await expect(card('placeholder').locator('label.cp-label')).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  expect(errors).toEqual([]);
});

for (const width of [1440, 390, 320]) {
  test(`copywriting: fits with zero overflow at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 960 });
    await page.goto(`${path}#numeric-formatting`);
    await expect(page.locator('.vocabulary-term')).toHaveCount(15);
    expect(await page.locator('.vocabulary-term, .vocabulary-controls, .vocabulary-stage > div').evaluateAll(elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.id || element.className))).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    await page.locator('[data-slot=vocabulary-scroll]').evaluate(element => { element.scrollTop = 0; });
    await testInfo.attach(`Copywriting ${width}px`, { body: await page.screenshot(), contentType: 'image/png' });
  });
}

test('copywriting: five locales and sitemap routes work', async ({ page, request }) => {
  for (const locale of locales) {
    const messages = JSON.parse(readFileSync(`src/messages/vocabulary/${locale}.json`, 'utf8'));
    const url = localePath(locale, '/vocabulary/copywriting');
    await page.goto(`${url}#numeric-formatting`);
    await expect(page.locator('html')).toHaveAttribute('lang', htmlLanguages[locale]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(messages.copywriting);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const locale of locales) expect(sitemap).toContain(localePath(locale, '/vocabulary/copywriting'));
});
