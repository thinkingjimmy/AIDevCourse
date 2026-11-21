import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { locales, htmlLanguages } from '../../../../src/lib/i18n/config';
import { localePath } from '../../../../src/lib/i18n/routing';
import { componentsTerms } from '../../../../src/lib/vocabulary/catalog';

test.use({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
const path = '/zh/vocabulary/components';

test('components: English definitions preserve all 34 complete source entries', async ({ page }, testInfo) => {
  const source = JSON.parse(readFileSync('tests/e2e/vocabulary/components/source.json', 'utf8'));
  await page.goto('/vocabulary/components#empty-state-component');
  await expect(page.locator('.vocabulary-term')).toHaveCount(34);
  for (const [id] of componentsTerms) {
    await expect(page.locator(`#${id}-title`)).toHaveText(source.terms[id].title);
    const definition = await page.locator(`#${id} .vocabulary-definition`).innerText();
    expect(createHash('sha256').update(definition).digest('hex'), id).toBe(source.terms[id].sha256);
  }
  await testInfo.attach('Components desktop EN', { body: await page.screenshot(), contentType: 'image/png' });
});

test('components: all 34 demos respond to accessible controls with zero axe violations', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${path}#empty-state-component`);
  await expect(page.locator('.vocabulary-term')).toHaveCount(34);
  const card = (id: string) => page.locator(`#${id}`);

  // Checkbox label click toggles input
  const checkInput = card('checkbox').locator('input[type="checkbox"]');
  await expect(checkInput).toBeChecked();
  await card('checkbox').locator('label').click();
  await expect(checkInput).not.toBeChecked();

  // Switch toggles aria-checked
  const sw = card('switch').getByRole('switch');
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  await sw.click();
  await expect(sw).toHaveAttribute('aria-checked', 'false');

  // Tag removal & reset
  await card('tag').locator('.cm-tag').first().click();
  await expect(card('tag').locator('.cm-tag')).toHaveCount(2);

  // Accordion expand/collapse
  await card('accordion').locator('button').nth(1).click();
  await expect(card('accordion').locator('button').nth(1)).toHaveAttribute('aria-expanded', 'true');

  // Combobox filter
  await card('combobox').locator('input').fill('vue');
  await expect(card('combobox').locator('.cm-combo-list button')).toHaveCount(1);

  // Command menu action
  await card('command-menu').locator('.cm-cmd-list button').first().click();
  await expect(card('command-menu').locator('.cm-readout')).toBeVisible();

  // Pagination & stepper
  await card('pagination').locator('button', { hasText: '3' }).click();
  await expect(card('pagination').locator('.cm-readout')).toContainText('21–30');
  await card('stepper').getByRole('button', { name: '下一步', exact: true }).click();
  await expect(card('stepper').locator('li').nth(2)).toHaveAttribute('data-state', 'active');

  // Progress slider
  const progressSlider = card('progress').getByRole('slider');
  await progressSlider.focus();
  await progressSlider.press('End');
  await expect(card('progress').getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');

  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  expect(errors).toEqual([]);
});

for (const width of [1440, 390, 320]) {
  test(`components: fits with zero overflow at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 960 });
    await page.goto(`${path}#empty-state-component`);
    await expect(page.locator('.vocabulary-term')).toHaveCount(34);
    expect(await page.locator('.vocabulary-term, .vocabulary-controls, .vocabulary-stage > div').evaluateAll(elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.id || element.className))).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    await page.locator('[data-slot=vocabulary-scroll]').evaluate(element => { element.scrollTop = 0; });
    await testInfo.attach(`Components ${width}px`, { body: await page.screenshot(), contentType: 'image/png' });
  });
}

test('components: five locales and sitemap routes work', async ({ page, request }) => {
  for (const locale of locales) {
    const messages = JSON.parse(readFileSync(`src/messages/vocabulary/${locale}.json`, 'utf8'));
    const url = localePath(locale, '/vocabulary/components');
    await page.goto(`${url}#empty-state-component`);
    await expect(page.locator('html')).toHaveAttribute('lang', htmlLanguages[locale]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(messages.components);
    await expect(page.locator('.vocabulary-term')).toHaveCount(34);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const locale of locales) expect(sitemap).toContain(localePath(locale, '/vocabulary/components'));
});
