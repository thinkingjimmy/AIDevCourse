import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { locales, htmlLanguages } from '../../../../src/lib/i18n/config';
import { localePath } from '../../../../src/lib/i18n/routing';
import { interactionTerms } from '../../../../src/lib/vocabulary/catalog';

test.use({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
const path = '/zh/vocabulary/interaction';

async function settle(element: Locator) {
  await element.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}

test('interaction: English definitions preserve all 12 complete source entries', async ({ page }, testInfo) => {
  const source = JSON.parse(readFileSync('tests/e2e/vocabulary/fixtures/interaction-source.json', 'utf8'));
  await page.goto('/vocabulary/interaction#skip-link');
  await expect(page.locator('.vocabulary-term')).toHaveCount(12);
  const evidence = [];
  for (const [id] of interactionTerms) {
    await expect(page.locator(`#${id}-title`)).toHaveText(source.terms[id].title);
    const definition = await page.locator(`#${id} .vocabulary-definition`).innerText();
    const sha256 = createHash('sha256').update(definition).digest('hex');
    expect(sha256, `${id} must match the complete source text`).toBe(source.terms[id].sha256);
    evidence.push({ id, sha256 });
  }
  await testInfo.attach('Interaction source verification', { body: JSON.stringify({ url: source.url, terms: evidence }, null, 2), contentType: 'application/json' });
});

test('interaction: all 12 examples demonstrate interactive behavior with accessible controls', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${path}#skip-link`);
  await expect(page.locator('.vocabulary-term')).toHaveCount(12);
  const card = (id: string) => page.locator(`#${id}`);
  const select = async (id: string, index: number) => {
    const tab = card(id).getByRole('tab').nth(index);
    await tab.focus();
    await tab.press('Enter');
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await settle(tab);
  };

  await expect(card('affordance').locator('.ix-affordance')).toHaveAttribute('data-mode', 'missing');
  await select('affordance', 1);
  await expect(card('affordance').locator('.ix-affordance')).toHaveAttribute('data-mode', 'clear');

  await expect(card('hover-state').locator('.ix-hover-target')).toHaveCSS('cursor', 'default');
  await select('hover-state', 1);
  await expect(card('hover-state').locator('.ix-hover-target')).toHaveCSS('cursor', 'pointer');

  await expect(card('focus-state').locator('.ix-focus-target')).toHaveAttribute('data-mode', 'removed');
  await select('focus-state', 1);
  await expect(card('focus-state').locator('.ix-focus-target')).toHaveCSS('outline-style', 'solid');

  const activeBtn = card('active-state').locator('.ix-active-btn');
  await activeBtn.click();
  await expect(card('active-state').locator('.ix-readout')).toContainText('1');

  await expect(card('disabled-state').locator('.ix-disabled-btn').first()).toHaveCSS('opacity', '0.35');
  await select('disabled-state', 1);
  await expect(card('disabled-state').locator('.ix-disabled-btn').first()).toHaveCSS('opacity', '1');

  await expect(card('cursor').locator('.ix-cursor-row').first()).toHaveCSS('cursor', 'default');
  await select('cursor', 1);
  await expect(card('cursor').locator('.ix-cursor-row').first()).toHaveCSS('cursor', 'pointer');

  // Pointer events: auto blocks clicks on underlying button; none lets clicks pass through
  const pointerStage = card('pointer-events').locator('.ix-pointer-stage');
  await pointerStage.click();
  await expect(card('pointer-events').locator('output')).toContainText('0');
  await select('pointer-events', 1);
  await pointerStage.click();
  await expect(card('pointer-events').locator('output')).toContainText('1');

  // Optimistic update: instant UI change + server confirm or rollback
  const likeBtn = card('optimistic-update').locator('.ix-like-btn');
  await likeBtn.click();
  await expect(likeBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(card('optimistic-update').locator('output')).toContainText('服务器已确认');
  await select('optimistic-update', 1);
  await likeBtn.click();
  await expect(card('optimistic-update').locator('output')).toContainText('已回滚');

  // Debounce: burst fires 6 raw vs 1 debounced after 300ms
  await card('debounce').getByRole('button').click();
  await expect(card('debounce').locator('[data-counter="raw"]')).toHaveText('6');
  await expect(card('debounce').locator('[data-counter="debounced"]')).toHaveText('1');

  // Touch target: 20x20 -> 44x44
  const touchBtn = card('touch-target').locator('.ix-touch-btn');
  expect((await touchBtn.boundingBox())!.width).toBeCloseTo(20, 1);
  await select('touch-target', 1);
  expect((await touchBtn.boundingBox())!.width).toBeCloseTo(44, 1);

  // Copy to clipboard: confirmed feedback
  const copyBtn = card('copy-to-clipboard').getByRole('button');
  await copyBtn.click();
  await expect(copyBtn).toHaveAttribute('data-copied', 'true');

  // Skip link: jumps directly to main in 1 step vs 3 nav stops without skip link
  const skipBtn = card('skip-link').getByRole('button');
  await expect(card('skip-link').locator('.ix-skip-page')).toHaveAttribute('data-current', 'skip');
  await skipBtn.click();
  await expect(card('skip-link').locator('.ix-skip-page')).toHaveAttribute('data-current', 'main');
  await select('skip-link', 0);
  await expect(card('skip-link').locator('.ix-skip-page')).toHaveAttribute('data-current', 'nav1');

  for (const [id] of interactionTerms) await testInfo.attach(`Interaction example ${id}`, { body: await card(id).screenshot(), contentType: 'image/png' });
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  expect(errors).toEqual([]);
});

for (const width of [1440, 390, 320]) {
  test(`interaction: cards fit with zero overflow and axe violations at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 960 });
    await page.goto(`${path}#skip-link`);
    await expect(page.locator('.vocabulary-term')).toHaveCount(12);
    expect(await page.locator('.vocabulary-term, .vocabulary-controls, .vocabulary-stage > div').evaluateAll(elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.id || element.className))).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
    await page.locator('[data-slot=vocabulary-scroll]').evaluate(element => { element.scrollTop = 0; });
    await testInfo.attach(`Interaction category ${width}px`, { body: await page.screenshot(), contentType: 'image/png' });
  });
}

test('interaction: five locales publish definitions, metadata and sitemap routes', async ({ page, request }) => {
  for (const locale of locales) {
    const messages = JSON.parse(readFileSync(`src/messages/vocabulary/${locale}.json`, 'utf8'));
    const url = localePath(locale, '/vocabulary/interaction');
    await page.goto(`${url}#skip-link`);
    await expect(page.locator('html')).toHaveAttribute('lang', htmlLanguages[locale]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(messages.interaction);
    await expect(page.locator('.vocabulary-term')).toHaveCount(12);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const locale of locales) expect(sitemap).toContain(localePath(locale, '/vocabulary/interaction'));
});
