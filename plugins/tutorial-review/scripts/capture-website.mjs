import { chromium } from '@playwright/test';

const [url, output] = process.argv.slice(2);
if (!url || !output || !/^https:\/\//i.test(url)) {
  console.error('Usage: capture-website.mjs <https-url> <output.png>');
  process.exit(2);
}

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 800 },
    deviceScaleFactor: 1,
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: output, fullPage: false, type: 'png' });
} finally {
  await browser.close();
}
