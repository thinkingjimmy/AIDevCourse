import type { ComponentProps } from 'react';
import { AuthorDialog } from '@/components/author/author-card';
import { HeroPrimaryAction, SiteLogo } from '@/components/layout/page-primitives';
import type { Locale } from '@/lib/i18n/config';
import { homePath, type GalleryView } from '@/lib/i18n/routing';
import { site } from '@/lib/site-config';
import { HomeDeviceStage } from '../device-stage';

export type GalleryHeroContent = {
  startUrl: string;
  labels: {
    title: string;
    home: string;
    start: string;
    switchView: string;
    views: Record<GalleryView, string>;
    switchTo: Record<GalleryView, { previous: string; next: string }>;
  };
};

type StageEvents = Pick<ComponentProps<typeof HomeDeviceStage>, 'title' | 'status' | 'onSwitch' | 'onKeyDown'>;

export function GalleryHero({ locale, view, labels, startUrl, ...stage }: GalleryHeroContent & StageEvents & {
  locale: Locale;
  view: GalleryView;
}) {
  const courses = homePath(locale, 'courses');
  const Title = view === 'dictionaries' ? 'p' : 'h1';
  return <header data-slot="home-hero" className="gallery-hero">
    <div className="gallery-copy">
      <div className="gallery-heading">
        <SiteLogo href={courses} aria-label={`${site.name} · ${labels.home}`} className="site-header-logo" />
        <Title className="gallery-title">{labels.title}</Title>
      </div>
      <div className="gallery-actions">
        <HeroPrimaryAction href={startUrl} className="max-[721px]:w-auto">{labels.start}</HeroPrimaryAction>
        <AuthorDialog variant="text" />
      </div>
    </div>
    <HomeDeviceStage {...stage} view={view} locale={locale} labels={labels} />
  </header>;
}
