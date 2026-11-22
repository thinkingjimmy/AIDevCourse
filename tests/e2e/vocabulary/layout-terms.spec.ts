import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { locales, htmlLanguages } from '../../../src/lib/i18n/config';
import { localePath } from '../../../src/lib/i18n/routing';
import { layoutTerms } from '../../../src/lib/vocabulary/catalog';

test.use({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
const path = '/zh/vocabulary/layout';

async function settle(element: Locator) {
  await element.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}

test('layout: English definitions preserve all 18 complete source entries', async ({ page }, testInfo) => {
  const source = JSON.parse(readFileSync('tests/e2e/vocabulary/fixtures/layout-source.json', 'utf8'));
  await page.goto('/vocabulary/layout#z-index');
  await expect(page.locator('.vocabulary-term')).toHaveCount(18);
  const evidence = [];
  for (const [id] of layoutTerms) {
    await expect(page.locator(`#${id}-title`)).toHaveText(source.terms[id].title);
    const definition = await page.locator(`#${id} .vocabulary-definition`).innerText();
    const sha256 = createHash('sha256').update(definition).digest('hex');
    expect(sha256, `${id} must match the complete source text`).toBe(source.terms[id].sha256);
    evidence.push({ id, sha256 });
  }
  await testInfo.attach('Layout source verification', { body: JSON.stringify({ url: source.url, terms: evidence }, null, 2), contentType: 'application/json' });
});

test('layout: all 18 examples demonstrate their spatial behavior with keyboard controls', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${path}#z-index`);
  await expect(page.locator('.vocabulary-term')).toHaveCount(18);
  const card = (id: string) => page.locator(`#${id}`);
  const range = async (id: string, key: string) => {
    const slider = card(id).getByRole('slider');
    await slider.focus();
    await slider.press(key);
    await settle(slider);
  };
  const select = async (id: string, index: number) => {
    const tab = card(id).getByRole('tab').nth(index);
    await tab.focus();
    await tab.press('Enter');
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await settle(tab);
  };
  const evidence: Record<string, unknown> = {};

  // 1. Border radius
  const radius = card('border-radius');
  await expect(radius.locator('.layout-radius-inner')).toHaveCSS('border-top-left-radius', '56px');
  await select('border-radius', 1);
  await expect(radius.locator('.layout-radius-inner')).toHaveCSS('border-top-left-radius', '36px');
  await range('border-radius', 'End');
  await expect(radius.locator('.layout-radius-inner')).toHaveCSS('border-top-left-radius', '28px');
  evidence.borderRadius = { matched: '56px', concentric20: '36px', concentric28: '28px' };

  // 2. Gap
  const gapCard = card('gap');
  const trailingSpace = () => gapCard.locator('.layout-gap-box').evaluate(box => {
    const boxRect = box.getBoundingClientRect();
    const style = getComputedStyle(box);
    const innerRight = boxRect.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight);
    const last = box.querySelector('.layout-gap-item:last-of-type')!.getBoundingClientRect();
    return innerRight - last.right;
  });
  expect(await trailingSpace()).toBeCloseTo(14, 1);
  await select('gap', 1);
  expect(await trailingSpace()).toBeCloseTo(0, 1);
  evidence.gap = { marginTrailing: 14, gapTrailing: await trailingSpace() };

  // 3. Negative space
  const spaceCard = card('negative-space').locator('.layout-space-card');
  const tightHeight = (await spaceCard.boundingBox())!.height;
  await range('negative-space', 'End');
  const openHeight = (await spaceCard.boundingBox())!.height;
  expect(openHeight).toBeGreaterThan(tightHeight + 20);
  evidence.negativeSpace = { tightHeight, openHeight };

  // 4. Flexbox
  const flex = card('flexbox');
  const flexMetrics = () => flex.locator('.layout-flex-item').evaluateAll(items => items.map(el => {
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  }));
  const rowGrow1 = await flexMetrics();
  expect(rowGrow1[1].x).toBeGreaterThan(rowGrow1[0].x);
  expect(rowGrow1[1].w).toBeCloseTo(rowGrow1[2].w, 1);
  await range('flexbox', 'Home');
  const rowGrow0 = await flexMetrics();
  expect(rowGrow0[1].w).toBeCloseTo(rowGrow0[0].w, 1);
  expect(rowGrow0[2].w).toBeGreaterThan(rowGrow0[1].w + 20);
  await range('flexbox', 'End');
  const rowGrow3 = await flexMetrics();
  expect(rowGrow3[1].w).toBeGreaterThan(rowGrow3[2].w + 20);
  await select('flexbox', 1);
  const colGrow3 = await flexMetrics();
  expect(colGrow3[1].y).toBeGreaterThan(colGrow3[0].y);
  expect(colGrow3[1].h).toBeGreaterThan(colGrow3[2].h + 5);
  evidence.flexbox = { rowGrow1: rowGrow1[1].w, rowGrow3: rowGrow3[1].w, colGrow3: colGrow3[1].h };

  // 5. Auto layout
  const autoFrame = card('auto-layout').locator('.layout-auto-frame');
  await range('auto-layout', 'Home');
  const oneWide = (await autoFrame.boundingBox())!.width;
  await range('auto-layout', 'End');
  const threeWide = (await autoFrame.boundingBox())!.width;
  expect(threeWide).toBeGreaterThan(oneWide + 40);
  await select('auto-layout', 1);
  const threeTall = (await autoFrame.boundingBox())!.height;
  await range('auto-layout', 'Home');
  const oneTall = (await autoFrame.boundingBox())!.height;
  expect(threeTall).toBeGreaterThan(oneTall + 30);
  evidence.autoLayout = { oneWide, threeWide, oneTall, threeTall };

  // 6. Layout shift
  const shift = card('layout-shift');
  const shiftButton = shift.getByRole('button');
  const textTop = () => shift.locator('.layout-shift-text').evaluate(el => el.getBoundingClientRect().top);
  const beforeUnreserved = await textTop();
  await shiftButton.focus();
  await shiftButton.press('Enter');
  await settle(shift);
  const afterUnreserved = await textTop();
  expect(afterUnreserved - beforeUnreserved).toBeGreaterThan(50);
  await select('layout-shift', 1);
  const beforeReserved = await textTop();
  await shiftButton.focus();
  await shiftButton.press('Enter');
  await settle(shift);
  const afterReserved = await textTop();
  expect(afterReserved).toBeCloseTo(beforeReserved, 1);
  evidence.layoutShift = { unreservedDelta: afterUnreserved - beforeUnreserved, reservedDelta: afterReserved - beforeReserved };

  // 7. Overflow
  const overflowBox = card('overflow').locator('.layout-overflow-box');
  await expect(overflowBox).toHaveCSS('overflow-y', 'hidden');
  await select('overflow', 1);
  await expect(overflowBox).toHaveCSS('overflow-y', 'scroll');
  await select('overflow', 2);
  await expect(overflowBox).toHaveCSS('overflow-y', 'auto');
  const scrollable = await overflowBox.evaluate(el => {
    el.scrollTop = 40;
    return { scrollTop: el.scrollTop, overflows: el.scrollHeight > el.clientHeight };
  });
  expect(scrollable.overflows).toBe(true);
  expect(scrollable.scrollTop).toBeGreaterThan(0);
  evidence.overflow = scrollable;

  // 8. Sticky positioning (starts scrolled past threshold, preserves scroll across tabs)
  const sticky = card('sticky-positioning');
  const stickyOffset = () => sticky.locator('.layout-sticky-viewport').evaluate(vp => {
    const vpTop = vp.getBoundingClientRect().top;
    const barTop = vp.querySelector('.layout-sticky-header')!.getBoundingClientRect().top;
    return barTop - vpTop;
  });
  const initialStuck = await stickyOffset();
  expect(initialStuck).toBeGreaterThanOrEqual(-1);
  expect(initialStuck).toBeLessThanOrEqual(4);
  await select('sticky-positioning', 1);
  const brokenOffset = await stickyOffset();
  expect(brokenOffset).toBeLessThan(-10);
  evidence.sticky = { initialStuck, brokenOffset };

  // 9. Aspect ratio
  const aspectBox = card('aspect-ratio').locator('.layout-aspect-box');
  const boxRatio = () => aspectBox.evaluate(el => {
    const r = el.getBoundingClientRect();
    return r.width / r.height;
  });
  expect(await boxRatio()).toBeCloseTo(16 / 9, 1);
  await select('aspect-ratio', 1);
  expect(await boxRatio()).toBeCloseTo(4 / 3, 1);
  await select('aspect-ratio', 2);
  expect(await boxRatio()).toBeCloseTo(1, 1);
  await range('aspect-ratio', 'Home');
  expect(await boxRatio()).toBeCloseTo(1, 1);
  evidence.aspectRatio = { squareAtMin: await boxRatio() };

  // 10. Viewport units
  const vp = card('viewport-units');
  const ctaOverflow = () => vp.locator('.layout-phone-frame').evaluate(frame => {
    const cta = frame.querySelector('.layout-phone-cta')!.getBoundingClientRect();
    const bar = frame.querySelector('.layout-phone-chrome')!.getBoundingClientRect();
    return cta.bottom - bar.top;
  });
  expect(await ctaOverflow()).toBeGreaterThan(10);
  await select('viewport-units', 1);
  expect(await ctaOverflow()).toBeLessThanOrEqual(1);
  evidence.viewportUnits = { dvhDelta: await ctaOverflow() };

  // 11. Safe area
  const safe = card('safe-area');
  const safeGap = () => safe.locator('.layout-safe-phone').evaluate(phone => {
    const action = phone.querySelector('.layout-safe-action')!.getBoundingClientRect();
    const indicator = phone.querySelector('.layout-safe-indicator')!.getBoundingClientRect();
    return indicator.top - action.bottom;
  });
  expect(await safeGap()).toBeLessThan(0);
  await select('safe-area', 1);
  expect(await safeGap()).toBeGreaterThan(6);
  evidence.safeArea = { respectedClearance: await safeGap() };

  // 12. Max-width
  const maxWidthContent = card('max-width').locator('.layout-maxwidth-content');
  const uncappedWidth = (await maxWidthContent.boundingBox())!.width;
  await select('max-width', 1);
  const cappedWidth = (await maxWidthContent.boundingBox())!.width;
  expect(cappedWidth).toBeLessThanOrEqual(149);
  expect(uncappedWidth).toBeGreaterThan(cappedWidth + 40);
  evidence.maxWidth = { uncappedWidth, cappedWidth };

  // 13. Breakpoint
  const bpCards = card('breakpoint').locator('.layout-bp-card');
  const bpRows = () => bpCards.evaluateAll(items => items.map(el => el.getBoundingClientRect().top));
  await range('breakpoint', 'End');
  const wideRows = await bpRows();
  expect(wideRows[1]).toBeCloseTo(wideRows[0], 1);
  await range('breakpoint', 'Home');
  const narrowRows = await bpRows();
  expect(narrowRows[1]).toBeGreaterThan(narrowRows[0] + 20);
  evidence.breakpoint = { wideRows, narrowRows };

  // 14. Responsive
  const resp = card('responsive');
  const respFit = () => resp.locator('.layout-resp-viewport').evaluate(vp => {
    const vpRect = vp.getBoundingClientRect();
    const cardRect = vp.querySelector('.layout-resp-card')!.getBoundingClientRect();
    return cardRect.right - vpRect.right;
  });
  expect(await respFit()).toBeGreaterThan(20);
  await select('responsive', 1);
  expect(await respFit()).toBeLessThanOrEqual(0);
  evidence.responsive = { responsiveRightDelta: await respFit() };

  // 15. Grid
  const grid = card('grid');
  await expect(grid.locator('.layout-grid-guides span')).toHaveCount(12);
  await select('grid', 1);
  await expect(grid.locator('.layout-grid-guides span')).toHaveCount(8);

  // 16. Asymmetry
  const asym = card('asymmetry');
  const colWidths = () => asym.locator('.layout-asymmetry-grid > div').evaluateAll(cols => cols.map(el => el.getBoundingClientRect().width));
  const sym = await colWidths();
  expect(Math.abs(sym[0] - sym[1])).toBeLessThan(2);
  await select('asymmetry', 1);
  const asymCols = await colWidths();
  expect(asymCols[0]).toBeGreaterThan(asymCols[1] * 1.4);
  evidence.asymmetry = { sym, asymCols };

  // 17. Baseline grid
  const baseline = card('baseline-grid');
  const lineMisalignment = () => baseline.locator('.layout-baseline-body').evaluateAll(([left, right]) => {
    const delta = Math.abs(left.getBoundingClientRect().top - right.getBoundingClientRect().top);
    const mod = delta % 20;
    return Math.min(mod, 20 - mod);
  });
  expect(await lineMisalignment()).toBeGreaterThan(4);
  await select('baseline-grid', 1);
  expect(await lineMisalignment()).toBeLessThan(1.5);
  evidence.baselineGrid = { alignedResidual: await lineMisalignment() };

  // 18. Z-index
  const zCard = card('z-index');
  await zCard.scrollIntoViewIfNeeded();
  const topLayerAtOverlap = () => zCard.locator('.layout-z-stage').evaluate(stage => {
    const dropdown = stage.querySelector('.layout-z-dropdown')!.getBoundingClientRect();
    const sibling = stage.querySelector('.layout-z-card')!.getBoundingClientRect();
    const x = (Math.max(dropdown.left, sibling.left) + Math.min(dropdown.right, sibling.right)) / 2;
    const y = (Math.max(dropdown.top, sibling.top) + Math.min(dropdown.bottom, sibling.bottom)) / 2;
    const hit = document.elementFromPoint(x, y);
    return hit?.closest('[data-layer]')?.getAttribute('data-layer') ?? null;
  });
  expect(await topLayerAtOverlap()).toBe('card');
  await select('z-index', 1);
  expect(await topLayerAtOverlap()).toBe('dropdown');
  evidence.zIndex = { behind: 'card', above: 'dropdown' };

  for (const [id] of layoutTerms) await testInfo.attach(`Layout example ${id}`, { body: await card(id).screenshot(), contentType: 'image/png' });
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  expect(errors).toEqual([]);
  await testInfo.attach('Layout interaction measurements', { body: JSON.stringify(evidence, null, 2), contentType: 'application/json' });
});

