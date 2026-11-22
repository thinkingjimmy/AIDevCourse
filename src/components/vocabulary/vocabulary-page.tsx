'use client';
import { useMemo } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { PageTitle } from '@/components/layout/page-primitives';
import { SidebarInset } from '@/components/navigation/sidebar';
import { Button } from '@/components/ui/button';
import { vocabularyCollections, type DictionaryCategory, type VocabularyKind } from '@/lib/vocabulary/collections';
import type { VocabularyLessonLink } from '@/lib/vocabulary/lessons';
import { vocabularyPresentation } from '@/lib/vocabulary/presentation';
import type { Locale } from '@/lib/i18n/config';
import { VocabularyDirectory } from './directory';
import { useVocabularyNavigation } from './navigation-state';
import { useVocabularyReader } from './reader/use-reader';
import { TermSections } from './term-sections';

export function VocabularyPage({ category, collection = 'design', lessonLinks }: {
  category: DictionaryCategory; collection?: VocabularyKind; lessonLinks?: Record<string, VocabularyLessonLink>;
}) {
  const locale = useLocale() as Locale;
  return <VocabularyContent key={`${locale}-${collection}-${category.id}`} category={category} collection={collection} locale={locale} lessonLinks={lessonLinks} />;
}

function VocabularyContent({ category, collection, locale, lessonLinks }: {
  category: DictionaryCategory; collection: VocabularyKind; locale: Locale; lessonLinks?: Record<string, VocabularyLessonLink>;
}) {
  const { query, onQueryChange } = useVocabularyNavigation();
  const t = useTranslations(vocabularyCollections[collection].namespace);
  const { sections, terms } = useMemo(() => vocabularyPresentation(category, locale), [category, locale]);
  const { pane, sentinel, selected, visible, hasMore, select, showNext } = useVocabularyReader(terms, collection);

  return <>
    <VocabularyDirectory category={category} collection={collection} query={query} onQueryChange={onQueryChange} onSelect={select} />
    <SidebarInset id="main-content" tabIndex={-1} className="min-w-0 overflow-hidden">
      <div className="vocabulary-scroll" ref={pane} data-slot="vocabulary-scroll" tabIndex={0} aria-label={t(category.id)}>
        <header className="vocabulary-heading"><PageTitle variant="lesson" className="mb-6">{t(category.id)}</PageTitle></header>
        <TermSections sections={sections} visible={visible} selected={selected} collection={collection} lessonLinks={lessonLinks} />
        <div ref={sentinel} className="vocabulary-pagination">
          {hasMore && <Button variant="brand-outline" onClick={showNext}>{t('loadMore')}</Button>}
        </div>
      </div>
    </SidebarInset>
  </>;
}
