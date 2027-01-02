import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mockEmbeds } from '../../mdx/embeds/fixtures';

test.skip(process.env.CONTENT_TEST === '1', 'Uses the published blog course.');

const course = '/zh/blog';
const blogList = '/zh?view=resources';
const lessons = [
  {
    slug: 'no-loyalty-to-ai-coding-tools',
    title: '没人对 AI 编程工具有忠诚度：聊聊 2026 年 Stack Overflow 开发者调查',
    description: '最近在看 Stack Overflow 的 2026 年开发者调查报告，发现了一些有趣的趋势。',
    opening: '又到年底了，各大分析机构陆续发布与 AI 相关的 2026 年终总结。',
    closing: '此处我也分享下我的实际感受：',
    notes: [
      { id: 'survey-sample', text: '这里我要再次 callback 一下问卷样本' },
      { id: 'satisfaction', text: '我个人的理解这一方面是受访人' },
      { id: 'production-workflows', text: '我认为这个数据与我的使用情况匹配' },
      { id: 'career-impact', text: '当年珍妮纺织机在英国普及用了近 20 年' },
      { id: 'tool-switching', text: '为何是暂时领跑？' },
      { id: 'personal-experience', text: '此处我也分享下我的实际感受：' },
    ],
    images: ['001.png', '002.png', '003.png', '004.png'],
  },
  {
    slug: 'enterprise-ai-adoption-roi',
    title: '用 AI 的 ROI 不一定高，但老板们的自信肯定上来了 —— 从 Wharton、KPMG 与 Pax8 报告看企业 AI 落地现状',
    description: '对照 Wharton、KPMG 与 Pax8 的企业 AI 报告，探讨影子 AI、自研 Agent、ROI、人工复核成本和数据控制，以及管理层与一线员工的认知差距。',
    opening: '上一篇分享了开发者视角的 AI 数据，今天换个角度，聊聊企业端的真实情况。或许对正在做产品的开发者或创业的朋友有帮助。',
    closing: '数据控制我觉得是企业的头号需求，复核则是被低估的隐形成本。未来会如何演进？我觉得兜兜转转之后，未来企业级 AI 或许又会重演历史，走回到私有化部署 + 自动化护栏监控（Automated Monitoring）的地步？',
    notes: [
      { id: 'shadow-ai', text: '很可惜 KPMG 没有问大企业影子 AI 的情况' },
      { id: 'build-or-buy', text: '其实关于这个问题，我也比较疑惑。' },
      { id: 'measuring-roi', text: '正如我前面提到那样' },
      { id: 'data-control', text: '数据控制我觉得是企业的头号需求' },
    ],
    images: [],
  },
];
const comparison = {
  slug: 'no-more-slop-01',
  title: 'No More Slop #01 · 2026：平静湖面下的湍急漩涡',
  description: '2026 年表面风平浪静，水面下却转起了湍急的漩涡：从硅谷一线的「时间错位」、成本与权限门槛、订阅软件双账单，聊到 2027 年普通人为什么不能信「大睡理论」。',
};
const prompts = {
  slug: 'claude-codebase-prompts',
  title: '10 条能让 Claude 自动清理和优化项目的 Prompt',
};
const chineseModels = {
  slug: 'why-i-unsubscribed-chinese-models',
  title: '翻完 2026 年账单后，我退订了所有中国大模型',
};
const readingList = {
  slug: 'ai-reading-list-2026',
  title: '换了模型也不过时：2026 年底的 10 本 AI 时代书单',
};
const catalogSlugs = [...lessons.map(lesson => lesson.slug), 'ai-era-saas', comparison.slug, prompts.slug, readingList.slug];
const digest = (body: Buffer) => createHash('sha256').update(body).digest('hex');