test('layout: shared search, category state and browser history preserve term links', async ({ page }, testInfo) => {
  await page.goto('/zh/vocabulary/iconography#metaphor-accuracy');
  const sidebar = page.locator('[data-slot=sidebar-inner]');
  const search = sidebar.getByRole('searchbox');
  await search.fill('STICKY POSITIONING');
  await sidebar.getByRole('link', { name: '粘性定位', exact: true }).click();
  await expect(page).toHaveURL(`${path}#sticky-positioning`);
  await expect(page.locator('#sticky-positioning')).toBeInViewport();
  await expect(search).toHaveValue('STICKY POSITIONING');
  await page.goBack();
  await expect(page.locator('#metaphor-accuracy')).toBeInViewport();
  await page.goForward();
  await expect(page.locator('#sticky-positioning')).toBeInViewport();
  await sidebar.getByRole('button', { name: '清除搜索' }).click();
  await expect(sidebar.locator('details').filter({ has: page.locator('a[href="#border-radius"]') })).toHaveAttribute('open');
  await expect(sidebar.locator('details[open]')).toHaveCount(1);
  await sidebar.locator('a[href="#border-radius"]').click();
  await expect(page.locator('.vocabulary-heading')).toBeInViewport();
  await testInfo.attach('Layout directory', { body: await page.screenshot(), contentType: 'image/png' });
});

