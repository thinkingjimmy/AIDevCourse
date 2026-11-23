import { localePath } from '@/lib/i18n/routing';
import { getTranslations } from 'next-intl/server';
import { isLocale } from '@/lib/i18n/config';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  const { lang } = await params; if (!isLocale(lang)) return {};
  const t = await getTranslations({ locale: lang, namespace: 'Home' });
  return pageMetadata(lang, localePath(lang), t('title').replace('\n', ' '), t('intro'));
}
export default function HomePage() { return null; }
