import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { locales, htmlLanguages } from '../../../src/lib/i18n/config';
import { localePath } from '../../../src/lib/i18n/routing';
import { animationCategories } from '../../../src/lib/vocabulary/animation';

test.use({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });

const newCategories = animationCategories.filter(category => category.id !== 'entrances-and-exits');

test('animation dictionary publishes all 12 categories and 98 interactive terms with zero axe violations', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  let totalTerms = 0;

  for (const category of animationCategories) {
    const lastId = category.terms[category.terms.length - 1][0];
    await page.goto(`/zh/animation-vocabulary/${category.id}#${lastId}`);
    await expect(page.locator('.vocabulary-term')).toHaveCount(category.terms.length);
    totalTerms += category.terms.length;
    expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations, category.id).toEqual([]);
    if (category.id === 'performance' || category.id === 'principles-to-know' || category.id === 'transitions-between-states') {
      await page.locator('[data-slot=vocabulary-scroll]').evaluate(element => { element.scrollTop = 0; });
      await testInfo.attach(`Animation ${category.id} 1440px`, { body: await page.screenshot(), contentType: 'image/png' });
    }
  }
  expect(totalTerms).toBe(98);
  expect(errors).toEqual([]);
});

test('animation dictionary: representative interactive demos across new categories respond cleanly', async ({ page }) => {
  await page.goto('/zh/animation-vocabulary/sequencing-and-timing#choreography');
  await expect(page.locator('#stagger .motion-stagger-row').nth(3).locator('code')).toHaveText('120ms');
  await page.locator('#stagger').getByRole('tab').first().click();
  await expect(page.locator('#stagger .motion-stagger-row').nth(3).locator('code')).toHaveText('0ms');

  await page.goto('/zh/animation-vocabulary/movement-and-transforms#origin-aware-animation');
  await page.locator('[id="3d-tilt-flip"]').getByRole('button').click();
  await expect(page.locator('[id="3d-tilt-flip"] .motion-3d-card')).toHaveAttribute('style', /rotateY\(180deg\)/);

  await page.goto('/zh/animation-vocabulary/feedback-and-interaction#motion-as-feedback');
  await page.locator('#swipe-to-dismiss').getByRole('button').click();
  await expect(page.locator('#swipe-to-dismiss code')).toHaveText('dismissed');

  await page.goto('/zh/animation-vocabulary/performance#gpu-compositing');
  const card = page.locator('#transition-property');
  await card.getByRole('tab').first().click();
  const gap = () => card.evaluate(root => {
    const box = root.querySelector('.motion-prop-target')!.getBoundingClientRect();
    const sibling = root.querySelector('.motion-prop-sibling')!.getBoundingClientRect();
    return sibling.top - box.top;
  });
  const before = await gap();
  await card.getByRole('button').click();
  await expect.poll(gap).toBeGreaterThan(before + 15);
});

for (const width of [1440, 390, 320]) {
  test(`animation dictionary: new categories fit with zero overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 960 });
    for (const category of newCategories) {
      const lastId = category.terms[category.terms.length - 1][0];
      await page.goto(`/zh/animation-vocabulary/${category.id}#${lastId}`);
      await expect(page.locator('.vocabulary-term')).toHaveCount(category.terms.length);
      expect(await page.locator('.vocabulary-term, .vocabulary-controls, .vocabulary-stage > div').evaluateAll(elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.id || element.className)), `${category.id} @${width}px`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), `${category.id} @${width}px`).toBe(false);
    }
  });
}

test('animation dictionary: five locales and sitemap routes cover all 12 categories', async ({ page, request }) => {
  for (const locale of locales) {
    const messages = JSON.parse(readFileSync(`src/messages/animation-vocabulary/${locale}.json`, 'utf8'));
    const url = localePath(locale, '/animation-vocabulary/spring-animations');
    await page.goto(`${url}#interruptible-animation`);
    await expect(page.locator('html')).toHaveAttribute('lang', htmlLanguages[locale]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(messages['spring-animations']);
    await expect(page.locator('.vocabulary-term')).toHaveCount(9);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const locale of locales) {
    for (const category of animationCategories) {
      expect(sitemap).toContain(localePath(locale, `/animation-vocabulary/${category.id}`));
    }
  }
});
