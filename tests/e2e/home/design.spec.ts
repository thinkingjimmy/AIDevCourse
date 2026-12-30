import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.skip(process.env.CONTENT_TEST === '1', 'Uses the published design course.');

const course = '/zh/courses/design-101';
const lesson = `${course}/about-this-course`;

for (const scenario of [
  { name: 'desktop', width: 1440, javaScriptEnabled: true },
  { name: 'phone', width: 390, javaScriptEnabled: true },
  { name: 'narrow phone', width: 320, javaScriptEnabled: true },
  { name: 'without JavaScript', width: 320, javaScriptEnabled: false },
]) {
  test(`design course shows an update notice and keeps its introduction link working on ${scenario.name}`, async ({ browser, baseURL }, testInfo) => {
    const context = await browser.newContext({ baseURL, viewport: { width: scenario.width, height: 960 },
      javaScriptEnabled: scenario.javaScriptEnabled, reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/zh');
      const courses = page.getByRole('region', { name: '入门', exact: true });
      const card = courses.getByRole('link', { name: '设计 101', exact: true });
      await expect(card).toHaveAttribute('href', course);
      await expect(card.locator('.disk-level')).toHaveText('入门');
      await expect(card.locator('[data-slot="course-update-stamp"]')).toHaveText('更新中');
      await expect(card.locator('[data-slot="course-card-image"], img')).toHaveCount(0);
      await expect(card).toHaveAccessibleDescription(/不需要设计基础/);
      await testInfo.attach('Design course card', { body: await card.screenshot(), contentType: 'image/png' });
      await card.focus();
      await card.press('Enter');
      await expect(page).toHaveURL(course);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('设计 101');
      await expect(page.getByRole('banner').locator('.mac-window-heading')).toHaveText('设计 101');
      await expect(page.locator('main [data-slot="course-update"]')).toContainText('这门课还在更新。');
      await expect(page.locator('#course-catalog, [data-slot="course-hero"], [data-slot="hero-primary-action"]')).toHaveCount(0);
      await expect(page.getByRole('contentinfo')).toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      if (scenario.javaScriptEnabled) {
        const accessibility = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
        expect(accessibility.violations).toEqual([]);
      }
      await testInfo.attach('Design course overview', { body: await page.screenshot({ fullPage: true, animations: 'disabled' }), contentType: 'image/png' });

      await page.goto(lesson);
      await expect(page).toHaveURL(lesson);
      await expect(page.locator('article h1')).toHaveText('关于本课程');
      await expect(page.locator('article > .prose')).toContainText('设计判断力');
      if (scenario.javaScriptEnabled) {
        const accessibility = await new AxeBuilder({ page }).include('article').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
        expect(accessibility.violations).toEqual([]);
      }
      await page.goto(course);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('设计 101');
      await page.reload();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('设计 101');
      expect(errors).toEqual([]);
    } finally { await context.close(); }
  });
}
