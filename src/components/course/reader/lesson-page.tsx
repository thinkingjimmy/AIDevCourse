import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getLesson, getPage } from '@/lib/content/source';
import { identity, type ContentDocument } from '@/lib/content/model';
import type { Locale } from '@/lib/i18n/config';
import { blogSlug } from '@/lib/i18n/routing';
import { pageMetadata } from '@/lib/metadata';
import { LessonToc } from '../outline/lesson-toc';
import { LessonRegion } from '../course-layout';
import { LessonReader } from './reader';
import type { ReadingSearch } from './model';

export function lessonMetadata(locale: Locale, course: string, lesson: string[]) {
  const doc = getLesson(locale, course, lesson);
  return doc ? pageMetadata(locale, doc.url, doc.data.title, doc.data.description, identity(doc)) : {};
}

export function standalonePageMetadata(locale: Locale, slug: string) {
  const doc = getPage(locale, slug);
  return doc ? pageMetadata(locale, doc.url, doc.data.title, doc.data.description, identity(doc)) : {};
}

async function DocumentReaderPage({ doc, locale, searchParams }: {
  doc: ContentDocument; locale: Locale; searchParams: Promise<ReadingSearch>;
}) {
  const [t, { loadLessonContent, loadReadingPanes }, search] = await Promise.all([
    getTranslations({ locale, namespace: 'Course' }), import('./content'), searchParams,
  ]);
  const [{ content, toc: headings }, reading] = await Promise.all([
    loadLessonContent(doc), loadReadingPanes(search, doc.url, locale),
  ]);
  const isBlog = doc.courseSlug === blogSlug;
  const toc = (headings ?? []).filter(item => item.depth === 2 || (isBlog && item.depth === 3));
  const hasToc = toc.length > 0;
  return <LessonReader source={doc.url} {...reading}>
    {hasToc && <LessonToc items={toc} label={t('onThisPage')} hasNotes={doc.hasJimmyNotes} resizable={isBlog} />}
    <LessonRegion key={doc.url} title={doc.data.title} hasToc={hasToc && !isBlog}>{content}</LessonRegion>
  </LessonReader>;
}

export async function LessonPage({ locale, course, lesson, searchParams }: {
  locale: Locale; course: string; lesson: string[]; searchParams: Promise<ReadingSearch>;
}) {
  const doc = getLesson(locale, course, lesson);
  if (!doc || doc.data.kind !== 'lesson') notFound();
  return <DocumentReaderPage doc={doc} locale={locale} searchParams={searchParams} />;
}

export async function StandalonePage({ locale, slug, searchParams }: {
  locale: Locale; slug: string; searchParams: Promise<ReadingSearch>;
}) {
  const doc = getPage(locale, slug);
  if (!doc || doc.data.kind !== 'page') notFound();
  return <DocumentReaderPage doc={doc} locale={locale} searchParams={searchParams} />;
}
