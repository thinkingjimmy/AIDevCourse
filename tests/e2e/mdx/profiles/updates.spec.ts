import { expect, test } from '@playwright/test';
import { author } from '../../../../src/lib/site-config';

test.skip(process.env.CONTENT_TEST === '1', 'Uses the published introductory lessons.');

const lesson = '/zh/courses/getting-started/about-this-course';

test('the FAQ shows a scannable WeChat code directly below the sponsorship invitation', async ({ page }) => {
  await page.goto('/zh/courses/getting-started/faq');
  const code = page.locator('article').getByRole('link', { name: '查看公众号二维码', exact: true });
  await expect(code).toHaveAttribute('href', author.wechatQrImage);
  await expect(code.getByRole('img')).toHaveAttribute('src', author.wechatQrImage);
  expect(await code.evaluate(node => node.previousElementSibling?.textContent)).toContain('商单投放需求');
  for (const width of [1440, 320]) {
    await page.setViewportSize({ width, height: 800 });
    await code.scrollIntoViewIfNeeded();
    await expect(code).toBeInViewport({ ratio: 0.99 });
    const box = (await code.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(147);
    expect(box.height).toBeCloseTo(box.width, 0);
    await code.screenshot({ path: test.info().outputPath(`faq-qr-${width}.png`) });
  }
  await code.click();
  await expect(page.locator('[data-image-viewer] img')).toHaveAttribute('src', author.wechatQrImage);
  await page.keyboard.press('Escape');
  await expect(code).toBeFocused();
});

test('the lesson places the WeChat button immediately after the website on desktop and mobile', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.route('**/api/link-preview?*', route => route.fulfill({ json: { title: 'Video channel' } }));
  await page.goto(lesson);
  const channels = page.locator('[data-component="update-channels"]');
  await expect(channels.locator('[data-slot="author-identity"], .author-window-bar')).toHaveCount(0);
  await expect(channels.getByRole('link', { name: 'X', exact: true })).toBeVisible();
  await expect(channels.getByRole('link', { name: '小红书', exact: true })).toBeVisible();
  const links = channels.getByRole('link');
  await expect(links).toHaveCount(4);
  expect(await links.evaluateAll(items => items.map(item => item.getAttribute('href')))).toEqual([
    author.xUrl, author.xiaohongshuUrl, author.bilibiliUrl, author.websiteUrl,
  ]);
  await expect(channels.locator('[data-link-preview]')).toHaveCount(4);
  const video = channels.getByRole('link', { name: 'Bilibili', exact: true });
  await expect(channels.locator('p').filter({ hasText: '趋势和资讯' })).toContainText('我还计划在 Bilibili 定期更新有关 AI 的视频播客。敬请期待。');
  await expect(channels.getByText(/视频播客/)).toHaveCount(1);
  await video.hover();
  await expect(page.getByRole('tooltip')).toContainText('Video channel');
  await page.keyboard.press('Escape');

  const wechat = channels.getByRole('button', { name: '微信公众号', exact: true });
  await expect(channels.locator('img')).toHaveCount(0);
  await expect(wechat).toHaveAttribute('aria-expanded', 'false');

  for (const width of [1440, 390, 375, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const [first, second, third, website, account] = await channels.locator('a, button').evaluateAll(items =>
      items.map(item => item.getBoundingClientRect().toJSON()));
    expect([first, second, third].every(button => button.y === first.y && button.width >= 44 && button.height >= 44)).toBe(true);
    if (width === 1440) expect(website.top).toBe(first.top);
    else expect(website.top).toBeGreaterThan(first.bottom);
    expect(account.y).toBe(website.top);
    expect(account.x).toBeGreaterThan(website.right);
    expect(account.height).toBe(website.height);
    expect(account.height).toBeGreaterThanOrEqual(44);
    expect(await channels.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
  }
  await page.addStyleTag({ content: 'html:root { font-size: 20px !important; }' });
  const website = (await links.nth(3).boundingBox())!;
  expect((await wechat.boundingBox())!.y).toBeGreaterThan(website.y + website.height);
  expect(await channels.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
});

test('the WeChat button toggles an anchored QR popover without moving the lesson', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto(lesson);
  const wechat = page.getByRole('button', { name: '微信公众号', exact: true });
  const popover = page.getByRole('dialog', { name: '扫码关注公众号' });
  await wechat.hover();
  await expect(popover).toHaveCount(0);
  const before = (await wechat.boundingBox())!;
  await wechat.click();
  await expect(wechat).toHaveAttribute('aria-expanded', 'true');
  await expect(popover).toBeInViewport({ ratio: 0.99 });
  await expect(popover.locator('img')).toHaveAttribute('src', author.wechatQrImage);
  await expect(popover.getByRole('link')).toHaveAttribute('href', author.wechatQrImage);
  await expect(page.locator('[data-slot="dialog-overlay"]')).toHaveCount(0);
  const qr = (await popover.boundingBox())!;
  expect(qr.y + qr.height).toBeLessThan(before.y);
  expect(qr.x + qr.width / 2).toBeCloseTo(before.x + before.width / 2, -1);
  expect(await wechat.boundingBox()).toEqual(before);
  await wechat.click();
  await expect(popover).toHaveCount(0);
  await wechat.click();
  await expect(popover).toBeVisible();
  await page.locator('article h2').last().click({ position: { x: 2, y: 2 } });
  await expect(popover).toHaveCount(0);
  await expect(wechat).toHaveAttribute('aria-expanded', 'false');
});

test.describe('WeChat on touch screens', () => {
  test.use({ hasTouch: true });

  test('the WeChat popover fits narrow and short screens and opens the original image', async ({ page }) => {
    await page.goto(lesson);
    const wechat = page.getByRole('button', { name: '微信公众号', exact: true });
    const popover = page.locator('[data-slot="wechat-popover"]');
    for (const viewport of [{ width: 320, height: 568 }, { width: 640, height: 360 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      await wechat.tap();
      await expect(popover).toBeInViewport({ ratio: 0.99 });
      const box = (await popover.boundingBox())!;
      expect(box.width).toBeGreaterThan(100);
      expect(box.height).toBeCloseTo(box.width, 0);
      await page.keyboard.press('Escape');
      await expect(wechat).toBeFocused();
    }
    await wechat.tap();
    await popover.getByRole('link').tap();
    const viewer = page.locator('[data-image-viewer]');
    await expect(viewer.locator('img')).toHaveAttribute('src', author.wechatQrImage);
    await expect(viewer.locator('img')).toBeInViewport({ ratio: 0.99 });
    await viewer.getByRole('button', { name: '关闭', exact: true }).tap();
    await expect(viewer).toHaveCount(0);
    await expect(popover.getByRole('link')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(wechat).toBeFocused();
  });
});
