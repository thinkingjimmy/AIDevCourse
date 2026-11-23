'use client';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr/ArrowLeft';
import { SiteLogo } from './page-primitives';
import { useHomeDestination } from './site-frame';
import type { Locale } from '@/lib/i18n/config';
import { canonicalPath, dictionaryRoot, homePath, localePath, stripLocale } from '@/lib/i18n/routing';
import { vocabularyForPath, type VocabularyKind } from '@/lib/vocabulary/collections';
import { site } from '@/lib/site-config';
import { canAnimateNavigation, useCourseTransition } from '@/components/home/course-transition';
import { macintoshArtwork } from '@/components/home/macintosh';
import { playStationArtwork } from '@/components/home/device-stage';

export function SiteHeader({ locale, courses, labels, children }: {
  locale: Locale; courses: { path: string; title: string }[];
  labels: { home: string; navigation: string; dictionaries: string; vocabulary: Record<VocabularyKind, string> }; children: ReactNode;
}) {
  const path = canonicalPath(usePathname());
  const { phase, returnHome } = useCourseTransition();
  const course = courses.find(item => path === item.path || path.startsWith(`${item.path}/`));
  const vocabulary = vocabularyForPath(stripLocale(path));
  const view = useHomeDestination();
  const destination = homePath(locale, view);
  const prepareHome = () => {
    if (course || vocabulary) preload(view === 'resources' ? playStationArtwork : macintoshArtwork, { as: 'image' });
  };
  // Prepare the return route after the current camera has finished capturing and moving.
  const prefetchHome = vocabulary ? false : course ? phase === 'idle' : undefined;
  const logo = <SiteLogo href={destination} prefetch={prefetchHome} aria-label={`${site.name} · ${labels.home}`} className="site-header-logo"
    onPointerEnter={prepareHome} onPointerDown={prepareHome} onFocus={prepareHome}
    onClick={event => {
      if ((!course && !vocabulary) || !canAnimateNavigation(event)) return;
      event.preventDefault();
      void returnHome({ source: event.currentTarget, url: destination, view });
    }} />;
  return <header data-slot="site-header" data-course={course ? '' : undefined} data-vocabulary={vocabulary ? '' : undefined} className="site-header">
    <div className="site-header-inner">
      {logo}
      {vocabulary && <Link href={localePath(locale, dictionaryRoot)} className="dictionary-back-link" aria-label={labels.dictionaries}>
        <ArrowLeftIcon size={16} aria-hidden /><span>{labels.dictionaries}</span>
      </Link>}
      {(course || vocabulary) && <div className="mac-window-heading"><span>{course?.title ?? (vocabulary && labels.vocabulary[vocabulary.id])}</span></div>}
      <nav className="site-header-tools" aria-label={labels.navigation}>{children}</nav>
    </div>
  </header>;
}
