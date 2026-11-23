import { getTranslations } from 'next-intl/server';
import { isLocale } from '@/lib/i18n/config';
import { dictionaryRoot, localePath } from '@/lib/i18n/routing';
import { pageMetadata } from '@/lib/metadata';
import { getDictionaryBooks } from '@/lib/vocabulary/books';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const [home, books] = await Promise.all([
    getTranslations({ locale: lang, namespace: 'Home' }),
    getDictionaryBooks(lang),
  ]);
  return pageMetadata(lang, localePath(lang, dictionaryRoot), home('dictionaries'), books.map(book => book.title).join(' · '));
}

export default function DictionariesPage() { return null; }
