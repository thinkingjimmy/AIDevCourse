import { cache } from 'react';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/routing';
import { vocabularyCollections, vocabularyPagePaths, type VocabularyKind } from '../collections';

export type DictionaryBook = {
  kind: VocabularyKind;
  title: string;
  description: string;
  count: string;
  url: string;
};

export const getDictionaryBooks = cache(async (locale: Locale): Promise<DictionaryBook[]> => {
  const vocabulary = await getTranslations({ locale, namespace: 'Vocabulary' });
  return Promise.all(Object.values(vocabularyCollections).map(async collection => {
    const copy = await getTranslations({ locale, namespace: collection.namespace });
    const count = collection.categories.reduce((total, category) => total + category.terms.length, 0);
    return {
      kind: collection.id,
      title: copy('title'),
      description: copy('description'),
      count: vocabulary('termCount', { count }),
      url: localePath(locale, vocabularyPagePaths(collection.id)[0]),
    };
  }));
});
