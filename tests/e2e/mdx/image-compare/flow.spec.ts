import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.skip(process.env.CONTENT_TEST === '1', 'Uses the published Coding 101 lesson.');
const lesson = '/zh/courses/coding-101/frameworks-components-and-tailwindcss';
const compare = (page: Page) => page.locator('[data-component="image-compare"]').first();

async function capture(page: Page, name: string) {
  await test.info().attach(name, { body: await compare(page).screenshot({ animations: 'disabled' }), contentType: 'image/png' });
}

test('renders the before/after comparison right after the coss ui paragraph and passes accessibility checks', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto(lesson);
  const frame = compare(page);
  await frame.scrollIntoViewIfNeeded();
  await expect(frame).toHaveAttribute('data-position', '50');
  await expect(frame).toHaveCSS('border-radius', '4px');
  await expect(frame.locator('[data-slot="compare-handle"]')).toHaveCSS('border-radius', '4px');
  await expect(frame.locator('[data-slot="compare-header"]')).toHaveCount(0);

  const images = frame.locator('img');
  await expect(images).toHaveCount(2);
  for (const image of await images.all()) {
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(frame.locator('[data-slot="compare-before"] img')).toHaveAttribute('alt', /替换组件库前/);
  await expect(frame.locator('[data-slot="compare-after"] img')).toHaveAttribute('alt', /coss ui/);

  const placement = await frame.evaluate((element) => {
    const siblings = [...element.parentElement!.children];
    const preceding = siblings.slice(0, siblings.indexOf(element));
    return {
      heading: preceding.filter(node => node.tagName === 'H2').at(-1)?.textContent,
      previous: element.previousElementSibling?.textContent,
    };
  });
  expect(placement.heading).toContain('二、组件库：按钮和弹窗不用从零造');
  expect(placement.previous).toContain('冷酷小猫');
  expect(placement.previous).toContain('coss ui 组件库');

  const accessibility = await new AxeBuilder({ page })
    .include('[data-component="image-compare"]')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(accessibility.violations).toEqual([]);
  await capture(page, 'image-compare-initial-50');
  await test.info().attach('Image compare placement and accessibility', {
    body: JSON.stringify({ placement, accessibility }, null, 2),
    contentType: 'application/json',
  });
});

test('supports press-and-hold horizontal dragging and keyboard navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto(lesson);
  const frame = compare(page);
  await frame.scrollIntoViewIfNeeded();
  const stage = frame.locator('[data-slot="compare-stage"]');
  const divider = frame.locator('[data-slot="compare-divider"]');
  const slider = frame.getByRole('slider', { name: '拖动对比：替换前 与 coss ui' });

  const box = (await stage.boundingBox())!;
  const centerY = box.y + box.height / 2;

  await page.mouse.move(box.x + box.width * 0.5, centerY);
  await page.mouse.down();
  await expect(stage).toHaveAttribute('data-dragging', 'true');
  await page.mouse.move(box.x + box.width * 0.22, centerY, { steps: 10 });
  await page.mouse.up();
  await expect(stage).toHaveAttribute('data-dragging', 'false');

  const leftPos = Number(await frame.getAttribute('data-position'));
  expect(leftPos).toBeGreaterThanOrEqual(19);
  expect(leftPos).toBeLessThanOrEqual(25);
  const leftDivider = (await divider.boundingBox())!;
  expect(leftDivider.x + leftDivider.width / 2).toBeCloseTo(box.x + box.width * (leftPos / 100), -1);
  await capture(page, 'image-compare-dragged-left');

  await page.mouse.move(box.x + box.width * 0.22, centerY);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.82, centerY, { steps: 10 });
  await page.mouse.up();

  const rightPos = Number(await frame.getAttribute('data-position'));
  expect(rightPos).toBeGreaterThanOrEqual(79);
  expect(rightPos).toBeLessThanOrEqual(85);
  await capture(page, 'image-compare-dragged-right');

  await page.mouse.move(box.x + box.width * 0.82, centerY);
  await page.mouse.down();
  await page.mouse.move(box.x - 40, centerY, { steps: 5 });
  await page.mouse.up();
  await expect(frame).toHaveAttribute('data-position', '0');

  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(frame).toHaveAttribute('data-position', '1');
  await expect(slider).toHaveAttribute('aria-valuetext', '替换前占 1%，coss ui占 99%');
  await page.keyboard.press('End');
  await expect(frame).toHaveAttribute('data-position', '100');
  await page.keyboard.press('Home');
  await expect(frame).toHaveAttribute('data-position', '0');
});

for (const scenario of [{ width: 320, font: '16px' }, { width: 390, font: '24px' }]) {
  test(`fits ${scenario.width}px with ${scenario.font} text without overflow`, async ({ page }) => {
    await page.setViewportSize({ width: scenario.width, height: 844 });
    await page.goto(lesson);
    await page.evaluate(font => { document.documentElement.style.fontSize = font; }, scenario.font);
    const frame = compare(page);
    await frame.scrollIntoViewIfNeeded();
    const geometry = await frame.evaluate(element => ({
      frame: element.getBoundingClientRect().toJSON(),
      fits: element.scrollWidth <= element.clientWidth + 1,
      pageFits: document.documentElement.scrollWidth <= window.innerWidth,
      touchAction: getComputedStyle(element.querySelector('[data-slot="compare-slider"]')!).touchAction,
    }));
    expect(geometry.fits).toBe(true);
    expect(geometry.pageFits).toBe(true);
    expect(geometry.touchAction).toBe('pan-y');
    await capture(page, `image-compare-${scenario.width}px-${scenario.font}`);
  });
}

test('remains readable with both images visible when JavaScript is disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(lesson);
    const frame = compare(page);
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute('data-position', '50');
    for (const image of await frame.locator('img').all()) {
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    await capture(page, 'image-compare-no-js');
  } finally { await context.close(); }
});
