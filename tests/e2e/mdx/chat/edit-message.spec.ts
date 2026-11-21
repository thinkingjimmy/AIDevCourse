import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { capture, mockEmbeds } from '../../course/applications/helpers';

const lessonUrl = '/zh/courses/deepseek-101/ai-chat-tips';

test.skip(process.env.CONTENT_TEST === '1', 'Uses the published DeepSeek 101 lesson.');

test('chat edit demo walks through hovering, editing, sending, regenerating, and pause/resume controls', async ({ page }, testInfo) => {
  const errors: string[] = [];
  let elapsed = 0;
  async function advanceTo(time: number) {
    await page.clock.runFor(time - elapsed);
    elapsed = time;
  }

  page.on('pageerror', (error) => errors.push(error.message));
  await mockEmbeds(page);
  await page.clock.install({ time: new Date('2026-11-21T10:00:00Z') });
  await page.clock.pauseAt(new Date('2026-11-21T10:00:01Z'));
  await page.goto(lessonUrl);

  const demo = page.locator('[data-chat-edit-demo]');
  const animation = demo.locator('[data-chat-edit-animation]');
  const scene = demo.locator('[data-chat-edit-scene]').first();
  const caption = demo.locator('[data-chat-edit-caption]');
  const controls = demo.locator('[data-chat-edit-controls]');

  await expect(animation).toHaveAttribute('data-ready', 'true');
  await expect(controls.getByRole('button')).toHaveCount(2);

  const floatingLayout = await demo.evaluate((element) => {
    const screen = element.querySelector('[data-chat-edit-screen]')!.getBoundingClientRect();
    const ctrl = element.querySelector('[data-chat-edit-controls]')!.getBoundingClientRect();
    const cap = element.querySelector('[data-chat-edit-caption]')!.getBoundingClientRect();
    const overlaps = !(ctrl.right <= cap.left || ctrl.left >= cap.right || ctrl.bottom <= cap.top || ctrl.top >= cap.bottom);
    return {
      insideScreen: ctrl.top >= screen.top && ctrl.bottom <= screen.bottom && ctrl.right <= screen.right,
      noOverlap: !overlaps,
    };
  });
  expect(floatingLayout).toEqual({ insideScreen: true, noOverlap: true });

  await demo.getByRole('button', { name: '从头播放', exact: true }).click();
  await advanceTo(2700);
  await expect(scene.locator('[data-chat-edit-actions]')).toHaveAttribute('data-visible', 'true');
  await expect(scene.locator('[data-chat-edit-button]')).toHaveAttribute('data-active', 'true');
  await expect(caption).toHaveText('点击气泡下方的「编辑」按钮');
  await capture(demo, 'chat-edit-hover-button');

  await advanceTo(5400);
  await expect(scene.locator('[data-chat-edit-editor]')).toBeVisible();
  await expect(scene.locator('[data-chat-edit-offtrack]')).toHaveAttribute('data-dimmed', 'true');
  await expect(caption).toHaveText('直接在原消息里补充背景和要求');
  const midTyped = await scene.locator('[data-chat-edit-target="editor"]').innerText();
  expect(midTyped.length).toBeGreaterThan('帮我写一封请假邮件'.length);

  await advanceTo(6800);
  await expect(scene.locator('[data-chat-edit-target="editor"]')).toContainText('语气简短礼貌');
  await capture(demo, 'chat-edit-editing-complete');

  await demo.getByRole('button', { name: '暂停演示', exact: true }).click();
  const pausedTime = await animation.getAttribute('data-time');
  const pausedCursor = await scene.locator('[data-playing]').getAttribute('style');
  await page.clock.runFor(1000);
  await expect(animation).toHaveAttribute('data-time', pausedTime!);
  await expect(scene.locator('[data-playing]')).toHaveAttribute('style', pausedCursor!);

  await demo.getByRole('button', { name: '继续播放', exact: true }).click();
  await advanceTo(8400);
  await expect(scene.locator('[data-chat-edit-target="send"]')).toHaveAttribute('data-active', 'true');
  await expect(caption).toHaveText('点击「保存并发送」');

  await advanceTo(9600);
  await expect(scene).toHaveAttribute('data-reply-state', 'regenerating');
  await expect(scene.locator('[data-chat-edit-branch]')).toContainText('2 / 2');
  await expect(scene.locator('[data-chat-edit-regenerating]')).toHaveAttribute('data-visible', 'true');
  await expect(caption).toHaveText('旧回答被替换，从干净的起点重新生成');
  await capture(demo, 'chat-edit-regenerating');

  await advanceTo(12200);
  await expect(animation).toHaveAttribute('data-time', '12200');
  await expect(animation).toHaveAttribute('data-playing', 'false');
  await expect(scene).toHaveAttribute('data-reply-state', 'improved');
  await expect(scene.locator('[data-chat-edit-improved]')).toHaveAttribute('data-hidden', 'false');
  await expect(scene.locator('[data-chat-edit-improved]')).toContainText('明日病假申请');
  await expect(caption).toHaveText('直接得到更准确的回答');
  await capture(demo, 'chat-edit-final-result');

  await page.clock.resume();
  const accessibility = await new AxeBuilder({ page }).include('[data-chat-edit-demo]').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(accessibility.violations).toEqual([]);
  expect(errors).toEqual([]);
  await testInfo.attach('chat-edit-verification', {
    body: JSON.stringify({ errors, midTyped, pausedTime, finalTime: 12200, accessibilityViolations: accessibility.violations }, null, 2),
    contentType: 'application/json',
  });
});

