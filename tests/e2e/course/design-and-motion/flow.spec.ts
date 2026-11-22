import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { vocabularyCategories } from '../../../../src/lib/vocabulary/catalog';
import { animationCategories } from '../../../../src/lib/vocabulary/animation';

test.use({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });

test('dictionary category pages render all terms in SSR HTML with unique descriptions and main lesson links', async ({ page, request }, testInfo) => {
  const designMessages = JSON.parse(readFileSync('src/messages/vocabulary/zh.json', 'utf8'));
  const animationMessages = JSON.parse(readFileSync('src/messages/animation-vocabulary/zh.json', 'utf8'));

  const designHtml = await (await request.get('/zh/vocabulary/typography')).text();
  expect(designHtml).not.toContain('vocabulary-static');
  expect(designHtml).toContain('\\"leading\\":{\\"href\\":\\"/zh/courses/design-101/readable-body-text\\"');
  expect(designHtml).not.toContain('\\"srgb\\":{\\"href\\":');
  for (const [id] of vocabularyCategories[0].terms) {
    expect(designHtml).toContain(`data-term="${id}"`);
  }
  expect(designHtml).toContain(designMessages.categoryDescriptions.typography);

  const animationHtml = await (await request.get('/zh/animation-vocabulary/entrances-and-exits')).text();
  expect(animationHtml).not.toContain('vocabulary-static');
  expect(animationHtml).toContain('\\"fade-in\\":{\\"href\\":\\"/zh/courses/motion-101/entrances-and-exits\\"');
  expect(animationHtml).not.toContain('\\"jank\\":{\\"href\\":');
  for (const [id] of animationCategories[0].terms) {
    expect(animationHtml).toContain(`data-term="${id}"`);
  }
  expect(animationHtml).toContain(animationMessages.categoryDescriptions['entrances-and-exits']);

  const descriptions = new Set<string>();
  for (const category of vocabularyCategories) descriptions.add(designMessages.categoryDescriptions[category.id]);
  expect(descriptions.size).toBe(vocabularyCategories.length);

  await page.goto('/zh/vocabulary/typography');
  const leadingLink = page.locator('#leading [data-slot="vocabulary-lesson-link"]');
  await expect(leadingLink).toHaveAttribute('href', '/zh/courses/design-101/readable-body-text');
  await leadingLink.click();
  await expect(page).toHaveURL('/zh/courses/design-101/readable-body-text');
  await expect(page.locator('[data-slot="vocabulary-embed"] [data-term="leading"]')).toBeVisible();
  await expect(page.locator('.course-prose a[href*="/vocabulary/"], .course-prose a[href*="/animation-vocabulary/"]')).toHaveCount(0);
  await testInfo.attach('Design 101 embedded vocabulary card', { body: await page.screenshot(), contentType: 'image/png' });

  await page.goto('/zh/animation-vocabulary/entrances-and-exits');
  const fadeInLink = page.locator('#fade-in [data-slot="vocabulary-lesson-link"]');
  await expect(fadeInLink).toHaveAttribute('href', '/zh/courses/motion-101/entrances-and-exits');
  await fadeInLink.click();
  await expect(page).toHaveURL('/zh/courses/motion-101/entrances-and-exits');
  await expect(page.locator('[data-slot="vocabulary-embed"] [data-term="fade-in"]')).toBeVisible();
  await expect(page.locator('.course-prose a[href*="/vocabulary/"], .course-prose a[href*="/animation-vocabulary/"]')).toHaveCount(0);
  await testInfo.attach('Motion 101 embedded vocabulary card', { body: await page.screenshot(), contentType: 'image/png' });

  await page.goto('/vocabulary/typography');
  await expect(page.locator('[data-slot="vocabulary-lesson-link"]')).toHaveCount(0);
});
