'use client';
import { startTransition, useCallback, useEffect, useLayoutEffect, useMemo, useOptimistic, useRef, useState, type ComponentProps, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr/ArrowLeft';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { BlogArticleLink, DiskLink, opticalDiscArtwork, type BlogArticle, type GalleryItem } from './disk';
import type { Locale } from '@/lib/i18n/config';
import { dictionaryRoot, homePath, stripLocale, type GalleryView, type HomeView } from '@/lib/i18n/routing';
import { canAnimateNavigation, useCourseTransition } from './course-transition';
import { adjacentView, orbitDevices, type HomeOrbit, type SwitchDirection } from './device-stage';
import { CourseCategories, categoryHeadingId } from './catalog/categories';
import { GalleryHero, type GalleryHeroContent } from './catalog/gallery-hero';

export type GalleryLabels = {
  opening: Record<HomeView, string>;
  previous: string; next: string; pagination: string;
  macGroups: { beginner: string; intermediate: string };
  emptyResources: string;
};
type GallerySwitch = { from: GalleryView; to: GalleryView; direction: SwitchDirection; fromPage: number };
type MediaLinkEvents = Pick<ComponentProps<'a'>, 'onClick' | 'onPointerEnter' | 'onPointerLeave' | 'onFocus' | 'onBlur'>;
const pageSize = 12;
const beginnerOrder = new Map(['ai-coding', 'llm-101', 'deepseek-101', 'design-101', 'motion-101'].map((id, index) => [id, index]));
const isBeginner = (item: GalleryItem) => item.group === 'beginner' || item.group === 'introduction';
const beginnerRank = (id: string) => beginnerOrder.get(id) ?? beginnerOrder.size;

export function HomeGallery({ items, blog, dictionaries, locale, labels, hero, children }: {
  items: GalleryItem[];
  blog?: { title: string; articles: BlogArticle[] };
  locale: Locale;
  labels: GalleryLabels; hero: GalleryHeroContent; dictionaries: ReactNode; children?: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const masthead = useRef<HTMLDivElement>(null);
  const courseCatalog = useRef<HTMLDivElement>(null);
  const orbit = useRef<HomeOrbit>(undefined);
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const [selected, setSelected] = useState<{ view: HomeView; title: string; opening: string }>();
  const [switching, setSwitching] = useState<GallerySwitch>();
  const { phase, openDisk } = useCourseTransition();
  const routeView: GalleryView = stripLocale(pathname) === dictionaryRoot ? 'dictionaries'
    : search.get('view') === 'resources' ? 'resources' : 'courses';
  const [destination, preview] = useOptimistic(routeView);
  const view = switching?.to ?? destination;
  const coursesActive = view === 'courses';
  const resourcesActive = view === 'resources';
  const dictionariesActive = view === 'dictionaries';
  const showCourses = coursesActive || switching?.from === 'courses';
  const showResources = resourcesActive || switching?.from === 'resources';
  const showDictionaries = dictionariesActive || switching?.from === 'dictionaries';
  const compactBlog = blog && blog.articles.length > 0 && blog.articles.length <= 2;
  const pageValues = search.getAll('page');
  const requestedPage = pageValues.length === 1 ? Number(pageValues[0]) : 1;
  const page = Number.isSafeInteger(requestedPage) ? Math.max(1, requestedPage) : 1;
  const orderedMacItems = useMemo(() => [
    ...items.filter(isBeginner).sort((a, b) => beginnerRank(a.id) - beginnerRank(b.id)),
    ...items.filter(item => !isBeginner(item)),
  ], [items]);
  const pages = Math.max(1, Math.ceil(orderedMacItems.length / pageSize));
  const coursePage = Math.min(pages, switching?.from === 'courses' ? switching.fromPage : switching ? 1 : page);
  const courseGroups = useMemo(() => {
    const visibleMacItems = orderedMacItems.slice((coursePage - 1) * pageSize, coursePage * pageSize);
    return [
      { id: 'beginner', title: labels.macGroups.beginner, cards: visibleMacItems.filter(isBeginner) },
      { id: 'intermediate', title: labels.macGroups.intermediate, cards: visibleMacItems.filter(item => !isBeginner(item)) },
    ].filter(group => group.cards.length);
  }, [orderedMacItems, coursePage, labels.macGroups]);

  useLayoutEffect(() => {
    const element = masthead.current;
    if (!element) return;
    const updateHeight = () => document.documentElement.style.setProperty('--home-masthead-height', `${Math.ceil(element.getBoundingClientRect().height)}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--home-masthead-height');
    };
  }, []);

  const finishSwitch = useCallback(() => {
    orbit.current?.animations.forEach(animation => animation.finish());
    setSwitching(undefined);
  }, []);
  useLayoutEffect(() => {
    if (!switching) {
      // Keep the final frames in place until React hides the outgoing deck.
      orbit.current?.animations.forEach(animation => animation.cancel());
      orbit.current = undefined;
      return;
    }
    if (!root.current) return;
    const active = orbitDevices(root.current, switching.from, switching.to, switching.direction, orbit.current);
    orbit.current = active;
    void active.animations[0].finished.then(() => {
      if (orbit.current === active) finishSwitch();
    }, () => {});
  }, [switching, finishSwitch]);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reduce = () => { if (motion.matches) finishSwitch(); };
    motion.addEventListener('change', reduce);
    window.addEventListener('popstate', finishSwitch);
    return () => {
      motion.removeEventListener('change', reduce);
      window.removeEventListener('popstate', finishSwitch);
      orbit.current?.animations.forEach(animation => animation.cancel());
    };
  }, [finishSwitch]);

  const pageUrl = (target: GalleryView, number = 1) => homePath(locale, target, number);
  const switchView = (target: GalleryView, direction: SwitchDirection, animate: boolean) => {
    if (phase !== 'idle' || root.current?.inert) return;
    setSelected(undefined);
    if (animate) setSwitching({ from: view, to: target, direction, fromPage: switching ? 1 : page });
    else finishSwitch();
    startTransition(() => {
      preview(target);
      router.push(pageUrl(target), { scroll: false });
    });
  };
  const handleSwitch = (event: MouseEvent<HTMLAnchorElement>, target: GalleryView, direction: SwitchDirection) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const animate = canAnimateNavigation(event, { requireViewTransition: false });
    event.preventDefault();
    switchView(target, direction, animate);
  };
  const handleDirectionKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (event.repeat) return;
    const direction = event.key === 'ArrowLeft' ? -1 : 1;
    event.currentTarget.querySelector<HTMLElement>(`[data-direction="${direction < 0 ? 'previous' : 'next'}"]`)?.focus();
    switchView(adjacentView(view, direction), direction, false);
  };
  const mediaLinkEvents = ({ title, url }: Pick<GalleryItem, 'title' | 'url'>, section: HomeView, opening: string): MediaLinkEvents => {
    const selection = { view: section, title, opening };
    return {
      onClick: event => {
        const home = root.current;
        if (!home || !canAnimateNavigation(event, { requireViewTransition: section === 'courses' })) return;
        event.preventDefault();
        finishSwitch();
        setSelected(selection);
        void openDisk({ home, source: event.currentTarget, url }, opening);
      },
      onPointerEnter: event => { if (event.pointerType === 'mouse' && phase === 'idle') setSelected(selection); },
      onPointerLeave: () => { if (phase === 'idle') setSelected(undefined); },
      onFocus: event => {
        if (phase !== 'idle') return;
        setSelected(selection);
        if (event.currentTarget.matches(':focus-visible')) {
          const obscured = event.currentTarget.getBoundingClientRect().top < (masthead.current?.getBoundingClientRect().bottom ?? 0) + 12;
          event.currentTarget.scrollIntoView({ block: obscured ? 'start' : 'nearest', behavior: 'instant' });
        }
      },
      onBlur: () => { if (phase === 'idle') setSelected(undefined); },
    };
  };

  return <div ref={root} className="home-gallery" data-disk-phase={phase} data-home-view={view} data-home-switching={switching ? '' : undefined}>
    {showResources && Boolean(blog?.articles.length) && <link rel="preload" as="image" href={opticalDiscArtwork} type="image/avif" fetchPriority="low" />}
    <div ref={masthead} className="gallery-masthead">
      <GalleryHero {...hero} locale={locale} view={view} title={selected?.view === view ? selected.title : undefined}
        status={phase === 'idle' ? undefined : selected?.opening} onSwitch={handleSwitch} onKeyDown={handleDirectionKey} />
      {coursesActive && courseGroups.length > 0 && <CourseCategories key={coursePage} groups={courseGroups}
        label={hero.labels.views.courses} catalog={courseCatalog} collectionEnabled={!switching && phase === 'idle'} />}
    </div>
    <span className="sr-only" role="status">{hero.labels.views[view]}</span>
    <main id="main-content" tabIndex={-1} className="home-courses" aria-labelledby={dictionariesActive ? 'dictionary-catalog-title' : undefined}>
      <div id="catalog" className="disk-catalog">
        <div ref={courseCatalog} className="disk-group" data-gallery-view="courses"
          hidden={!showCourses} inert={!coursesActive}>
          {showCourses && <>
            {children}
            {courseGroups.map(({ id, title, cards }) =>
              <section key={id} aria-labelledby={categoryHeadingId(id)}>
                <h2 id={categoryHeadingId(id)} className="disk-group-title" tabIndex={-1}>{title}</h2>
                <div data-slot="course-grid" className="disk-grid">
                  {cards.map(item => <DiskLink key={item.id} item={item}
                    {...mediaLinkEvents(item, 'courses', labels.opening.courses)} />)}
                </div>
              </section>,
            )}
            {pages > 1 && <nav className="disk-pagination" aria-label={labels.pagination}>
              {coursePage > 1 ? <Link href={pageUrl('courses', coursePage - 1)} aria-label={labels.previous} scroll={false}><ArrowLeftIcon size={16} aria-hidden /></Link> : <span aria-hidden><ArrowLeftIcon size={16} /></span>}
              <span aria-live="polite">{String(coursePage).padStart(2, '0')} / {String(pages).padStart(2, '0')}</span>
              {coursePage < pages ? <Link href={pageUrl('courses', coursePage + 1)} aria-label={labels.next} scroll={false}><ArrowRightIcon size={16} aria-hidden /></Link> : <span aria-hidden><ArrowRightIcon size={16} /></span>}
            </nav>}
          </>}
        </div>
        <div className="disk-group" data-gallery-view="resources"
          hidden={!showResources} inert={!resourcesActive}>
          {showResources && <section className="home-blog" aria-labelledby="home-blog-title" data-compact={compactBlog ? '' : undefined}>
            <h2 id="home-blog-title" className="disk-group-title">{blog?.title ?? hero.labels.views.resources}</h2>
            {blog && blog.articles.length > 0 ?
              <ol className="gallery-media-grid" data-slot="blog-grid" role="list">
                {blog.articles.map(article => <li key={article.id}>
                  <BlogArticleLink article={article} {...mediaLinkEvents(article, 'resources', labels.opening.resources)} />
                </li>)}
              </ol>
              : <p className="text-sm text-muted-foreground">{labels.emptyResources}</p>}
          </section>}
        </div>
        <div className="disk-group" data-gallery-view="dictionaries" hidden={!showDictionaries} inert={!dictionariesActive}>
          {showDictionaries && <>
            <h1 id="dictionary-catalog-title" className="disk-group-title">{hero.labels.views.dictionaries}</h1>
            {dictionaries}
          </>}
        </div>
      </div>
    </main>
  </div>;
}