test('chat edit demo respects reduced motion, narrow mobile layout with enlarged text, and no-JavaScript fallback', async ({ browser, baseURL }, testInfo) => {
  const mobile = await browser.newContext({ baseURL, viewport: { width: 320, height: 844 }, reducedMotion: 'reduce' });
  try {
    const page = await mobile.newPage();
    await mockEmbeds(page);
    await page.goto(lessonUrl);
    await page.evaluate(() => { document.documentElement.style.fontSize = '20px'; });
    const demo = page.locator('[data-chat-edit-demo]');
    const animation = demo.locator('[data-chat-edit-animation]');
    const scene = demo.locator('[data-chat-edit-scene]').first();
    const caption = demo.locator('[data-chat-edit-caption]');

    await expect(animation).toHaveAttribute('data-ready', 'true');
    await expect(animation).toHaveAttribute('data-reduced', 'true');
    await expect(scene).toHaveAttribute('data-reply-state', 'improved');
    await expect(scene.locator('[data-chat-edit-branch]')).toContainText('2 / 2');
    await expect(page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).resolves.toBe(true);

    const clearance = await caption.evaluate((element) => {
      const box = element.getBoundingClientRect();
      const screen = element.closest('[data-chat-edit-screen]')!.getBoundingClientRect();
      const reply = element.closest('[data-chat-edit-screen]')!.querySelector('[data-chat-edit-improved]')!.getBoundingClientRect();
      const ctrl = element.closest('[data-chat-edit-screen]')!.querySelector('[data-chat-edit-controls]')!.getBoundingClientRect();
      const overlaps = !(ctrl.right <= box.left || ctrl.left >= box.right || ctrl.bottom <= box.top || ctrl.top >= box.bottom);
      return {
        inside: box.top >= screen.top && box.bottom <= screen.bottom && box.left >= screen.left && box.right <= screen.right,
        clearOfReply: box.top >= reply.bottom + 4,
        controlsInside: ctrl.top >= screen.top && ctrl.bottom <= screen.bottom && ctrl.right <= screen.right,
        noOverlap: !overlaps,
      };
    });
    expect(clearance).toEqual({ inside: true, clearOfReply: true, controlsInside: true, noOverlap: true });
    await capture(demo, 'chat-edit-mobile-320-reduced');

    await demo.getByRole('button', { name: '查看初始状态', exact: true }).click();
    await expect(scene).toHaveAttribute('data-reply-state', 'off-track');
    await demo.getByRole('button', { name: '查看修改结果', exact: true }).click();
    await expect(scene).toHaveAttribute('data-reply-state', 'improved');
  } finally { await mobile.close(); }

  const noJs = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  try {
    const page = await noJs.newPage();
    expect((await page.goto(lessonUrl))?.status()).toBe(200);
    const demo = page.locator('[data-chat-edit-demo]');
    await expect(demo).toBeVisible();
    await expect(demo.locator('noscript [data-chat-edit-improved]')).toContainText('明日病假申请');
    await testInfo.attach('chat-edit-no-js', { body: await demo.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
  } finally { await noJs.close(); }
});
