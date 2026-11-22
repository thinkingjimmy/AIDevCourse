'use client';
import { vocabularyCollections, type DictionaryTermId } from '@/lib/vocabulary/collections';
import { TermCard } from './term-card';

type EmbedCollection = 'design' | 'animation';

const englishNames = new Map<string, string>(
  (['design', 'animation'] as const).flatMap(kind =>
    vocabularyCollections[kind].categories.flatMap(category =>
      category.terms.map(([id, english]) => [`${kind}:${id}`, english] as const),
    ),
  ),
);

export function VocabularyCard({ id, collection = 'design' }: { id: DictionaryTermId; collection?: EmbedCollection }) {
  const english = englishNames.get(`${collection}:${id}`);
  if (!english) return null;
  return <div className="vocabulary-embed not-prose my-6" data-slot="vocabulary-embed">
    <TermCard id={id} english={english} collection={collection} heading="h3" embedded />
  </div>;
}
