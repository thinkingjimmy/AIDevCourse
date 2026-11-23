import { blogSlug, changelogSlug, courseRootPath, dictionaryRoot, homePath, localePath } from '@/lib/i18n/routing';
import type { ReactNode } from 'react';
import { PageContainer, SiteFooter, SiteLogo, type FooterLink } from './page-primitives';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/lib/i18n/config';
import { getCatalog, getCourse, getPage } from '@/lib/content/source';
import { author, site } from '@/lib/site-config';
import { HomeLanguageSwitcher, LanguageSwitcher } from './language-switcher';
import { AuthorBrandIcon } from '../author/author-actions';
import { AuthorDialog } from '../author/author-card';
import { SiteHeader } from './site-header';
export function SiteBar({ locale, homeLabel, navLabel, children }: {
  locale: Locale; homeLabel: string; navLabel: string; children?: ReactNode;
}) {
  return <header className="sticky top-0 z-40 h-(--zinc-header) shrink-0 border-b border-border bg-background backdrop-blur-[8px] group-data-[variant=open]/site:border-b-0 group-data-[variant=reading]/site:static"><PageContainer className="flex h-full items-center gap-7 max-[721px]:gap-4 group-data-[variant=open]/site:left-0 group-data-[variant=open]/site:w-full group-data-[variant=reading]/site:left-0 group-data-[variant=reading]/site:w-full">
    <SiteLogo href={localePath(locale)} aria-label={`${site.name} · ${homeLabel}`} className="justify-start [&_[data-slot=brand-mark]]:size-[35.2px]" />
    <nav className="ml-auto flex shrink-0 items-center gap-2.5 text-caption text-muted-foreground" aria-label={navLabel}>{children}</nav>
  </PageContainer></header>;
}
export async function HomeHeader({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'Home' });
  const ui = await getTranslations({ locale, namespace: 'Ui' });
  const vocabulary = await getTranslations({ locale, namespace: 'Vocabulary' });
  const animationVocabulary = await getTranslations({ locale, namespace: 'AnimationVocabulary' });
  const programmingVocabulary = await getTranslations({ locale, namespace: 'ProgrammingVocabulary' });
  const catalog = getCatalog();
  const courses = [
    ...catalog.courses.filter(course => course.locale === locale)
      .map(({ slug, title }) => ({ path: courseRootPath(locale, slug), title })),
    ...catalog.documents.filter(doc => doc.locale === locale && doc.data.kind === 'page')
      .map(({ url, data }) => ({ path: url, title: data.title })),
  ];
  return <SiteHeader locale={locale} courses={courses}
    labels={{ home: ui('home'), navigation: t('navLabel'), dictionaries: t('dictionaries'), vocabulary: { design: vocabulary('title'), animation: animationVocabulary('title'), programming: programmingVocabulary('title') } }}>
    <AuthorDialog />
    <LanguageSwitcher locale={locale} translations={catalog.translations} />
  </SiteHeader>;
}

export async function HomeFooter({ locale }: { locale: Locale }) {
  const [t, ui] = await Promise.all([
    getTranslations({ locale, namespace: 'Home' }),
    getTranslations({ locale, namespace: 'Ui' }),
  ]);
  const blog = getCourse(locale, blogSlug);
  const changelog = getPage(locale, changelogSlug);
  const links: FooterLink[] = [
    { href: localePath(locale), label: t('coursesView') },
    { href: localePath(locale, dictionaryRoot), label: t('dictionaries') },
    ...(blog ? [{ href: homePath(locale, 'resources'), label: blog.title }] : []),
    ...(changelog ? [{ href: changelog.url, label: changelog.data.title }] : []),
    { href: localePath(locale, '/about'), label: ui('about') },
    { href: author.projectUrl, label: 'GitHub', external: true, icon: <AuthorBrandIcon brand="github" className="size-4" /> },
  ];
  return <SiteFooter
    homeHref={localePath(locale)}
    homeLabel={`${site.name} · ${ui('home')}`}
    navLabel={t('footerNav')}
    links={links}
    meta={t('footerMeta')}
    newTabLabel={ui('opensInNewTab')}
    tools={<HomeLanguageSwitcher locale={locale} />}
  />;
}
