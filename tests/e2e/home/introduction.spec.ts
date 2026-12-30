import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.skip(process.env.CONTENT_TEST === '1', 'Uses the published introduction course.');
const title = '从想法到作品';
const url = '/zh/courses/getting-started';
const lessonUrl = `${url}/about-this-course`;
const changelogUrl = '/zh/changelog';
const legacyChangelogUrl = `${url}/changelog`;
const acknowledgementsUrl = `${url}/acknowledgements`;
const faqUrl = `${url}/faq`;
const programmingTitle = '既然 AI 都能写好代码了，为何还要学习编程？';
const programmingUrl = `${url}/why-learn-programming-with-ai`;

for (const scenario of [
  { name: 'desktop', width: 1440, javaScriptEnabled: true },
  { name: 'phone', width: 390, javaScriptEnabled: true },
  { name: 'narrow phone', width: 320, javaScriptEnabled: true },
  { name: 'without JavaScript', width: 320, javaScriptEnabled: false },
]) {
  test(`getting started opens a separate course directory on ${scenario.name}`, async ({ browser, baseURL }, testInfo) => {
    const context = await browser.newContext({ baseURL, viewport: { width: scenario.width, height: 960 },
      javaScriptEnabled: scenario.javaScriptEnabled, reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/zh');
      const catalog = page.locator('#catalog');
      const beginner = catalog.getByRole('region', { name: '入门', exact: true });
      const intermediate = catalog.getByRole('region', { name: '中级', exact: true });
      const card = beginner.getByRole('link', { name: title, exact: true });
      await expect(card).toHaveAttribute('href', url);
      await expect(card.locator('.disk-meta')).toHaveText('起步5 课');
      await expect(page.locator('[data-slot="hero-primary-action"]')).toHaveAttribute('href', url);
      await expect(catalog.getByRole('heading', { level: 2 })).toHaveText(['入门', '中级']);
      await expect(beginner.getByRole('heading', { level: 3 })).toHaveText([title, 'LLM 101', 'DeepSeek 101', '设计 101']);
      await expect(catalog.locator('[data-course-disk="motion-101"]')).toHaveCount(0);
      await expect(intermediate.getByRole('heading', { level: 3 })).toHaveText(['Coding 101', 'Agent 101']);
      await expect(intermediate.getByRole('link', { name: 'Coding 101', exact: true }).locator('.disk-level')).toHaveText('中级');
      const updatingCourses = ['DeepSeek 101', '设计 101', 'Coding 101', 'Agent 101'];
      await expect(catalog.locator('[data-slot="course-update-stamp"]')).toHaveCount(updatingCourses.length);
      for (const name of updatingCourses) {
        const updatingCourse = catalog.getByRole('link', { name, exact: true });
        const stamp = updatingCourse.locator('[data-slot="course-update-stamp"]');
        await expect(stamp).toHaveText('更新中');
        await expect(stamp).toHaveCSS('border-top-style', 'double');
        await expect(stamp).not.toHaveCSS('transform', 'none');
        await expect(updatingCourse).toHaveAccessibleDescription(/更新中$/);
      }
      await testInfo.attach('Homepage course categories', { body: await page.screenshot({ fullPage: true, animations: 'disabled' }), contentType: 'image/png' });
      if (scenario.javaScriptEnabled) expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
      await card.focus(); await card.press('Enter');
      await expect(page).toHaveURL(url);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await expect(page.locator('.course-overview-description')).toBeVisible();
      await expect(page.getByRole('heading', { name: '课程目录', exact: true })).toBeVisible();
      await expect(page.locator('.course-directory-group h3')).toHaveText([/01\s*学前必看/, /02\s*我的一些碎碎念/]);
      await expect(page.getByRole('link', { name: '1.1 关于这门课', exact: true })).toHaveAttribute('href', lessonUrl);
      await expect(page.getByRole('link', { name: '1.2 常见问题（FAQ）', exact: true })).toHaveAttribute('href', faqUrl);
      await expect(page.getByRole('link', { name: '1.3 致谢与参考资料', exact: true })).toHaveAttribute('href', acknowledgementsUrl);
      await expect(page.locator('.course-directory').getByRole('link', { name: /更新日志/ })).toHaveCount(0);
      await expect(page.getByRole('link', { name: '2.1 AI 时代，我们到底要学什么?', exact: true })).toHaveAttribute('href', `${url}/what-to-learn-in-the-ai-era`);
      const programming = page.getByRole('link', { name: `2.2 ${programmingTitle}`, exact: true });
      await expect(programming).toHaveAttribute('href', programmingUrl);
      await expect(page.locator('[role="tablist"]')).toHaveCount(0);
      await expect(page.getByRole('heading', { name: /你将学会|适合谁学/ })).toHaveCount(0);
      await testInfo.attach('Independent course directory', { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
      await programming.click();
      await expect(page).toHaveURL(programmingUrl);
      await expect(page.locator('article h1')).toHaveText(programmingTitle);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await testInfo.attach('Programming lesson placeholder', { body: await page.screenshot(), contentType: 'image/png' });
      await page.goto(url);
      await page.getByRole('link', { name: '开始第一课', exact: true }).click();
      await expect(page).toHaveURL(lessonUrl);
      await expect(page.locator('article h1')).toHaveText('关于这门课');
      if (scenario.width < 961) {
        await page.locator(scenario.javaScriptEnabled ? '[data-slot="mobile-sidebar-trigger"]' : '[data-slot="mobile-native-menu"] summary').click();
      }
      const sidebar = page.locator(scenario.width >= 961 ? '[data-slot="sidebar-inner"]'
        : scenario.javaScriptEnabled ? '[data-mobile="true"]' : '[data-slot="mobile-native-panel"]');
      if (scenario.javaScriptEnabled) {
        await expect(sidebar.locator('[data-sidebar="menu-button"]')).toHaveText(['01 学前必看', '02 我的一些碎碎念']);
        const musings = sidebar.locator('[data-sidebar="menu-button"]').nth(1);
        if (await musings.getAttribute('aria-expanded') !== 'true') await musings.click();
      } else {
        await expect(sidebar.locator('.course-navigation > ul > li > p')).toHaveText(['01 学前必看', '02 我的一些碎碎念']);
      }
      await expect(sidebar.locator('[data-sidebar="menu-sub-button"]')).toHaveText([
        '1.1 关于这门课', '1.2 常见问题（FAQ）', '1.3 致谢与参考资料', '2.1 AI 时代，我们到底要学什么?', `2.2 ${programmingTitle}`,
      ]);
      await expect(sidebar.locator('a[aria-current="page"]')).toHaveText('1.1 关于这门课');
      await testInfo.attach('Reordered course navigation', { body: await sidebar.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
      if (scenario.width < 961) {
        if (scenario.javaScriptEnabled) await page.keyboard.press('Escape');
        else await page.locator('[data-slot="mobile-native-menu"] summary').click();
      }
      await expect(page.locator('article > .prose h2').first()).toBeVisible();
      await expect(page.locator('article > .prose')).not.toBeEmpty();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(errors).toEqual([]);
      await page.getByRole('banner').locator('.site-header-logo').click();
      await expect(card).toBeVisible();
    } finally { await context.close(); }
  });
}

test('untranslated introduction courses stay out of the catalog', async ({ page }, testInfo) => {
  for (const path of ['/', '/ja', '/fr', '/es']) {
    await page.goto(path);
    await expect(page.locator('[data-course-disk="ai-coding"]')).toHaveCount(0);
    await expect(page.locator('#catalog').getByRole('heading', { level: 2 })).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'LLM 101', exact: true })).toBeVisible();
  }
  await testInfo.attach('Localized catalog', { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
});

test('renamed introduction redirects saved links and restores completion', async ({ page, request }, testInfo) => {
  const evidence = [];
  for (const suffix of ['', '/what-to-learn-in-the-ai-era', '/about-this-course']) {
    const source = `/zh/courses/ai-coding${suffix}`;
    const destination = `${url}${suffix}`;
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(destination);
    evidence.push({ source, destination, status: response.status() });
  }
  const key = 'lac:v1:ai-coding:completion:about-this-course';
  const value = JSON.stringify({ completedAt: '2026-11-05T00:00:00.000Z' });
  await page.addInitScript(({ key, value }) => localStorage.setItem(key, value), { key, value });
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto('/zh/courses/ai-coding/about-this-course?from=bookmark');
  await expect(page).toHaveURL(`${url}/about-this-course?from=bookmark`);
  await expect(page.locator('article h1')).toHaveText('关于这门课');
  await expect(page.locator('[data-slot="sidebar-inner"] a[aria-current="page"] [data-slot="lesson-completed"]')).toBeVisible();
  expect(await page.evaluate(key => localStorage.getItem(key), key)).toBe(value);
  await testInfo.attach('Redirected course links', { body: JSON.stringify(evidence, null, 2), contentType: 'application/json' });
  await testInfo.attach('Restored lesson completion', { body: await page.screenshot(), contentType: 'image/png' });
});

test('retired lesson bookmarks go directly to the course directory', async ({ request }) => {
  const slug = 'what-to-do-when-anxious';
  for (const course of ['ai-coding', 'getting-started']) {
    const response = await request.get(`/zh/courses/${course}/${slug}`, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(url);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).not.toContain(slug);
  expect(sitemap).toContain(programmingUrl);
});

test('changelog lives outside courses at /zh/changelog and redirects the legacy course URL', async ({ page, request, baseURL }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));

  const redirect = await request.get(`${legacyChangelogUrl}?from=bookmark`, { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  const location = new URL(redirect.headers().location, baseURL);
  expect(location.pathname + location.search).toBe(`${changelogUrl}?from=bookmark`);
  expect((await request.get('/changelog', { maxRedirects: 0 })).status()).toBe(404);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toMatch(new RegExp(`<loc>[^<]+${changelogUrl}</loc>`));
  expect(sitemap).not.toContain(legacyChangelogUrl);

  for (const width of [1440, 320]) {
    await page.setViewportSize({ width, height: 960 });
    const response = await page.goto(changelogUrl);
    expect(response?.status()).toBe(200);
    await expect(page.locator('article h1')).toHaveText('更新日志');
    await expect(page.locator('.mac-window-heading span')).toHaveText('更新日志');
    await expect(page.locator('article > .prose')).toContainText('LLM 101');
    await expect(page.locator('article > .prose')).toContainText('Agent 101');
    await expect(page.locator('[data-slot="sidebar-wrapper"], [data-slot="mobile-course-navigation"], [data-slot="lesson-completion"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${changelogUrl}$`));
    await expect(page.locator('link[hreflang="zh-Hans"]')).toHaveAttribute('href', new RegExp(`${changelogUrl}$`));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
    await testInfo.attach(`Standalone changelog (${width}px)`, { body: await page.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
  }

  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto('/zh');
  const footer = page.getByRole('contentinfo');
  const footerChangelog = footer.getByRole('link', { name: '更新日志', exact: true });
  await expect(footerChangelog).toHaveAttribute('href', changelogUrl);
  await footer.scrollIntoViewIfNeeded();
  await testInfo.attach('Redesigned footer (zh desktop)', { body: await footer.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
  await footerChangelog.click();
  await expect(page).toHaveURL(changelogUrl);
  await expect(page.locator('article h1')).toHaveText('更新日志');
  await page.getByRole('banner').locator('.site-header-logo').click();
  await expect(page).toHaveURL('/zh');
  await page.waitForLoadState('networkidle');
  await page.keyboard.press('Control+k');
  await page.getByRole('dialog').getByRole('textbox').fill('更新日志');
  const result = page.locator(`.search-result[href^="${changelogUrl}"]`).first();
  await expect(result).toBeVisible();
  await result.click();
  await expect.poll(() => new URL(page.url()).pathname).toBe(changelogUrl);
  await page.getByRole('banner').locator('.site-header-logo').click();
  await expect(page).toHaveURL('/zh');
  await page.goto('/zh?view=resources');
  const ps2Footer = page.getByRole('contentinfo');
  await ps2Footer.scrollIntoViewIfNeeded();
  await testInfo.attach('Redesigned footer (ps2 desktop)', { body: await ps2Footer.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
  await page.setViewportSize({ width: 320, height: 960 });
  await page.goto('/zh');
  const mobileFooter = page.getByRole('contentinfo');
  await expect(mobileFooter.getByRole('link', { name: '更新日志', exact: true })).toHaveAttribute('href', changelogUrl);
  await mobileFooter.scrollIntoViewIfNeeded();
  await testInfo.attach('Redesigned footer (zh 320px)', { body: await mobileFooter.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
  expect(errors).toEqual([]);
  await testInfo.attach('Standalone changelog evidence', {
    body: JSON.stringify({ legacyUrl: legacyChangelogUrl, url: changelogUrl, redirectStatus: redirect.status(), footerLink: changelogUrl }, null, 2),
    contentType: 'application/json',
  });
});
