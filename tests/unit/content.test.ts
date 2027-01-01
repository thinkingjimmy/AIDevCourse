import { afterEach, describe, expect, it } from 'vitest';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readCatalog } from '../../src/lib/content/manifest';
import { inspectMarkdown } from '../../src/lib/content/mdx';
const temporary: string[] = [];
function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'lac-content-'));
  temporary.push(root); cpSync('tests/fixtures', root, { recursive: true }); return root;
}
function edit(root: string, path: string, transform: (value: string) => string) {
  const file = join(root, path); writeFileSync(file, transform(readFileSync(file, 'utf8')));
}
const first = 'ai-coding/foundations/first-change.mdx';
afterEach(() => { for (const directory of temporary.splice(0)) rmSync(directory, { recursive: true, force: true }); });
describe('publication catalog', () => {
  it('keeps five translations of a stable identity and language-local totals', () => {
    const catalog = readCatalog({ root: fixture() });
    expect(catalog.translations['ai-coding:first-change']).toHaveLength(5);
    expect(catalog.courses.find((course) => course.locale === 'zh')?.lessons).toHaveLength(3);
    expect(catalog.courses.find((course) => course.locale === 'en')?.lessons).toHaveLength(2);
    expect(catalog.documents.some((doc) => doc.body.includes('WITHDRAWN_SECRET') || doc.body.includes('DRAFT_TRANSLATION_SECRET'))).toBe(false);
    const lesson = catalog.courses.find((course) => course.locale === 'zh')?.lessons.find((item) => item.id === 'first-change');
    expect(lesson?.url).toBe('/zh/courses/ai-coding/first-change');
    expect(lesson?.module).toBe('foundations');
  });
  it('hides hidden modules and lessons from course lists while keeping direct documents valid', () => {
    const root = fixture();
    const extra = join(root, 'zh/ai-coding/upcoming');
    mkdirSync(extra);
    writeFileSync(join(extra, 'meta.json'), `${JSON.stringify({ title: 'Upcoming', hidden: true, pages: ['next-step'] }, null, 2)}\n`);
    writeFileSync(join(extra, 'next-step.mdx'), readFileSync(join(root, `zh/${first}`), 'utf8').replace('lessonId: first-change', 'lessonId: next-step'));
    edit(root, 'zh/ai-coding/meta.json', (value) => value.replace('"foundations"', '"foundations",\n    "upcoming"'));
    edit(root, 'zh/ai-coding/foundations/verify-results.mdx', (value) => value.replace('lessonId: verify-results', 'lessonId: verify-results\nhidden: true'));
    const catalog = readCatalog({ root });
    const course = catalog.courses.find((item) => item.locale === 'zh' && item.id === 'ai-coding')!;
    expect(course.lessons.map((lesson) => lesson.id)).toEqual(['first-change', 'useful-context']);
    const hiddenModuleDoc = catalog.documents.find((doc) => doc.locale === 'zh' && doc.data.kind === 'lesson' && doc.data.lessonId === 'next-step');
    const hiddenLessonDoc = catalog.documents.find((doc) => doc.locale === 'zh' && doc.data.kind === 'lesson' && doc.data.lessonId === 'verify-results');
    expect(hiddenModuleDoc?.hidden).toBe(true);
    expect(hiddenLessonDoc?.hidden).toBe(true);
  });
  it('rejects two lessons that share a slug inside one course', () => {
    const root = fixture();
    const extra = join(root, 'zh/ai-coding/extra');
    mkdirSync(extra);
    writeFileSync(join(extra, 'meta.json'), `${JSON.stringify({ title: 'Extra', pages: ['first-change'] }, null, 2)}\n`);
    writeFileSync(join(extra, 'first-change.mdx'), readFileSync(join(root, `zh/${first}`), 'utf8').replace('lessonId: first-change', 'lessonId: extra-change'));
    edit(root, 'zh/ai-coding/meta.json', (value) => value.replace('"foundations"', '"foundations",\n    "extra"'));
    expect(() => readCatalog({ root })).toThrow('Duplicate lesson slug');
  });
  it.each([
    ['duplicate identity', 'zh/ai-coding/foundations/useful-context.mdx', (v: string) => v.replace('lessonId: useful-context', 'lessonId: first-change'), 'Duplicate identity'],
    ['translation mismatch', `fr/${first}`, (v: string) => v.replace('lessonId: first-change', 'lessonId: missing-original'), 'Missing original'],
    ['wrong ownership', `en/${first}`, (v: string) => v.replace('courseId: ai-coding', 'courseId: another-course'), 'ownership'],
    ['unknown component', `zh/${first}`, (v: string) => `${v}\n<Quiz />\n`, 'Unknown component'],
    ['script', `zh/${first}`, (v: string) => `${v}\n<script>alert(1)</script>\n`, 'Unknown component'],
    ['MDX expression', `zh/${first}`, (v: string) => `${v}\n{process.env.SECRET}\n`, 'expressions'],
    ['broken anchor', `zh/${first}`, (v: string) => `${v}\n[Missing](#missing-anchor)\n`, 'Missing heading'],
    ['missing link', `zh/${first}`, (v: string) => `${v}\n[Missing lesson](/courses/ai-coding/foundations/verify-results)\n`, 'missing'],
    ['missing image', `zh/${first}`, (v: string) => `${v}\n![Alt](/images/missing.png)\n`, 'Missing or invalid image'],
    ['dangerous link', `zh/${first}`, (v: string) => `${v}\n[Bad](javascript:alert)\n`, 'Unsafe'],
  ])('rejects %s', (_name, path, transform, message) => {
    const root = fixture(); edit(root, path, transform);
    expect(() => readCatalog({ root })).toThrow(message);
  });
  it('rejects duplicate extensions and directory omissions', () => {
    const root = fixture(); cpSync(join(root, `zh/${first}`), join(root, `zh/${first.replace('.mdx', '.md')}`));
    expect(() => readCatalog({ root })).toThrow('duplicate .md/.mdx');
  });
  it('rejects reversed translation order', () => {
    const root = fixture(); edit(root, 'en/ai-coding/foundations/meta.json', (v) => v.replace('"first-change",\n    "useful-context"', '"useful-context",\n    "first-change"'));
    expect(() => readCatalog({ root })).toThrow('subsequence');
  });
  it('rejects omitted public lessons', () => {
    const root = fixture(); edit(root, 'zh/ai-coding/foundations/meta.json', (v) => v.replace('    "first-change",\n', ''));
    expect(() => readCatalog({ root })).toThrow('missing from explicit');
  });
  it('rejects stale directory entries', () => {
    const root = fixture(); edit(root, 'ja/ai-coding/foundations/meta.json', (v) => v.replace('"first-change"', '"missing-file"'));
    expect(() => readCatalog({ root })).toThrow('missing directory entry');
  });
  it('does not treat JSX in fenced examples as executable components', () => {
    expect(() => inspectMarkdown('```tsx\n<Quiz onClick={() => eval("x")} />\n```', 'example.mdx')).not.toThrow();
  });

  it('keeps book headings and cover images in the catalog and rejects missing parts', () => {
    const inspect = (cover: string, title: string, body: string) =>
      inspectMarkdown(`<BookReview>\n\n${cover}\n\n${title}\n\nEdition\n\n${body}\n\n</BookReview>`, 'books.mdx');
    const cover = '![Book cover](/images/book.jpg)';
    const review = inspect(cover, '### Title', 'My review');
    expect(review.links).toEqual([{ label: 'Book cover', url: '/images/book.jpg', image: true }]);
    expect(review.headings).toEqual([{ title: 'Title', depth: 3, id: 'title' }]);
    expect(() => inspect('Cover', '### Title', 'Review')).toThrow('cover image');
    expect(() => inspect(cover, '## Title', 'Review')).toThrow('heading');
    expect(() => inspect(cover, '### Title', '')).toThrow('review');
  });

  it('keeps update links in the catalog and rejects unsupported channel content', () => {
    const inspect = (list: string) => inspectMarkdown(`<UpdateChannels>\n\nFollow along.\n\n${list}\n\n</UpdateChannels>`, 'example.mdx');
    const website = '- [Website](https://example.com): News';
    const wechat = '- <WechatQrLink>WeChat</WechatQrLink>';
    expect(inspect(`${website}\n${wechat}`).links).toEqual([{ label: 'Website', url: 'https://example.com', image: false }]);
    expect(() => inspect(`${website}\n${website}`)).toThrow('WechatQrLink');
    expect(() => inspect(`- No link\n${wechat}`)).toThrow('requires a link');
  });

});
