import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.skip(process.env.CONTENT_TEST === '1', 'Uses published blog articles.');

const article = '/zh/blog/ai-reading-list-2026';
const follow = '关注 Jimmy';
const qr = '查看公众号二维码';

async function capture(page: Page, name: string) {
  await test.info().attach(name, { body: await page.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
}

test('the sticky blog author yields to notes and the end card', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(article);
  const rail = page.locator('[data-slot="blog-author-rail"]');
  const byline = page.locator('[data-slot="blog-byline"]');
  const footer = page.locator('[data-slot="blog-author-footer"]');
  const collapse = rail.getByRole('button', { name: '收起作者卡片' });
  const expand = rail.getByRole('button', { name: '展开作者卡片' });
  const trigger = rail.getByRole('button', { name: follow });
  await expect(collapse).toBeInViewport();
  await expect(byline).toBeHidden();
  await expect(rail.getByRole('link', { name: '在 X 上关注' })).toHaveAttribute('href', 'https://x.com/thinkingjimmy');
  await page.evaluate(() => document.fonts.ready);
  await capture(page, 'Blog author sidebar');
  await collapse.press('Enter');
  await expect(expand).toBeFocused();
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: '作者与关注方式' });
  await expect(dialog).toContainText('本文作者');
  await expect(dialog).not.toContainText('给项目 Star');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expand.press('Enter');
  await expect(collapse).toBeFocused();
  await rail.getByRole('link', { name: qr }).click();
  await expect(page.locator('[data-image-viewer]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-image-viewer]')).toHaveCount(0);

  const outline = page.locator('[data-slot="lesson-toc"]');
  await outline.getByRole('link', { name: /^2\.3 / }).click();
  const note = page.locator('[data-jimmy-note-card="mom-test-edition"]');
  await expect(note).toBeInViewport();
  await expect(note.locator('[data-slot="note-signature"]')).toHaveText('Jimmy 的批注');
  await expect(collapse).toBeHidden();
  await expect(trigger).toBeInViewport();
  const bounds = (await rail.boundingBox())!;
  expect(bounds.y + bounds.height).toBeLessThan((await note.boundingBox())!.y);
  await capture(page, 'Blog author with note');
  await rail.getByRole('button', { name: '作者与关注方式' }).click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await note.evaluate(el => el.scrollIntoView({ block: 'start' }));
  await expect.poll(async () => {
    const box = (await rail.boundingBox())!;
    return box.y + box.height - (await note.boundingBox())!.y;
  }).toBeLessThan(0);
  await outline.getByRole('link', { name: /^3\.2 / }).click();
  await expect(collapse).toBeInViewport();
  await page.locator('[data-slot="lesson-region"]').evaluate(el => { el.scrollTop = el.scrollHeight; });
  await expect(footer).toBeInViewport();
  await expect(rail).toBeHidden();
  await expect(footer.getByRole('link', { name: '在 X 上关注' })).toHaveAttribute('href', 'https://x.com/thinkingjimmy');
  await capture(page, 'Blog author footer');
  await page.locator('[data-slot="lesson-region"]').evaluate(el => { el.scrollTop = 0; });
  await expect(collapse).toBeInViewport();
  const handle = page.getByRole('separator', { name: '调整侧栏宽度' });
  await handle.press('End');
  await expect(byline).toBeInViewport();
  await expect(rail).toBeHidden();
  await handle.press('Home');
  await expect(byline).toBeHidden();
  await expect(collapse).toBeInViewport();
});

test('a blog without notes keeps the card in view while reading', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/zh/blog/no-more-slop-01');
  const rail = page.locator('[data-slot="blog-author-rail"]');
  await expect(page.locator('[data-slot="jimmy-note-rail"]')).toHaveCount(0);
  await expect(rail).toBeInViewport();
  await page.locator('article h2').nth(2).evaluate(el => el.scrollIntoView({ block: 'start' }));
  await expect(rail).toBeInViewport({ ratio: 1 });
  await expect(rail.getByRole('button', { name: follow })).toBeInViewport();
});

test('a narrow blog offers an inline byline, keyboard follow dialog and working QR code at the end', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(article);
  const byline = page.locator('[data-slot="blog-byline"]');
  const trigger = byline.getByRole('button', { name: follow });
  const footer = page.locator('[data-slot="blog-author-footer"]');
  await expect(page.locator('[data-slot="blog-author-rail"]')).toBeHidden();
  await expect(trigger).toBeInViewport();
  await page.evaluate(() => document.fonts.ready);
  await capture(page, 'Blog byline');
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog', { name: '作者与关注方式' });
  await expect(dialog.getByRole('link', { name: '关注小红书' })).toBeVisible();
  await expect(dialog.getByRole('link', { name: '关注哔哩哔哩' })).toBeVisible();
  await expect(dialog.getByRole('link', { name: qr })).toBeInViewport();
  await capture(page, 'Blog follow dialog');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await footer.scrollIntoViewIfNeeded();
  await expect(byline).not.toBeInViewport();
  await expect(footer).toContainText('定期分享我对 AI 的新理解和实践。');
  await capture(page, 'Blog mobile footer');
  await footer.getByRole('link', { name: qr }).click();
  await expect(page.locator('[data-image-viewer]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(footer.getByRole('link', { name: qr })).toBeFocused();
  await page.setViewportSize({ width: 320, height: 720 });
  await footer.scrollIntoViewIfNeeded();
  for (const block of [byline, footer, footer.locator('[data-slot="author-card"]')]) {
    expect(await block.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
  }
  await capture(page, 'Blog small footer');
  const audit = await new AxeBuilder({ page }).include('[data-slot="blog-byline"]').include('[data-slot="blog-author-footer"]')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(audit.violations).toEqual([]);
});

test('a blog opened alongside another article only shows the primary author prompts', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(article + '?read=/zh/blog/no-more-slop-01');
  await expect(page.locator('article')).toHaveCount(2);
  await expect(page.locator('[data-slot="blog-byline"]')).toHaveCount(1);
  await expect(page.locator('[data-slot="blog-author-footer"]')).toHaveCount(1);
  await expect(page.locator('[data-slot="blog-author-rail"]')).toBeHidden();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the byline links to the working social links and QR code', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(article);
    await page.locator('[data-slot="blog-byline"]').getByRole('link', { name: follow }).click();
    await expect(page.locator('#blog-follow')).toBeInViewport();
    await expect(page.locator('#blog-follow').getByRole('link', { name: qr })).toHaveAttribute('href', '/images/social/wechat-qr.png');
  });
});
