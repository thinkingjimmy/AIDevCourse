import { expect, test } from '@playwright/test';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

test('image comparisons validate attributes and exactly two local screenshots', async ({ browserName }) => {
  test.skip(browserName !== 'chromium', 'Content validation is independent of the browser.');
  test.setTimeout(90000);
  const before = '![Before UI screenshot](/images/courses/frameworks-components-and-tailwindcss/xillot-before.png)';
  const after = '![After UI screenshot](/images/courses/frameworks-components-and-tailwindcss/xillot-after.png)';
  const block = (children: string, attrs = ' beforeLabel="Before" afterLabel="After"') =>
    `<ImageCompare${attrs}>\n${children}\n</ImageCompare>`;
  const valid = block(`${before}\n\n${after}`);
  const examples = [
    { body: valid, error: '' },
    { body: block(`${before}\n${after}`, ''), error: '' },
    { body: block(`${before}\n\n${after}`, ' title="UI comparison" beforeLabel="Before" afterLabel="After"'), error: '' },
    ...['beforeLabel', 'afterLabel', 'title'].map(field => ({
      body: block(`${before}\n\n${after}`, ` ${field}=" "`),
      error: `ImageCompare ${field} must not be empty`,
    })),
    { body: block(`${before}\n\n${after}`, ' defaultPosition="30"'), error: 'Unsupported attribute on ImageCompare' },
    { body: block(`${before}\n\n${after}`, ' beforeLabel={"Before"}'), error: 'use static strings' },
    { body: block(`${before}\n\n${after}`, ' beforeLabel="A" beforeLabel="B"'), error: 'Duplicate attribute beforeLabel' },
    { body: `Inline ${valid.replaceAll('\n', ' ')} text.`, error: 'ImageCompare must be a standalone block' },
    { body: block(''), error: 'ImageCompare requires exactly two Markdown images' },
    { body: block(before), error: 'ImageCompare requires exactly two Markdown images' },
    { body: block(`${before}\n\n${after}\n\n${before}`), error: 'ImageCompare requires exactly two Markdown images' },
    { body: block(`${before}\n\n${after}\n\nExtra text`), error: 'ImageCompare requires exactly two Markdown images' },
    { body: block(`${before.replace('Before UI screenshot', '')}\n\n${after}`), error: 'Images require meaningful localized alt text' },
    { body: block(`${before}\n\n![After](https://example.com/after.png)`), error: 'Unsafe or unsupported URL' },
    { body: block(`${before}\n\n![After](/images/courses/frameworks-components-and-tailwindcss/missing.png)`), error: 'Missing or invalid image' },
  ];

  const root = mkdtempSync(join(tmpdir(), 'aidevcourse-image-compare-'));
  try {
    cpSync('tests/fixtures', join(root, 'tests/fixtures'), { recursive: true });
    cpSync('public', join(root, 'public'), { recursive: true });
    const file = join(root, 'tests/fixtures/en/ai-coding/foundations/first-change.mdx');
    const original = readFileSync(file, 'utf8');
    const evidence = [];
    for (const example of examples) {
      writeFileSync(file, `${original}\n\n${example.body}\n`);
      const result = spawnSync(process.execPath, ['--import', import.meta.resolve('tsx'), join(process.cwd(), 'scripts/content/check.ts')], {
        cwd: root, env: { ...process.env, CONTENT_TEST: '1' }, encoding: 'utf8', timeout: 15000,
      });
      const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
      expect(result.error).toBeUndefined();
      expect(result.status === 0, output).toBe(!example.error);
      if (example.error) expect(output).toContain(example.error);
      evidence.push({ ...example, status: result.status, output });
    }
    await test.info().attach('Image compare authoring', { body: JSON.stringify(evidence, null, 2), contentType: 'application/json' });
  } finally { rmSync(root, { recursive: true, force: true }); }
});
