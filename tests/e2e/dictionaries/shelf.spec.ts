import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { locales } from '../../../src/lib/i18n/config';
import { localePath } from '../../../src/lib/i18n/routing';

const shelf = '/zh/dictionaries';
const design = '/zh/vocabulary/typography';

test('the homepage book stack waits behind the Mac and opens the shelf', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/zh');
  const stack = page.getByRole('banner').getByRole('link', { name: '词典', exact: true });
  const stackArt = page.locator('[data-home-device="dictionaries"] img');
  const art = page.locator('[data-slot="home-hero-art"]');
  await expect(stack).toHaveText('');
  await stackArt.evaluate((image: HTMLImageElement) => image.decode());
  const entrance = (await stackArt.boundingBox())!;
  const stage = (await art.boundingBox())!;
  const mac = (await page.locator('[data-home-device="courses"]').boundingBox())!;
  expect(entrance.x).toBeGreaterThan(stage.x + stage.width / 2);
  expect(entrance.y + entrance.height).toBeLessThan(mac.y + mac.height * .7);
  await expect(page.locator('#catalog [data-dictionary-disk]')).toHaveCount(0);
  await testInfo.attach('Homepage book stack', { body: await page.screenshot(), contentType: 'image/png' });
  await stack.click();
  await expect(page).toHaveURL(shelf);
  await expect(page.locator('.home-gallery')).not.toHaveAttribute('data-home-switching');
  await expect(page.locator('[data-home-device="dictionaries"]')).toHaveAttribute('data-front', '');
  const front = (await stackArt.boundingBox())!;
  expect(front.width).toBeGreaterThan(entrance.width * 1.6);
  expect(front.width).toBeLessThan(mac.width);
  const hero = page.getByRole('banner');
  await expect(hero).toHaveAttribute('data-slot', 'home-hero');
  await expect(hero.getByRole('link', { name: '词典', exact: true })).toHaveAttribute('aria-current', 'page');
  const main = page.getByRole('main', { name: '词典', exact: true });
  const divider = main.getByRole('heading', { level: 1, name: '词典', exact: true });
  await expect(divider).toHaveClass('disk-group-title');
  const rule = await divider.evaluate(heading => {
    const line = getComputedStyle(heading, '::after');
    return { height: line.height, width: parseFloat(line.width) };
  });
  expect(rule.height).toBe('1px');
  expect(rule.width).toBeGreaterThan(100);
  const books = main.getByRole('link');
  await expect(books).toHaveCount(3);
  await expect(main.getByRole('heading', { level: 2 })).toHaveText(['设计词典', '动画词典', '编程术语词典']);
  for (const image of await books.locator('img').all()) await image.evaluate((cover: HTMLImageElement) => cover.decode());
  const [heroBox, dividerBox, iconBox] = await Promise.all([hero.boundingBox(), divider.boundingBox(), books.first().locator('img').boundingBox()]);
  expect(heroBox!.y + heroBox!.height).toBeLessThan(dividerBox!.y);
  expect(dividerBox!.y + dividerBox!.height).toBeLessThan(iconBox!.y);
  expect((await new AxeBuilder({ page }).include('#main-content').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  await testInfo.attach('Hero, divider and book covers', { body: await page.screenshot(), contentType: 'image/png' });
});

for (const [width, input] of [[1440, 'mouse'], [320, 'touch']] as const) {
  test(`the cover opens with ${input} before the dictionary loads`, async ({ browser, baseURL }, testInfo) => {
    const context = await browser.newContext({ baseURL, viewport: { width, height: 900 }, hasTouch: input === 'touch', reducedMotion: 'no-preference' });
    const page = await context.newPage();
    let release!: () => void;
    const response = new Promise<void>(resolve => { release = resolve; });
    await page.route(url => url.pathname === design && url.searchParams.has('_rsc'), async route => {
      await response;
      await route.continue();
    });
    try {
      await page.goto(input === 'touch' ? '/zh?view=resources' : shelf);
      if (input === 'touch') {
        const arrow = page.getByRole('link', { name: '向右切到词典', exact: true });
        const target = (await arrow.boundingBox())!;
        expect(target.width).toBeGreaterThanOrEqual(44);
        expect(target.height).toBeGreaterThanOrEqual(44);
        await arrow.tap();
      }
      const book = page.getByRole('link', { name: '设计词典', exact: true });
      const cover = book.locator('.dictionary-book-cover');
      await book.locator('img').evaluate((image: HTMLImageElement) => image.decode());
      const activate = () => input === 'touch' ? book.tap() : book.click();
      if (input === 'mouse') {
        await activate();
        await expect(book).toHaveAttribute('data-opening', '');
        await page.keyboard.press('Escape');
        await expect(book).not.toHaveAttribute('data-opening');
        await expect(book).toBeFocused();
        await expect(page).toHaveURL(shelf);
      }
      await activate();
      await expect(book).toHaveAttribute('data-opening', '');
      await expect.poll(() => cover.evaluate(element => element.getAnimations().some(animation => animation.playState === 'finished'))).toBe(true);
      await expect(page).toHaveURL(shelf);
      const spread = await cover.boundingBox();
      expect(spread!.x).toBeGreaterThanOrEqual(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await testInfo.attach(`Open cover at ${width}px`, { body: await page.screenshot(), contentType: 'image/png' });
      release();
      await expect(page).toHaveURL(design);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('文字排版');
      await page.goBack();
      await expect(page).toHaveURL(shelf);
      await expect(book).not.toHaveAttribute('data-opening');
      await testInfo.attach(`Closed covers at ${width}px`, { body: await page.screenshot(), contentType: 'image/png' });
    } finally {
      release();
      await context.close();
    }
  });
}

test('each reader uses its own cover accent and links back without JavaScript', async ({ browser, baseURL }, testInfo) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto('/zh');
    await page.getByRole('banner').getByRole('link', { name: '词典', exact: true }).press('Enter');
    for (const [title, path, color] of [
      ['设计词典', design, 'rgb(53, 81, 60)'],
      ['动画词典', '/zh/animation-vocabulary/entrances-and-exits', 'rgb(52, 83, 118)'],
      ['编程术语词典', '/zh/programming-vocabulary/static-website', 'rgb(120, 67, 55)'],
    ]) {
      await page.getByRole('main').getByRole('link', { name: title, exact: true }).press('Enter');
      await expect(page).toHaveURL(path);
      await expect(page.locator('[data-slot="site-window"]')).toHaveCSS('background-color', 'rgb(251, 246, 234)');
      await expect(page.getByRole('banner')).toHaveCSS('border-bottom-color', color);
      await testInfo.attach(title, { body: await page.screenshot(), contentType: 'image/png' });
      await page.getByRole('banner').getByRole('link', { name: '词典', exact: true }).press('Enter');
      await expect(page).toHaveURL(shelf);
    }
  } finally { await context.close(); }
});

test('localized dictionary shelves have canonical routes and stay in the language switcher', async ({ page, request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const locale of locales) {
    const path = localePath(locale, '/dictionaries');
    await page.goto(path);
    await expect(page.getByRole('main').getByRole('link')).toHaveCount(3);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${path}$`));
    expect(sitemap).toContain(`${path}</loc>`);
  }
  await page.locator('.language-picker summary').press('Enter');
  await page.locator('.language-picker a[hreflang="fr"]').press('Enter');
  await expect(page).toHaveURL('/fr/dictionaries');
});
