import { getCatalog } from '@/lib/content/source';
import { EnglishTools } from '@/components/layout/english-tools';
import { SiteShell, SiteFooter } from '@/components/layout/page-primitives';
import { SiteBar } from '@/components/layout/home-header';
import { MissingPage } from '@/components/layout/missing-page';
import { AuthorBrandIcon } from '@/components/author/author-actions';
import { lessonIndex } from '@/components/search/lessons';
import { dictionaryRoot } from '@/lib/i18n/routing';
import { author, site } from '@/lib/site-config';
import en from '@/messages/en.json';
import '@/styles/globals.css';
export default function GlobalNotFound() {
  const catalog = getCatalog();
  // Translation extensions can add root attributes before React hydrates.
  return <html lang="en" className="light" suppressHydrationWarning><body>
    <a href="#main-content" className="fixed -top-[100px] left-4 z-[100] bg-foreground px-[18px] py-3 text-white focus:top-3">{en.Ui.skip}</a>
    <SiteShell>
      <SiteBar locale="en" homeLabel={en.Ui.home} navLabel={en.Home.navLabel}>
        <EnglishTools version={catalog.version} translations={catalog.translations} lessons={lessonIndex(catalog, 'en')} />
      </SiteBar>
      <MissingPage locale="en" />
      <SiteFooter
        homeHref="/"
        homeLabel={`${site.name} · ${en.Ui.home}`}
        navLabel={en.Home.footerNav}
        links={[
          { href: '/', label: en.Home.coursesView },
          { href: dictionaryRoot, label: en.Home.dictionaries },
          { href: '/about', label: en.Ui.about },
          { href: author.projectUrl, label: 'GitHub', external: true, icon: <AuthorBrandIcon brand="github" className="size-4" /> },
        ]}
        meta={en.Home.footerMeta}
        newTabLabel={en.Ui.opensInNewTab}
      />
    </SiteShell>
  </body></html>;
}
