import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { isLocale } from '@/lib/i18n/config';
import { changelogSlug } from '@/lib/i18n/routing';
import { getCatalog } from '@/lib/content/source';
import { StandalonePage, standalonePageMetadata } from '@/components/course/reader/lesson-page';
import type { ReadingSearch } from '@/components/course/reader/model';

type Props = { params: Promise<{ lang: string }>; searchParams: Promise<ReadingSearch> };

export function generateStaticParams() {
  return getCatalog().documents
    .filter(doc => doc.data.kind === 'page' && doc.slug[0] === changelogSlug)
    .map(doc => ({ lang: doc.locale }));
}

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return isLocale(lang) ? standalonePageMetadata(lang, changelogSlug) : {};
}

export default async function ChangelogPage({ params, searchParams }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  setRequestLocale(lang);
  return <main className="@container/reader flex min-h-0 min-w-0 flex-1 flex-col">
    <StandalonePage locale={lang} slug={changelogSlug} searchParams={searchParams} />
  </main>;
}
