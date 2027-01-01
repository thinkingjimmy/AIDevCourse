import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { locales, isLocale, htmlLanguages } from '@/lib/i18n/config';
import { fumadocsMessages } from '@/lib/i18n/fumadocs';
import { Providers } from '@/components/layout/providers';
import { SiteFrame } from '@/components/layout/site-frame';
import { MissingPage } from '@/components/layout/missing-page';
import { HomeFooter, HomeHeader } from '@/components/layout/home-header';
import { getAchievementCourses, getCatalog } from '@/lib/content/source';
import { AchievementProvider } from '@/components/progress/achievement-provider';
import { CourseTransitionProvider } from '@/components/home/course-transition';
import { SearchShortcut } from '@/components/search/search-shortcut';
import { lessonIndex } from '@/components/search/lessons';
import '@/styles/globals.css';
export function generateStaticParams() { return locales.map((lang) => ({ lang })); }
export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  setRequestLocale(lang);
  const messages = await getMessages({ locale: lang });
  const ui = await getTranslations({ locale: lang, namespace: 'Ui' });
  const clientMessages = Object.fromEntries(['Ui', 'Language', 'Search', 'Course', 'Achievement', 'Author', 'Generation', 'MenuComparison', 'Training', 'Pretraining', 'ChatSequence', 'Newton'].map((namespace) => [namespace, messages[namespace]]));
  const catalog = getCatalog();
  const shortcut = <SearchShortcut locale={lang} version={catalog.version} lessons={lessonIndex(catalog, lang)} />;
  const lessonPaths = catalog.documents
    .filter((doc) => doc.locale === lang && (doc.data.kind === 'lesson' || doc.data.kind === 'page'))
    .map((doc) => doc.url);
  // Translation extensions can add root attributes before React hydrates.
  return <html lang={htmlLanguages[lang]} className="light" suppressHydrationWarning>
    {process.env.VERCEL_ENV === 'production' && <head>
      <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NZ7LCN34" />
      <script>{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      `}</script>
    </head>}
    <body>
      <Providers locale={lang} messages={clientMessages} translations={fumadocsMessages(messages.Ui as Record<string, string>)}>
        <AchievementProvider courses={getAchievementCourses(lang)}>
          <a href="#main-content" className="fixed -top-[100px] left-4 z-[100] bg-foreground px-[18px] py-3 text-white focus:top-3">{ui('skip')}</a>
          <CourseTransitionProvider>
            <SiteFrame lessonPaths={lessonPaths} header={<HomeHeader locale={lang} />} shortcut={shortcut} footer={<HomeFooter locale={lang} />} errorPage={<MissingPage locale={lang} />}>
              <noscript><p className="nojs-notice relative z-[2] border-b border-border bg-surface px-6 py-2 text-center text-sm">{ui('noJs')}</p></noscript>
              {children}
            </SiteFrame>
          </CourseTransitionProvider>
        </AchievementProvider>
      </Providers>
    </body>
  </html>;
}
