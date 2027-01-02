import { getMessages } from 'next-intl/server';
import { BlogAuthorFooter, BlogAuthorRail, BlogByline } from '@/components/author/blog-author';
import { PageTitle } from '@/components/layout/page-primitives';
import { PageMessages } from '@/components/layout/providers';
import { getMDXComponents } from '@/components/mdx/components';
import { NoteRail, NoteScope } from '@/components/mdx/notes/note-scope';
import { LearningProvider } from '@/components/progress/progress-provider';
import { LessonVisit } from '@/components/progress/lesson-visit';
import { getArticle } from '@/lib/content/source/articles';
import { getCatalog, getCourse } from '@/lib/content/source';
import { hasDocumentPage, type ContentDocument } from '@/lib/content/model';
import type { Locale } from '@/lib/i18n/config';
import { blogSlug } from '@/lib/i18n/routing';
import { site } from '@/lib/site-config';
import { cn } from '@/lib/utils';
import { scopeVocabularyMessages } from '@/lib/vocabulary/messages';
import { LessonArticle } from '../feedback/lesson-article';
import { LessonCompletion } from '../lesson-completion';
import { CourseOverview } from '../overview/course-overview';
import { CourseUpdateNotice } from '../overview/course-update-notice';
import { ReadingFailure } from './reader';
import { readingPaths, readingPrefix, type ReadingPane, type ReadingSearch } from './model';

export async function loadLessonContent(doc: ContentDocument, reference = false) {
  const article = getArticle(doc);
  if (!article || doc.data.kind === 'course') throw new Error('Lesson unavailable');
  const { body: Body, toc } = await article.load();
  const scope = reference ? { prefix: readingPrefix(doc.url), pageUrl: doc.url } : undefined;
  const isBlog = doc.courseSlug === blogSlug;
  const blogArticle = isBlog && !reference;
  const hasRail = doc.hasJimmyNotes || blogArticle;
  const course = doc.data.kind === 'lesson' && !reference ? getCourse(doc.locale, doc.courseSlug) : undefined;
  const showUpdateNotice = Boolean(course?.updating && doc.data.kind === 'lesson' && course.lessons.at(-1)?.id === doc.data.lessonId);
  const articleBody = <LessonArticle title={doc.data.title} pageUrl={new URL(doc.url, site.origin).href} primary={!reference}>
    {reference ? <h2 tabIndex={-1} className="m-0 mb-3 text-3xl leading-heading font-semibold tracking-heading text-brand">{doc.data.title}</h2>
      : <PageTitle variant="lesson" className={isBlog ? 'text-balance' : undefined}>{doc.data.title}</PageTitle>}
    {blogArticle && <BlogByline />}
    {doc.data.description ? <p className="m-0 mb-5 max-w-none text-base leading-body text-muted-foreground">{doc.data.description}</p> : null}
    <div className="prose course-prose"><Body components={getMDXComponents(doc.achievements, scope)} /></div>
    {blogArticle && <BlogAuthorFooter />}
    {doc.data.kind === 'lesson' && <>
      <LessonVisit lessonId={doc.data.lessonId} />
      {!reference && !isBlog && <LessonCompletion lessonId={doc.data.lessonId} />}
    </>}
  </LessonArticle>;
  const group = <NoteScope data-slot="lesson-reading-group" className={cn(
    'mx-auto grid w-full max-w-[51rem] min-w-0 grid-cols-[minmax(0,1fr)] items-start',
    hasRail && '@[64rem]/lesson:max-w-[74rem] @[64rem]/lesson:grid-cols-[minmax(0,1fr)_23rem]',
  )}>
    {showUpdateNotice ? <div className="min-w-0">
      {articleBody}
      <div className="-mt-10 pb-20 max-[961px]:-mt-8 max-[961px]:pb-[72px]"><CourseUpdateNotice locale={doc.locale} reference={false} /></div>
    </div> : articleBody}
    {hasRail && <NoteRail className="ml-8" notes={doc.hasJimmyNotes}>
      {blogArticle && <BlogAuthorRail />}
    </NoteRail>}
  </NoteScope>;
  let content = group;
  if (doc.vocabularyTerms) {
    const messages = await getMessages({ locale: doc.locale });
    const { design, animation } = doc.vocabularyTerms;
    const scoped = {
      ...(design.length ? { Vocabulary: scopeVocabularyMessages('design', messages.Vocabulary, design) } : {}),
      ...(animation.length ? { AnimationVocabulary: scopeVocabularyMessages('animation', messages.AnimationVocabulary, animation) } : {}),
    };
    content = <PageMessages messages={scoped}>{group}</PageMessages>;
  }
  return { content, toc };
}

export async function loadReadingPanes(search: ReadingSearch, source: string, locale: Locale) {
  const catalog = getCatalog();
  const targets = catalog.documents.filter(doc => doc.locale === locale && hasDocumentPage(doc))
    .map(doc => ({ url: doc.url, title: doc.data.title }));
  const paths = readingPaths(search.read, source, targets);
  const panes = await Promise.all(paths.map(async (href): Promise<ReadingPane> => {
    const path = href.split('#')[0];
    const doc = catalog.documents.find(doc => doc.url === path)!;
    const pane = { url: href, title: doc.data.title };
    try {
      if (doc.data.kind === 'page') return { ...pane, content: (await loadLessonContent(doc, true)).content };
      const course = getCourse(doc.locale, doc.courseSlug);
      if (!course) throw new Error('Course unavailable');
      const body = doc.data.kind === 'lesson' ? (await loadLessonContent(doc, true)).content : await CourseOverview({ course, reference: true });
      const content = <LearningProvider course={course}>{body}</LearningProvider>;
      return { ...pane, content };
    } catch {
      return { ...pane, content: <ReadingFailure /> };
    }
  }));
  return { panes, targets };
}