test('layout: manual batches retain example state and focus newly loaded content', async ({ page }, testInfo) => {
  await page.addInitScript(() => Object.defineProperty(window, 'IntersectionObserver', { value: undefined }));
  await page.goto(path);
  await expect(page.locator('.vocabulary-term')).toHaveCount(18);
  await expect(page.locator('.vocabulary-term[data-demo-loaded="true"]')).toHaveCount(6);
  const slider = page.locator('#border-radius').getByRole('slider');
  await slider.focus();
  await slider.press('End');
  const load = page.getByRole('button', { name: '加载更多', exact: true });
  await load.focus();
  await load.press('Enter');
  await expect(page.locator('.vocabulary-term[data-demo-loaded="true"]')).toHaveCount(12);
  await expect(page.locator('#overflow')).toBeFocused();
  await load.click();
  await expect(page.locator('.vocabulary-term[data-demo-loaded="true"]')).toHaveCount(18);
  await expect(page.locator('#breakpoint')).toBeFocused();
  await expect(slider).toHaveAttribute('aria-valuenow', '28');
  await expect(load).toHaveCount(0);
  await testInfo.attach('Layout manual loading', { body: await page.screenshot(), contentType: 'image/png' });
});

for (const width of [1440, 390, 320]) {
  test(`layout: cards and shared directory fit at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 960 });
    await page.goto('/zh/vocabulary/typography');
    if (width < 961) await page.locator('[data-slot=mobile-sidebar-trigger]').click();
    const sidebar = page.locator(width < 961 ? '[data-mobile=true]' : '[data-slot=sidebar-inner]');
    await sidebar.getByRole('searchbox').fill('z-index');
    await sidebar.getByRole('link', { name: '层级顺序', exact: true }).click();
    await expect(page).toHaveURL(`${path}#z-index`);
    await expect(page.locator('#z-index')).toBeInViewport();
    await expect(page.locator('.vocabulary-term')).toHaveCount(18);
    if (width < 961) await expect(sidebar).not.toBeVisible();
    expect(await page.locator('.vocabulary-term, .vocabulary-controls, .vocabulary-stage > div').evaluateAll(elements => elements.filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.id || element.className))).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
    await page.locator('[data-slot=vocabulary-scroll]').evaluate(element => { element.scrollTop = 0; });
    await testInfo.attach(`Layout category ${width}px`, { body: await page.screenshot(), contentType: 'image/png' });
  });
}

