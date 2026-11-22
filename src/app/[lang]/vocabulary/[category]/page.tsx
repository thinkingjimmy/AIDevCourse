import { notFound } from 'next/navigation';
import { PageMessages } from '@/components/layout/providers';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { isLocale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/routing';
import { pageMetadata } from '@/lib/metadata';
import { getCatalog } from '@/lib/content/source';
import { vocabularyCategories, vocabularyCategory } from '@/lib/vocabulary/catalog';
import { vocabularyLessonLinks } from '@/lib/vocabulary/lessons';
import { scopeVocabularyMessages } from '@/lib/vocabulary/messages';
import { VocabularyPage } from '@/components/vocabulary/vocabulary-page';

type Props = { params: Promise<{ lang: string; category: string }> };
export function generateStaticParams() {
  return vocabularyCategories.map(({ id }) => ({ category: id }));
}
export async function generateMetadata({ params }: Props) {
  const { lang, category } = await params;
  if (!isLocale(lang) || !vocabularyCategory(category)) return {};
  const t = await getTranslations({ locale: lang, namespace: 'Vocabulary' });
  return pageMetadata(lang, localePath(lang, `/vocabulary/${category}`), `${t(category)} · ${t('title')}`, t(`categoryDescriptions.${category}`));
}
export default async function DictionaryCategory({ params }: Props) {
  const { lang, category: id } = await params;
  const category = vocabularyCategory(id);
  if (!isLocale(lang) || !category) notFound();
  setRequestLocale(lang);
  const messages = await getMessages();
  const termIds = category.terms.map(([termId]) => termId);
  const lessonLinks = vocabularyLessonLinks('design', lang, getCatalog(), termIds);
  return <PageMessages messages={{ Vocabulary: scopeVocabularyMessages('design', messages.Vocabulary, termIds) }}>
    <VocabularyPage category={category} lessonLinks={lessonLinks} />
  </PageMessages>;
}
