'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { MinusIcon } from '@phosphor-icons/react/dist/ssr/Minus';
import { PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';
import { Button } from '@/components/ui/button';
import { author } from '@/lib/site-config';
import { cn } from '@/lib/utils';
import { BlogFollowActions } from './author-actions';
import { AuthorCard, AuthorDialog } from './author-card';

const frame = 'rounded-[2px] border border-brand bg-background text-brand shadow-[3px_3px_0_var(--color-window-shadow)]';

function Signature() {
  return <>
    <Image src={author.avatar} alt="" width={32} height={32} sizes="2rem" className="author-window-avatar size-8 shrink-0 object-cover" />
    <span className="font-pixel text-xl leading-none text-brand" lang="en">{author.name}</span>
  </>;
}

function FollowButton({ variant }: { variant: 'byline' | 'rail' | 'compact' }) {
  const t = useTranslations('Author');
  const label = t('followAuthor', { name: author.name });
  const className = cn('author-window-action gap-1 text-xs', variant === 'byline' ? 'ml-1' : 'author-window-primary',
    variant === 'rail' && 'h-10 w-full text-caption');
  const content = <><PlusIcon aria-hidden size={14} weight="bold" />{variant === 'rail' ? label : t('follow')}</>;
  return <>
    <AuthorDialog>
      <Button variant="plain" size="sm" className={cn(className, '[@media(scripting:none)]:hidden')} aria-label={label}>{content}</Button>
    </AuthorDialog>
    <noscript><Button asChild variant="plain" size="sm" className={className}><a href="#blog-follow" aria-label={label}>{content}</a></Button></noscript>
  </>;
}

export function BlogByline() {
  const t = useTranslations('Author');
  return <div data-slot="blog-byline" className="mb-5 flex items-center gap-2 text-xs text-muted-foreground @[64rem]/lesson:hidden">
    <Signature />
    <span>{t('articleRole')}</span>
    <FollowButton variant="byline" />
  </div>;
}

export function BlogAuthorFooter() {
  const t = useTranslations('Author');
  return <footer id="blog-follow" data-slot="blog-author-footer" className={cn(frame, 'mx-auto mt-10 max-w-[29rem]')}>
    <div className="author-window-bar blog-follow-bar">
      <div className="mac-window-heading author-window-title"><span>{t('followAuthor', { name: author.name })}</span></div>
    </div>
    <AuthorCard blog />
  </footer>;
}

export function BlogAuthorRail() {
  const t = useTranslations('Author');
  const card = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [minimized, setMinimized] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const root = card.current?.closest('[data-slot="lesson-region"]');
    const footer = root?.querySelector('[data-slot="blog-author-footer"]');
    if (!root || !footer) return;
    const observer = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting), { root });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  function toggleCard() {
    setMinimized(value => !value);
    requestAnimationFrame(() => toggle.current?.focus({ preventScroll: true }));
  }

  return <aside ref={card} data-slot="blog-author-rail" aria-label={t('articleRole')} hidden={atFooter}
    className={cn(frame, 'sticky top-4 mt-9 group-data-[note-visible]/rail:mt-4')}>
    {!minimized && <div className="group-data-[note-visible]/rail:hidden">
      <div className="author-window-bar">
        <div className="mac-window-heading author-window-title"><span>{t('articleRole')}</span></div>
        <Button ref={toggle} variant="plain" size="icon" className="author-window-close [@media(scripting:none)]:hidden"
          aria-label={t('collapseCard')} title={t('collapseCard')} onClick={toggleCard}>
          <span aria-hidden><MinusIcon size={14} weight="bold" /></span>
        </Button>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-3">
          <Image src={author.avatar} alt="" width={48} height={48} sizes="3rem" className="author-window-avatar size-12 object-cover" />
          <div>
            <div className="font-pixel text-2xl leading-heading" lang="en">{author.name}</div>
            <a href={author.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-xs text-muted-foreground hover:text-brand hover:underline">
              {t('website')}<ArrowUpRightIcon aria-hidden size={14} />
            </a>
          </div>
        </div>
        <p className="my-3 text-caption leading-body text-muted-foreground">{t('intro')}</p>
        <FollowButton variant="rail" />
        <BlogFollowActions rail />
      </div>
    </div>}
    <div className={cn('items-center justify-between gap-2 p-2', minimized ? 'flex' : 'hidden group-data-[note-visible]/rail:flex')}>
      {minimized && <Button ref={toggle} variant="plain" size="reset" className="gap-2 hover:bg-brand-soft group-data-[note-visible]/rail:hidden" onClick={toggleCard}
        aria-label={t('expandCard')} title={t('expandCard')}><Signature /></Button>}
      <AuthorDialog>
        <Button variant="plain" size="reset" className="hidden gap-2 hover:bg-brand-soft group-data-[note-visible]/rail:inline-flex"
          aria-label={t('label')} title={t('label')}><Signature /></Button>
      </AuthorDialog>
      <FollowButton variant="compact" />
    </div>
  </aside>;
}