test('layout: five locales publish definitions, metadata and stable language links', async ({ page, request }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const evidence = [];
  await page.setViewportSize({ width: 320, height: 900 });
  for (const locale of locales) {
    const messages = JSON.parse(readFileSync(`src/messages/vocabulary/${locale}.json`, 'utf8'));
    const url = localePath(locale, '/vocabulary/layout');
    await page.goto(`${url}#z-index`);
    await expect(page.locator('html')).toHaveAttribute('lang', htmlLanguages[locale]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(messages.layout);
    await expect(page.locator('.vocabulary-term')).toHaveCount(18);
    for (const [id] of layoutTerms) {
      await expect(page.locator(`#${id} .vocabulary-definition`)).toHaveText(messages.terms[id].description);
      for (const slider of await page.locator(`#${id}`).getByRole('slider').all()) await expect(slider).toHaveAccessibleName(/.+/);
    }
    expect(await page.locator('.vocabulary-term, .vocabulary-controls, .vocabulary-stage > div').evaluateAll(elements => elements.some(element => element.scrollWidth > element.clientWidth + 1))).toBe(false);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp(`${url}$`));
    await expect(page.locator('link[rel=alternate][hreflang]')).toHaveCount(6);
    await testInfo.attach(`Layout narrow controls ${locale}`, { body: await page.locator('#z-index').screenshot(), contentType: 'image/png' });
    await page.locator('.language-picker summary').click();
    await page.locator(`.language-options a[hreflang="${htmlLanguages.en}"]`).click();
    await expect(page).toHaveURL('/vocabulary/layout#z-index');
    await expect(page.locator('#z-index')).toBeInViewport();
    evidence.push({ locale, url, terms: 18 });
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const locale of locales) expect(sitemap).toContain(localePath(locale, '/vocabulary/layout'));
  expect(errors).toEqual([]);
  await testInfo.attach('Layout locales and routes', { body: JSON.stringify(evidence, null, 2), contentType: 'application/json' });
});

test('layout: all definitions and native category links work without JavaScript', async ({ browser, baseURL }, testInfo) => {
  const messages = JSON.parse(readFileSync('src/messages/vocabulary/zh.json', 'utf8'));
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(path);
    await expect(page.locator('.vocabulary-term, .vocabulary-static')).toHaveCount(18);
    const directory = page.locator('[data-slot="mobile-native-menu"]');
    const openDirectory = directory.getByRole('link', { name: messages.openDirectory });
    await openDirectory.click();
    await directory.locator('a[href="#z-index"]').click();
    await expect(page.locator('#z-index')).toBeInViewport();
    await expect(page.locator('#z-index')).toContainText(messages.terms['z-index'].description);
    await testInfo.attach('Layout without JavaScript', { body: await page.screenshot(), contentType: 'image/png' });
    await openDirectory.click();
    await directory.locator('a[href="/zh/vocabulary/iconography#stroke-weight"]').click();
    await expect(page).toHaveURL('/zh/vocabulary/iconography#stroke-weight');
    await expect(page.locator('#stroke-weight')).toBeInViewport();
  } finally { await context.close(); }
});
