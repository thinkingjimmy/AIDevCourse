'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { HouseIcon } from '@phosphor-icons/react/dist/ssr/House';
import { ListIcon } from '@phosphor-icons/react/dist/ssr/List';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { MedalIcon } from '@phosphor-icons/react/dist/ssr/Medal';
import { HandWavingIcon } from '@phosphor-icons/react/dist/ssr/HandWaving';
import { AchievementGallery } from '@/components/progress/achievement-gallery';
import { useAchievements } from '@/components/progress/achievement-provider';
import type { Locale } from '@/lib/i18n/config';
import { homePath } from '@/lib/i18n/routing';
import { author } from '@/lib/site-config';
import { AuthorDialog } from '@/components/author/author-card';
import { useSidebar } from '@/components/navigation/sidebar';
import { useHomeDestination } from '@/components/layout/site-frame';

export function ReadingMobileNavigation({ locale, title, triggerLabel = title, nativeMenuId, children }: {
  locale: Locale; title: string; triggerLabel?: string; nativeMenuId?: string; children: ReactNode;
}) {
  const ui = useTranslations('Ui');
  const course = useTranslations('Course');
  const authorText = useTranslations('Author');
  const { openMobile, mobileDialogId, setOpenMobile } = useSidebar();
  const { ready } = useAchievements();
  const homeView = useHomeDestination();
  const contents = <><ListIcon size={22} aria-hidden /><span>{course('contentsTab')}</span></>;
  const nativePanel = <div data-slot="mobile-native-panel" className="mobile-navigation-panel fixed inset-x-3 bottom-[calc(6rem+env(safe-area-inset-bottom))] mx-auto max-h-[70dvh] max-w-160 overflow-y-auto overscroll-contain py-3">
    <p className="m-0 px-6 pt-2 pb-3 text-lg font-semibold">{title}</p>
    {children}
  </div>;
  return <nav data-slot="mobile-course-navigation" aria-label={ui('navigation')}
    className="mobile-course-navigation">
    <Link href={homePath(locale, homeView)} className="mobile-navigation-item" aria-label={ui('home')}>
      <HouseIcon size={22} aria-hidden /><span>{ui('home')}</span>
    </Link>
    <button type="button" data-slot="mobile-sidebar-trigger" data-section="contents" className="mobile-navigation-item [@media(scripting:none)]:hidden"
      aria-label={triggerLabel} aria-expanded={openMobile} aria-controls={mobileDialogId} aria-haspopup="dialog"
      onClick={(event) => { event.currentTarget.focus(); setOpenMobile(true); }}>
      {contents}
    </button>
    <noscript>{nativeMenuId ? (
      // Following a term fragment also dismisses the directory without JavaScript.
      <div id={nativeMenuId} data-slot="mobile-native-menu" tabIndex={-1} className="group/native min-w-0">
        <a id={`${nativeMenuId}-toggle`} href={`#${nativeMenuId}`} aria-label={triggerLabel} data-section="contents" className="mobile-navigation-item group-target/native:hidden">{contents}</a>
        <a href={`#${nativeMenuId}-toggle`} data-section="contents" className="mobile-navigation-item hidden group-target/native:flex">
          <XIcon size={22} aria-hidden /><span>{ui('close')}</span>
        </a>
        <div className="hidden group-target/native:contents">{nativePanel}</div>
      </div>
    ) : <details data-slot="mobile-native-menu" className="min-w-0">
      <summary role="button" aria-label={triggerLabel} className="mobile-navigation-item list-none [&::-webkit-details-marker]:hidden">{contents}</summary>
      {nativePanel}
    </details>}</noscript>
    <AchievementGallery>
      <button type="button" data-slot="mobile-achievements-trigger" disabled={!ready}
        className="mobile-navigation-item" aria-label={course('achievementsTitle')} title={ready ? undefined : ui('noJs')}>
        <MedalIcon size={22} aria-hidden /><span>{course('achievementsTab')}</span>
      </button>
    </AchievementGallery>
    <AuthorDialog>
      <button type="button" data-slot="mobile-author-trigger" className="mobile-navigation-item [@media(scripting:none)]:hidden" aria-label={authorText('label')}>
        <HandWavingIcon size={22} aria-hidden /><span>{ui('aboutTab')}</span>
      </button>
    </AuthorDialog>
    <noscript><a href={author.websiteUrl} target="_blank" rel="noopener noreferrer" aria-label={authorText('website')} className="mobile-navigation-item">
      <HandWavingIcon size={22} aria-hidden /><span>{ui('aboutTab')}</span>
    </a></noscript>
  </nav>;
}