for (const scenario of [
  { name: 'desktop', width: 1536, javaScriptEnabled: true },
  { name: 'phone', width: 390, javaScriptEnabled: true },
  { name: 'narrow phone', width: 320, javaScriptEnabled: true },
  { name: 'without JavaScript', width: 390, javaScriptEnabled: false },
]) {
  test(`blog opens both complete articles on ${scenario.name}`, async ({ browser, baseURL }, testInfo) => {
    const context = await browser.newContext({ baseURL, viewport: { width: scenario.width, height: 960 },
      javaScriptEnabled: scenario.javaScriptEnabled, reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      const evidence = [];
      const capture = async (name: string) => {
        const path = testInfo.outputPath(`${name}.png`);
        await page.screenshot({ path, animations: 'disabled' });
        await testInfo.attach(name, { path, contentType: 'image/png' });
      };
      await page.goto(blogList);
      const blog = page.getByRole('region', { name: '博客', exact: true });
      const cards = blog.locator('[data-blog-article]');
      const newestFirst = [...catalogSlugs].reverse();
      await expect(cards).toHaveCount(newestFirst.length);
      await expect(blog.getByRole('link')).toHaveCount(newestFirst.length);
      for (const [index, slug] of newestFirst.entries()) {
        const card = cards.nth(index);
        await expect(card).toHaveAttribute('href', `${course}/${slug}`);
        await expect(card.locator('h3')).not.toBeEmpty();
        await expect(card.locator('p')).not.toBeEmpty();
        await expect(card.locator('p')).toHaveCSS('-webkit-line-clamp', '2');
        await expect(card.locator('[data-slot="ps2-case-lid"]')).toHaveCSS('transform', 'none');
        await expect(card.locator('[data-slot="ps2-case"]')).toHaveText('');
      }
      const covers = await cards.locator('.ps2-case-art').evaluateAll(elements => elements.map(element => {
        const { backgroundImage, backgroundPosition } = getComputedStyle(element, '::before');
        return `${backgroundImage} ${backgroundPosition}`;
      }));
      expect(new Set(covers).size).toBe(newestFirst.length);
      expect(covers[newestFirst.indexOf(readingList.slug)]).toContain(`/images/home/discs/${readingList.slug}.avif`);
      await expect.poll(() => cards.first().locator('.ps2-case svg use').evaluateAll(elements =>
        elements.map(element => (element as SVGUseElement).getBBox().width > 0))).toEqual([true, true, true]);
      for (const lesson of lessons) {
        const card = blog.locator(`[data-blog-article="${lesson.slug}"]`);
        await expect(card).toHaveAccessibleName(lesson.title);
        await expect(card).toHaveAccessibleDescription(lesson.description);
        await expect(card.locator('p')).toHaveText(lesson.description);
      }
      const comparisonCard = blog.locator(`[data-blog-article="${comparison.slug}"]`);
      await expect(comparisonCard).toHaveAccessibleName(comparison.title);
      await expect(comparisonCard).toHaveAccessibleDescription(comparison.description);
      const cardLayout = await cards.evaluateAll(elements => elements.map(card => {
        const box = card.querySelector('[data-slot="ps2-case"]')!.getBoundingClientRect();
        const disc = card.querySelector('[data-slot="optical-disc"]')!.getBoundingClientRect();
        const title = card.querySelector('h3')!.getBoundingClientRect();
        return { box: box.toJSON(), disc: disc.toJSON(), title: title.toJSON() };
      }));
      for (const { box, disc, title } of cardLayout) {
        expect(box.width / box.height).toBeCloseTo(27 / 38, 2);
        expect(disc.height).toBeCloseTo(disc.width, 1);
        expect(disc.width).toBeLessThan(box.width);
        expect(box.top).toBeCloseTo(title.top, 1);
        expect(box.right).toBeLessThan(title.left);
      }
      const [newer, older] = cardLayout;
      if (scenario.width > 680) {
        expect(newer.title.top).toBeCloseTo(older.title.top, 1);
        expect(newer.title.right).toBeLessThan(older.box.left);
      } else {
        expect(older.box.top).toBeGreaterThan(newer.box.bottom);
        expect(older.box.left).toBeCloseTo(newer.box.left, 1);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await capture('blog-on-ps2');
      await testInfo.attach('Blog card layout', { body: JSON.stringify(cardLayout, null, 2), contentType: 'application/json' });
      if (scenario.javaScriptEnabled) {
        await page.waitForFunction(() => document.documentElement.style.getPropertyValue('--home-masthead-height'));
        await cards.first().focus();
        const screen = page.locator('[data-slot="playstation-screen"]');
        await expect(screen.locator('.pixel-screen-title')).toHaveText(readingList.title);
        expect(await screen.evaluate(element => {
          const screen = element.getBoundingClientRect();
          const title = element.querySelector('.pixel-screen-title')!.getBoundingClientRect();
          return title.top >= screen.top && title.bottom <= screen.bottom;
        })).toBe(true);
      }
      await expect(page.locator('[data-slot="hero-primary-action"]')).toHaveAttribute('href', '/zh/courses/getting-started');
      await cards.last().press('Enter');
      const homeLink = page.getByRole('banner').locator('.site-header-logo');

      for (const [index, lesson] of lessons.entries()) {
        await expect(page).toHaveURL(`${course}/${lesson.slug}`);
        await expect(page.locator('article h1')).toHaveText(lesson.title);
        await expect(page.locator('[data-slot="sidebar-wrapper"], [data-slot="mobile-course-navigation"]')).toHaveCount(0);
        await expect(homeLink).toHaveAttribute('href', blogList);
        const article = page.locator('article > .prose');
        await expect(article).toContainText(lesson.opening);
        await expect(article.locator('h2')).toHaveCount(5);
        await expect(article.locator('[data-jimmy-note-anchor]')).toHaveCount(lesson.notes.length);
        await expect(article.locator('[role="note"][data-type]')).toHaveCount(0);
        const images = article.locator('img[alt]:not([alt=""])');
        await expect(images).toHaveCount(lesson.images.length);
        for (const [imageIndex, filename] of lesson.images.entries()) {
          const source = `/images/writing/no-loyalty-to-ai-coding-tools/${filename}`;
          const image = images.nth(imageIndex);
          const imageUrl = new URL((await image.getAttribute('src'))!, baseURL);
          const original = imageUrl.pathname === '/_next/image' ? imageUrl.searchParams.get('url') : imageUrl.pathname;
          expect(original).toMatch(/^\/(?:images\/|_next\/static\/media\/)/);
          await expect(image).toHaveAttribute('alt', /\S+/);
          await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
          const response = await context.request.get(original!);
          expect(response.ok()).toBe(true);
          expect(digest(await response.body())).toBe(digest(readFileSync(`public${source}`)));
        }
        const scope = page.locator('[data-slot="lesson-reading-group"]');
        if (scenario.javaScriptEnabled) {
          await expect(scope).toHaveAttribute('data-note-mode', scenario.width >= 1536 ? 'rail' : 'popover');
        }
        const rail = scenario.javaScriptEnabled && scenario.width >= 1536;
        for (const [noteIndex, authored] of lesson.notes.entries()) {
          const trigger = article.locator(`[data-note-trigger-for="${authored.id}"]`);
          const note = rail ? page.locator(`[data-jimmy-note-card="${authored.id}"] [data-component="jimmy-note"]`)
            : scenario.javaScriptEnabled ? page.locator('[data-slot="jimmy-note-popover"] [data-component="jimmy-note"]')
              : article.locator(`noscript #jimmy-note-${authored.id}`);
          if (rail) {
            await expect(trigger).toBeHidden();
            await article.locator(`[data-jimmy-note-anchor="${authored.id}"]`).evaluate(element => element.scrollIntoView({ block: 'center' }));
            await expect(page.locator(`[data-note-connector="${authored.id}"]`)).toHaveAttribute('d', /^M /);
          } else if (scenario.javaScriptEnabled) {
            await expect(trigger).toBeEnabled();
            await expect(trigger).toHaveAccessibleName(`查看 Jimmy 的批注 ${noteIndex + 1}`);
            await trigger.scrollIntoViewIfNeeded();
            await trigger.press('Enter');
            const dialog = page.getByRole('dialog', { name: 'Jimmy 的批注', exact: true });
            await expect(dialog).toBeVisible();
            await expect(async () => {
              const bounds = (await dialog.boundingBox())!;
              expect(bounds.x).toBeGreaterThanOrEqual(15);
              expect(bounds.x + bounds.width).toBeLessThanOrEqual(scenario.width - 15);
              expect(bounds.y).toBeGreaterThanOrEqual(15);
              expect(bounds.y + bounds.height).toBeLessThanOrEqual(945);
            }).toPass({ timeout: 5000 });
          } else {
            await expect(trigger).toBeHidden();
            await note.scrollIntoViewIfNeeded();
          }
          await expect(note).toBeVisible();
          await expect(note).toContainText(authored.text);
          await expect(note.locator('[data-slot="note-signature"]')).toContainText('Jimmy');
          if (noteIndex === lesson.notes.length - 1) await expect(note).toContainText(lesson.closing);
          if (authored.id === 'measuring-roi' && scenario.javaScriptEnabled && !rail) {
            expect(await note.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
            await note.evaluate(element => { element.scrollTop = element.scrollHeight; });
            await expect(note.locator('[data-slot="note-body"] > p').last()).toBeInViewport();
          }
          if (noteIndex === 0 || noteIndex === lesson.notes.length - 1 || authored.id === 'measuring-roi') {
            if (scenario.javaScriptEnabled && !rail) {
              expect((await new AxeBuilder({ page }).include('[data-slot="jimmy-note-popover"]').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
            }
            await capture(`${lesson.slug}-${authored.id}`);
          }
          if (scenario.javaScriptEnabled && !rail) {
            await page.keyboard.press('Escape');
            await expect(page.locator('[data-slot="jimmy-note-popover"]')).toHaveCount(0);
            await expect(trigger).toBeFocused();
          }
        }
        if (scenario.javaScriptEnabled) {
          expect((await new AxeBuilder({ page }).include('article').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        expect(await article.evaluate(element => {
          const bounds = element.getBoundingClientRect();
          return [...element.querySelectorAll('p, li, h2, img, [role="note"]')].every(child => {
            const content = child.getBoundingClientRect();
            return content.left >= bounds.left - 1 && content.right <= bounds.right + 1;
          });
        })).toBe(true);
        await page.locator('article h1').scrollIntoViewIfNeeded();
        await capture(lesson.slug);
        evidence.push({ url: page.url(), title: lesson.title, headings: 5, notes: lesson.notes, images: lesson.images });

        await expect(page.locator('[data-slot="lesson-completion"]')).toHaveCount(0);
        if (index === 0) {
          await homeLink.press('Enter');
          await expect(page).toHaveURL(blogList);
          await blog.locator(`[data-blog-article="${lessons[1].slug}"]`).click();
        }
      }
      await page.goto(`${course}/${comparison.slug}`);
      await expect(page.locator('article h1')).toHaveText(comparison.title);
      const paragraphs = page.locator('article > .prose > p');
      const podcastImage = paragraphs.first().getByRole('img', { name: /小宇宙收听二维码/ });
      await expect(podcastImage).toBeVisible();
      await expect.poll(() => podcastImage.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await expect(paragraphs.nth(1)).toContainText('2023 年有 ChatGPT');
      await homeLink.press('Enter');
      await expect(page).toHaveURL(blogList);
      await expect(blog).toBeVisible();
      expect(context.pages()).toHaveLength(1);
      expect(errors).toEqual([]);
      await testInfo.attach('blog-evidence', { body: JSON.stringify(evidence, null, 2), contentType: 'application/json' });
    } finally { await context.close(); }
  });
}

test('reading list covers ten books in four sections and ends with the last review', async ({ page }) => {
  await page.goto(`${course}/${readingList.slug}`);
  const article = page.locator('article');
  await expect(article.locator('h1')).toHaveText(readingList.title);
  await expect(article.locator('[data-slot="lesson-completion"]')).toHaveCount(0);
  const titles = (await article.locator('h3').allTextContents()).map(title => title.match(/《.+?》/)?.[0]);
  expect(titles).toHaveLength(10);
  await expect(article.locator('h2')).toHaveCount(4);
  await expect(article.locator('table, [data-component="key-takeaway"]')).toHaveCount(0);
  await expect(article.locator('.prose > [data-component="book-review"]:last-child h3')).toContainText('《共智时代》');
  const reviews = article.locator('[data-component="book-review"]');
  await expect(reviews).toHaveCount(titles.length);
  await expect(reviews.last().locator('strong').filter({ hasText: '锯齿状前沿' })).toHaveText('锯齿状前沿（Jagged Frontier）');
  await expect(article.locator('.course-prose')).not.toContainText('**');
  expect(await reviews.locator('img').evaluateAll(images => images.map(image => image.getAttribute('alt')?.match(/《.+?》/)?.[0]))).toEqual(titles);
  const outline = page.locator('[data-slot="lesson-toc"] a');
  expect(await outline.evaluateAll(links => links.map(link => link.getAttribute('href'))))
    .toEqual(await article.locator('h2, h3').evaluateAll(headings => headings.map(heading => `#${heading.id}`)));
  for (const review of await reviews.all()) {
    const cover = review.getByRole('img');
    await cover.scrollIntoViewIfNeeded();
    await expect.poll(() => cover.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  for (const id of ['35351678', '36432977', '36152133']) {
    await expect(article.locator(`a[href="https://book.douban.com/subject/${id}/"]`)).toBeVisible();
  }
});

test('book covers stay beside the title and let the review use the full width on phones', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${course}/${readingList.slug}`);
  const books = page.locator('article [data-component="book-review"]');
  const outline = page.locator('[data-slot="lesson-toc"]');
  await outline.getByRole('link', { name: /^3\.1 / }).click();
  await expect(books.nth(6).locator('h3:target')).toBeInViewport();
  await page.evaluate(() => document.fonts.ready);
  await books.nth(6).locator('img').evaluate(image => (image as HTMLImageElement).decode());
  await testInfo.attach('Book and review', { body: await page.screenshot(), contentType: 'image/png' });
  await outline.getByRole('link', { name: /^2\.3 / }).click();
  await expect(page.locator('[data-jimmy-note-card="mom-test-edition"]')).toBeInViewport();
  for (const width of [1440, 520, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const longTitle = books.nth(7);
    await longTitle.evaluate(element => element.scrollIntoView({ block: 'start' }));
    await longTitle.locator('img').evaluate(image => (image as HTMLImageElement).decode());
    const layout = await books.evaluateAll(entries => entries.map(entry => {
      const image = entry.querySelector('img')!.getBoundingClientRect();
      const title = entry.querySelector('h3')!.getBoundingClientRect();
      const text = entry.querySelector('p:last-child')!.getBoundingClientRect();
      return { coverLeft: image.right < title.left, textRight: image.right < text.left, overflow: entry.scrollWidth - entry.clientWidth };
    }));
    expect(layout, `Books at ${width}`).toEqual(Array.from({ length: 10 }, () => ({ coverLeft: true, textRight: width === 1440, overflow: 0 })));
    await testInfo.attach(`Book at ${width}`, { body: await page.screenshot(), contentType: 'image/png' });
  }
  await books.nth(5).locator('[data-note-trigger-for="mom-test-edition"]').click();
  await expect(page.locator('[data-slot="jimmy-note-popover"]')).toContainText('没有官方简体中文版');
});

test('blog outline resizes independently of courses, then returns to automatic layout', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${course}/${readingList.slug}`);
  const rail = page.locator('[data-slot="lesson-aside"]');
  const handle = rail.getByRole('separator', { name: '调整侧栏宽度' });
  const width = () => rail.evaluate(element => element.getBoundingClientRect().width);
  await expect(handle).toHaveAttribute('aria-valuenow', '224');
  const box = (await handle.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const line = () => handle.evaluate(el => getComputedStyle(el, '::after').backgroundColor);
  const transparent = 'rgba(0, 0, 0, 0)';
  await expect.poll(line).toBe(transparent);
  await page.mouse.move(x, y);
  await expect.poll(line).not.toBe(transparent);
  expect(await handle.evaluate(el => getComputedStyle(el, '::after').width)).toBe('2px');
  await page.mouse.move(x + 48, y);
  await expect.poll(line).toBe(transparent);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 100, y, { steps: 6 });
  await page.mouse.up();
  await expect.poll(width).toBe(324);
  await page.mouse.move(x + 160, y);
  await expect.poll(line).toBe(transparent);
  expect(await page.evaluate(() => localStorage.getItem('aidevcourse:sidebar-width'))).toBeNull();
  await page.reload();
  await expect.poll(width).toBe(324);
  await handle.press('ArrowLeft');
  await expect.poll(width).toBe(308);
  await handle.press('End');
  await expect.poll(width).toBe(480);
  await page.setViewportSize({ width: 961, height: 800 });
  expect(await width()).toBeLessThanOrEqual(433);
  const article = page.locator('article');
  expect((await rail.boundingBox())!.x + await width()).toBeLessThan((await article.boundingBox())!.x);
  await expect(page.locator('[data-slot="lesson-rail"]')).toBeHidden();
  await page.setViewportSize({ width: 960, height: 800 });
  await expect(rail).toBeHidden();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect.poll(width).toBe(480);
  await handle.press('Home');
  await expect.poll(width).toBe(220);
  await handle.dblclick();
  await expect.poll(width).toBe(224);
  await expect(page.locator('[data-slot="lesson-rail"]')).toBeVisible();
  await page.mouse.move(x + 48, y);
  await expect.poll(line).toBe(transparent);
  await handle.hover();
  await expect.poll(line).not.toBe(transparent);
  await expect(handle).toHaveCSS('outline-style', 'none');
  await testInfo.attach('Blog outline hover', { body: await page.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
  await page.reload();
  await expect.poll(width).toBe(224);
  await page.setViewportSize({ width: 1100, height: 800 });
  await expect.poll(width).toBe(64);
  await handle.press('ArrowLeft');
  await expect.poll(width).toBe(64);
  await handle.press('ArrowRight');
  await expect.poll(width).toBe(220);
  await handle.dblclick();
  await expect.poll(width).toBe(64);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect.poll(width).toBe(224);
  await article.getByRole('link', { name: /No More Slop #01/ }).click();
  await expect(page.locator('[data-slot="reading-pane"]')).toBeVisible();
  await expect(handle).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(handle).toBeVisible();
});

test('blog outline links to all four methods and ten prompts under their sections', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await mockEmbeds(page);
  await page.goto(`${course}/${prompts.slug}`);
  const article = page.locator('article > .prose');
  const toc = page.locator('[data-slot="lesson-toc"]');
  const links = toc.getByRole('link');
  const numbers = [4, 10].flatMap((count, section) =>
    Array.from({ length: count }, (_, index) => `${section + 1}.${index + 1}`));
  await expect(article.locator('h3')).toHaveCount(numbers.length);
  expect((await article.locator('h3').allTextContents()).map(title => title.split(' ')[0])).toEqual(numbers);
  await expect(links).toHaveCount(16);
  expect(await links.evaluateAll(items => items.map(item => item.getAttribute('href'))))
    .toEqual(await article.locator('h2, h3').evaluateAll(headings => headings.map(heading => `#${heading.id}`)));

  const anchor = article.locator('[data-jimmy-note-anchor="theo-thread"]');
  await expect(anchor).toHaveText('最近 Theo 发了一串能帮助大家快速消耗 Opus token 的 prompt。');
  await expect(article.locator('[data-embed="x"]')).toHaveCount(0);
  const post = page.locator('[data-jimmy-note-card="theo-thread"] [data-note-variant="embed"] iframe');
  await expect(post).toBeVisible();
  await expect(post).toHaveAttribute('src', /id=2136193752117252340/);
  const outline = (await toc.boundingBox())!;
  expect(outline.x + outline.width).toBeLessThan((await article.boundingBox())!.x);
  await testInfo.attach('Blog outline and source note', { body: await page.screenshot(), contentType: 'image/png' });

  const method = toc.getByRole('link', { name: '1.1 对抗式分工：别让同一个 Agent 既当运动员又当裁判', exact: true });
  const label = '[data-slot="lesson-toc-label"]';
  expect((await method.locator(label).boundingBox())!.x).toBeGreaterThan((await links.first().locator(label).boundingBox())!.x);
  await method.click();
  await expect(article.locator('h3:target')).toBeInViewport();
  await expect(method).toHaveAttribute('aria-current', 'location');
  await testInfo.attach('Blog outline', { body: await page.screenshot(), contentType: 'image/png' });

  await page.setViewportSize({ width: 1440, height: 480 });
  await article.locator('h3').last().evaluate(heading => heading.scrollIntoView());
  await expect(links.last()).toHaveAttribute('aria-current', 'location');
  await expect(links.last()).toBeInViewport();

  await page.setViewportSize({ width: 1100, height: 700 });
  await method.focus();
  await expect(page.getByRole('tooltip')).toHaveText((await method.textContent())!);
  await method.press('Enter');
  await expect(method).toHaveAttribute('aria-current', 'location');
  await expect(article.locator('h3').first()).toBeInViewport();
});

test('bilingual prompts wrap on a narrow phone and copy without changing the text', async ({ page }, testInfo) => {
  const source = readFileSync(`content/zh/blog/${prompts.slug}.mdx`, 'utf8');
  const snippets = [...source.matchAll(/```text title="(中文版|英文原版)"\n([\s\S]*?)\n```/g)];
  expect(snippets).toHaveLength(20);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.route('https://platform.twitter.com/widgets.js', route => route.abort());
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: {
      writeText: async (text: string) => { document.documentElement.dataset.copiedCode = text; },
    } });
  });
  await page.goto(`${course}/${prompts.slug}`);
  await expect(page.locator('article h1')).toHaveText(prompts.title);
  const blocks = page.locator('article [data-component="code-block"]');
  await expect(blocks).toHaveCount(snippets.length);
  await expect(page.locator('article a[href^="https://x.com/theo/status/"]')).toHaveCount(10);
  await expect(page.getByRole('link', { name: /直达 10 条中英文提示词|在 X 上讨论/ })).toHaveCount(0);
  await page.locator('[data-note-trigger-for="theo-thread"]').click();
  const sourceLink = page.locator('[data-slot="jimmy-note-popover"] [data-embed="x"] a');
  await expect(sourceLink).toBeVisible();
  await expect(sourceLink).toHaveAttribute('href', 'https://x.com/i/status/2136193752117252340');
  await page.keyboard.press('Escape');
  await page.locator('article h2').last().scrollIntoViewIfNeeded();
  await testInfo.attach('Bilingual prompt on a phone', { body: await page.screenshot(), contentType: 'image/png' });
  for (const [index, [, label, text]] of snippets.entries()) {
    const block = blocks.nth(index);
    const viewport = block.getByRole('region', { name: label });
    expect(await viewport.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await block.locator('.copy-button').click();
    await expect.poll(() => page.evaluate(() => document.documentElement.dataset.copiedCode)).toBe(text);
  }
});

test('old blog indexes redirect to the PS2 list and articles keep their routes', async ({ page, request, baseURL }, testInfo) => {
  const hiddenPath = `${course}/${chineseModels.slug}`;
  const paths = [...catalogSlugs.map(slug => `${course}/${slug}`), hiddenPath];
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const evidence = [];
  for (const path of [course, '/zh/courses/blog']) {
    const redirect = await request.get(`${path}?from=archive&view=courses`, { maxRedirects: 0 });
    expect(redirect.status()).toBe(308);
    const location = new URL(redirect.headers().location, baseURL);
    expect(location.pathname).toBe('/zh');
    expect(location.searchParams.getAll('view')).toEqual(['resources']);
    expect(location.searchParams.get('from')).toBe('archive');
    evidence.push({ legacyPath: path, path: blogList, redirectStatus: redirect.status() });
  }
  expect(sitemap).not.toMatch(/<loc>[^<]*\/zh\/blog<\/loc>/);
  expect(sitemap).not.toContain(blogList);
  for (const path of paths) {
    const legacyPath = path.replace('/zh/blog', '/zh/courses/blog');
    const redirect = await request.get(`${legacyPath}?from=archive`, { maxRedirects: 0 });
    expect(redirect.status()).toBe(308);
    const location = new URL(redirect.headers().location, baseURL);
    expect(location.pathname + location.search).toBe(`${path}?from=archive`);
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${path}$`));
    await expect(page.locator('link[hreflang="zh-Hans"]')).toHaveAttribute('href', new RegExp(`${path}$`));
    if (path === hiddenPath) {
      await expect(page.locator('article h1')).toHaveText(chineseModels.title);
      expect(sitemap).not.toContain(hiddenPath);
    } else {
      expect(sitemap).toMatch(new RegExp(`<loc>[^<]+${path}</loc>`));
    }
    expect(sitemap).not.toContain(legacyPath);
    evidence.push({ legacyPath, path, redirectStatus: redirect.status() });
  }
  expect((await request.get('/zh/blog/missing-article')).status()).toBe(404);
  expect((await request.get('/blog')).status()).toBe(404);

  await page.goto(course);
  await expect(page).toHaveURL(blogList);
  await expect(page.getByRole('region', { name: '博客', exact: true })).toBeVisible();
  await page.waitForLoadState('networkidle');
  await page.keyboard.press('Control+k');
  const search = page.getByRole('dialog').getByRole('textbox');
  await search.fill('博客');
  await expect(page.locator(`.search-result[href="${blogList}"]`)).toBeVisible();
  await search.fill('Pax8');
  const articlePath = `${course}/enterprise-ai-adoption-roi`;
  await page.locator(`.search-result[href^="${articlePath}"]`).first().click();
  await expect.poll(() => new URL(page.url()).pathname).toBe(articlePath);
  await expect(page.locator('article h1')).toHaveText(lessons[1].title);
  await testInfo.attach('Canonical blog routes', { body: JSON.stringify(evidence, null, 2), contentType: 'application/json' });
});
