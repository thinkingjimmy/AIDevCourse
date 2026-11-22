import type { AbstractIntlMessages } from 'next-intl';
import { vocabularyCategories } from './catalog';

type DesignCategoryId = (typeof vocabularyCategories)[number]['id'];
type DictionaryCopy = AbstractIntlMessages & { terms: Record<string, { title: string }> };

// Typography demos read the shared top-level strings; every other design category owns one group of demo copy.
const previewGroups: Record<DesignCategoryId, string | undefined> = {
  typography: undefined, color: 'colorPreview', iconography: 'iconPreview', layout: 'layoutPreview',
  interaction: 'interactionPreview', accessibility: 'a11yPreview', 'information-architecture': 'iaPreview',
  copywriting: 'copyPreview', tools: 'toolsPreview', analysis: 'analysisPreview', components: 'compPreview',
};

/** Keeps every term title, but only the definitions and demo copy that the given terms render. */
export function scopeVocabularyMessages(kind: 'design' | 'animation', messages: AbstractIntlMessages[string], termIds: readonly string[]): AbstractIntlMessages {
  const { terms, ...copy } = messages as DictionaryCopy;
  const wanted = new Set(termIds);
  const unused = new Set<string | undefined>(['categoryDescriptions', ...(kind === 'design' ? vocabularyCategories
    .filter(category => !category.terms.some(([id]) => wanted.has(id))).map(category => previewGroups[category.id]) : [])]);
  return {
    ...Object.fromEntries(Object.entries(copy).filter(([key]) => !unused.has(key))),
    terms: Object.fromEntries(Object.entries(terms).map(([id, term]) => [id, wanted.has(id) ? term : { title: term.title }])),
  };
}
