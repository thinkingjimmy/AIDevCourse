import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { locales, htmlLanguages } from '../../../../src/lib/i18n/config';
import { localePath } from '../../../../src/lib/i18n/routing';
import { accessibilityTerms } from '../../../../src/lib/vocabulary/catalog';

test.use({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
const path = '/zh/vocabulary/accessibility';

async function settle(element: Locator) {
  await element.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}

test('accessibility: English definitions preserve all 11 complete source entries', async ({ page }, testInfo) => {
  const source = JSON.parse(readFileSync('tests/e2e/vocabulary/fixtures/accessibility-source.json', 'utf8'));
  await page.goto('/vocabulary/accessibility#color-only-state');
  await expect(page.locator('.vocabulary-term')).toHaveCount(11);
  const evidence = [];
  for (const [id] of accessibilityTerms) {
    await expect(page.locator(`#${id}-title`)).toHaveText(source.terms[id].title);
    const definition = await page.locator(`#${id} .vocabulary-definition`).innerText();
    const sha256 = createHash('sha256').update(definition).digest('hex');
    expect(sha256, `${id} must match the complete source text`).toBe(source.terms[id].sha256);
    evidence.push({ id, sha256 });
  }
  await testInfo.attach('Accessibility source verification', { body: JSON.stringify({ url: source.url, terms: evidence }, null, 2), contentType: 'application/json' });
});

test('accessibility: all 11 examples demonstrate accessible behavior with keyboard controls', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${path}#color-only-state`);
  await expect(page.locator('.vocabulary-term')).toHaveCount(11);
  const card = (id: string) => page.locator(`#${id}`);
  const select = async (id: string, index: number) => {
    const tab = card(id).getByRole('tab').nth(index);
    await tab.focus();
    await tab.press('Enter');
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await settle(tab);
  };

  // WCAG
  await expect(card('wcag').locator('.a11y-badge')).toHaveAttribute('data-pass', 'true');
  const wcagSlider = card('wcag').getByRole('slider');
  await wcagSlider.focus();
  await wcagSlider.press('End');
  await expect(card('wcag').locator('.a11y-badge')).toHaveAttribute('data-pass', 'false');

  // APCA
  await expect(card('apca').locator('.a11y-badge').last()).toHaveAttribute('data-pass', 'false');
  await select('apca', 1);
  await expect(card('apca').locator('.a11y-badge').last()).toHaveAttribute('data-pass', 'true');

  // Screen reader
  await select('screen-reader', 1);
  await expect(card('screen-reader').locator('.a11y-sr-tree li')).toHaveCount(3);

  // Tab order
  await expect(card('tab-order').locator('.a11y-tab-box').first()).toHaveCSS('order', '2');
  await select('tab-order', 1);
  await expect(card('tab-order').locator('.a11y-tab-box').first()).toHaveCSS('order', '1');

  // Prefers color scheme
  await expect(card('prefers-color-scheme').locator('.a11y-scheme-preview')).toHaveAttribute('data-scheme', 'dark');
  await select('prefers-color-scheme', 0);
  await expect(card('prefers-color-scheme').locator('.a11y-scheme-preview')).toHaveAttribute('data-scheme', 'light');

  // aria-label
  await expect(card('aria-label').locator('.a11y-icon-btn')).toHaveAttribute('aria-label', '图标');
  await select('aria-label', 1);
  await expect(card('aria-label').locator('.a11y-icon-btn')).toHaveAttribute('aria-label', '搜索');

  // Focus trap
  const trapBtn = card('focus-trap').getByRole('button');
  await trapBtn.click();
  await trapBtn.click();
  await expect(card('focus-trap').locator('.a11y-trap-scene')).toHaveAttribute('data-current', 'background');
  await select('focus-trap', 1);
  await trapBtn.click();
  await trapBtn.click();
  await expect(card('focus-trap').locator('.a11y-trap-scene')).toHaveAttribute('data-current', 'cancel');

  // DOM order
  await expect(card('dom-order').locator('.a11y-dom-compare')).toHaveAttribute('data-mode', 'reordered');
  await select('dom-order', 1);
  await expect(card('dom-order').locator('.a11y-dom-compare')).toHaveAttribute('data-mode', 'matched');

  // Semantic HTML
  await expect(card('semantic-html').locator('[data-built-in="false"]')).toHaveCount(3);
  await select('semantic-html', 1);
  await expect(card('semantic-html').locator('[data-built-in="true"]')).toHaveCount(3);

  // Label association: clicking linked <label> focuses <input>
  await card('label-association').locator('.a11y-field-click').click();
  await expect(card('label-association').locator('.a11y-input')).not.toBeFocused();
  await select('label-association', 1);
  await card('label-association').locator('label.a11y-field-click').click();
  await expect(card('label-association').locator('.a11y-input')).toBeFocused();

  // Color-only state
  await select('color-only-state', 1);
  await expect(card('color-only-state').locator('.a11y-error-icon')).toBeVisible();
  await card('color-only-state').getByRole('button').click();
  await expect(card('color-only-state').locator('.a11y-color-only')).toHaveAttribute('data-grayscale', 'true');

  for (const [id] of accessibilityTerms) await testInfo.attach(`Accessibility example ${id}`, { body: await card(id).screenshot(), contentType: 'image/png' });
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  expect(errors).toEqual([]);
});

for (const width of [1440, 390, 320]) {
  test(`accessibility: cards fit with zero overflow and axe violations at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 960 });
    await page.goto(`${path}#color-only-state`);
    await expect(page.locator('.vocabulary-term')).toHaveCount(11);
    expect(await page.locator('.vocabulary-term, .vocabulary-controls, .vocabulary-stage > div').evaluateAll(elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.id || element.className))).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
    await page.locator('[data-slot=vocabulary-scroll]').evaluate(element => { element.scrollTop = 0; });
    await testInfo.attach(`Accessibility category ${width}px`, { body: await page.screenshot(), contentType: 'image/png' });
  });
}

test('accessibility: five locales publish definitions, metadata and sitemap routes', async ({ page, request }) => {
  for (const locale of locales) {
    const messages = JSON.parse(readFileSync(`src/messages/vocabulary/${locale}.json`, 'utf8'));
    const url = localePath(locale, '/vocabulary/accessibility');
    await page.goto(`${url}#color-only-state`);
    await expect(page.locator('html')).toHaveAttribute('lang', htmlLanguages[locale]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(messages.accessibility);
    await expect(page.locator('.vocabulary-term')).toHaveCount(11);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const locale of locales) expect(sitemap).toContain(localePath(locale, '/vocabulary/accessibility'));
});
