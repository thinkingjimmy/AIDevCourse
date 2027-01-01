'use client';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import * as Tooltip from 'radix-ui/tooltip';
import { SidebarResizeHandle } from '@/components/navigation/sidebar-resize-handle';
import { blogSidebarWidth } from '@/components/navigation/sidebar-width';
import { cn } from '@/lib/utils';
import { useActiveHeading } from './use-active-heading';

const markerWidths = [52, 40, 28, 20, 12];

function BlogOutline({ children, hasNotes }: { children: ReactNode; hasNotes: boolean }) {
  const aside = useRef<HTMLElement>(null);
  const [resizing, setResizing] = useState(false);
  const width = useSyncExternalStore(blogSidebarWidth.subscribe, blogSidebarWidth.read, () => null);
  return <aside ref={aside} data-slot="lesson-aside" data-resizable data-resizing={resizing || undefined}
    style={width === null ? undefined : { width }}
    className={cn(
      '@container/toc relative z-20 my-2 ml-2 hidden w-16 max-w-[45vw] shrink-0 flex-col justify-center pr-1 min-[961px]:flex',
      hasNotes ? '@[83rem]/reader:w-56' : '@[79rem]/reader:w-56',
      'data-[resizing]:select-none data-[resizing]:[&_nav]:pointer-events-none',
    )}>
    {children}
    <SidebarResizeHandle variant="outline" containerRef={aside} resizing={resizing} setResizing={setResizing} setWidth={blogSidebarWidth.write} />
  </aside>;
}

export function LessonToc({ items, label, hasNotes = false, resizable = false }: {
  items: { title: ReactNode; url: string; depth?: number }[]; label: string; hasNotes?: boolean; resizable?: boolean;
}) {
  const nav = useRef<HTMLElement>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const urls = useMemo(() => items.map(item => item.url), [items]);
  const { activeUrl, setActiveUrl } = useActiveHeading(urls);
  const hasSubsections = items.some(item => item.depth === 3);

  useEffect(() => {
    function revealCurrent(preferred?: Element | null) {
      if (!nav.current?.getClientRects().length) {
        setPreviewIndex(null);
        return;
      }
      if (getComputedStyle(nav.current).getPropertyValue('--toc-expanded').trim() === '1') setPreviewIndex(null);
      const link = preferred ?? nav.current.querySelector('[aria-current="location"]');
      const scroller = nav.current;
      if (!link?.getClientRects().length || !scroller || scroller.scrollHeight <= scroller.clientHeight) return;
      const item = link.getBoundingClientRect();
      const rail = scroller.getBoundingClientRect();
      if (item.top < rail.top) scroller.scrollTop += item.top - rail.top - 12;
      else if (item.bottom > rail.bottom) scroller.scrollTop += item.bottom - rail.bottom + 12;
    }
    const frame = window.requestAnimationFrame(() => revealCurrent());
    const observer = new ResizeObserver(() => revealCurrent(nav.current?.querySelector(':focus-visible')));
    if (nav.current) observer.observe(nav.current);
    return () => { window.cancelAnimationFrame(frame); observer.disconnect(); };
  }, [activeUrl]);

  const outline = (
    <Tooltip.Provider delayDuration={0} skipDelayDuration={0} disableHoverableContent>
      <nav ref={nav} data-slot="lesson-toc" aria-label={label}
        className="pointer-events-auto min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain py-1 pl-1 [--toc-expanded:0] [--scrollbar-size:8px] @[10rem]/toc:[--toc-expanded:1]">
        {items.map((item, index) => {
          const subsection = item.depth === 3;
          const distance = previewIndex === null ? 4 : Math.min(Math.abs(index - previewIndex), 4);
          const markerWidth = subsection && previewIndex === null ? 8 : markerWidths[distance];
          return <Tooltip.Root key={item.url} open={previewIndex === index}
            onOpenChange={open => {
              if (open && nav.current && getComputedStyle(nav.current).getPropertyValue('--toc-expanded').trim() === '1') return;
              setPreviewIndex(current => open ? index : current === index ? null : current);
            }}>
            <Tooltip.Trigger asChild>
              <a href={item.url} aria-current={activeUrl === item.url ? 'location' : undefined}
                className={cn(
                  'group flex h-5 w-[52px] items-center text-sm leading-copy font-normal text-muted-foreground no-underline hover:text-brand focus-visible:-outline-offset-2 focus-visible:outline-brand aria-[current=location]:font-medium aria-[current=location]:text-brand',
                  '@[10rem]/toc:h-auto @[10rem]/toc:w-full @[10rem]/toc:py-1 @[10rem]/toc:pr-3',
                  hasSubsections && !subsection && '@[10rem]/toc:font-semibold @[10rem]/toc:not-first:mt-2',
                  subsection && '@[10rem]/toc:border-l-2 @[10rem]/toc:border-line-soft @[10rem]/toc:aria-[current=location]:border-brand @[10rem]/toc:pl-3.5 @[10rem]/toc:text-caption/snug @[10rem]/toc:text-pretty',
                )}
                onClick={event => { if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) setActiveUrl(item.url); }}>
                <span data-slot="lesson-toc-marker" aria-hidden className={cn('pointer-events-none block h-[3px] w-[52px] origin-left shrink-0 bg-brand/60 transition-transform duration-150 ease-out motion-reduce:transition-none @[10rem]/toc:hidden',
                  previewIndex === index && 'bg-brand/80', activeUrl === item.url && 'bg-brand')}
                  style={{ transform: `scaleX(${markerWidth / 52})` }} />
                <span data-slot="lesson-toc-label" className="sr-only @[10rem]/toc:not-sr-only @[10rem]/toc:block @[10rem]/toc:min-w-0 @[10rem]/toc:wrap-anywhere">{item.title}</span>
              </a>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content data-slot="lesson-toc-title" side="right" sideOffset={12} collisionPadding={16} hideWhenDetached
                className="quote-frame not-prose z-40 max-w-[min(20rem,calc(100vw-2rem))] px-3 py-2 text-sm leading-copy font-normal text-brand wrap-anywhere">
                {item.title}
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>;
        })}
      </nav>
    </Tooltip.Provider>
  );
  if (resizable) return <BlogOutline hasNotes={hasNotes}>{outline}</BlogOutline>;
  return <aside data-slot="lesson-aside" className={cn(
    '@container/toc pointer-events-none absolute inset-y-2 left-2 z-20 hidden w-16 flex-col justify-center min-[961px]:flex',
    // The reader width includes the article's 5rem left gutter and 2rem right padding.
    hasNotes ? '@[102rem]/reader:w-56' : '@[79rem]/reader:w-56',
  )}>{outline}</aside>;
}
