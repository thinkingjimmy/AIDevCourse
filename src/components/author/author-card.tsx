'use client';
import Image from 'next/image';
import type { ReactElement, ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { GlobeIcon } from '@phosphor-icons/react/dist/ssr/Globe';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { useHomeDestination } from '@/components/layout/site-frame';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/overlays/dialog';
import { author } from '@/lib/site-config';
import { cn } from '@/lib/utils';
import { AuthorAction, AuthorBrandIcon, AuthorSupportActions, BlogFollowActions } from './author-actions';
import { WechatQrImage, WechatQrLink } from './wechat-qr';

function AuthorIdentity({ children, blog }: { children: ReactNode; blog: boolean }) {
  const t = useTranslations('Author');
  return <div data-slot="author-identity" className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3 @[18rem]/author:grid-cols-[3rem_minmax(0,1fr)_auto]">
    <Image src={author.avatar} alt="" width={48} height={48} sizes="3rem" className="author-window-avatar size-12 shrink-0 object-cover" />
    <div className="min-w-0">
      <p className="m-0 font-pixel text-2xl leading-heading text-brand">{author.name}</p>
      <p className="author-window-muted m-0 mt-1 text-xs leading-body">{t(blog ? 'articleRole' : 'role')}</p>
    </div>
    <div className="col-span-2 min-w-0 @[18rem]/author:col-span-1">{children}</div>
  </div>;
}

export function AuthorWechat({ className, compact = false }: { className?: string; compact?: boolean }) {
  const t = useTranslations('Author');
  return <WechatQrLink data-slot="author-wechat" aria-label={t('openWechatQr')} title={t('openWechatQr')}
    className={cn('author-window-wechat flex min-w-0 cursor-zoom-in flex-col items-center gap-3 p-3 text-center focus-visible:outline-brand',
      compact ? '@[15rem]/author:flex-row @[15rem]/author:text-left' : '@[19.5rem]/author:flex-row @[19.5rem]/author:text-left', className)}>
    <WechatQrImage alt={t('wechatQrAlt')} className={compact ? 'size-24 @[18rem]/author:size-28' : undefined} />
    <div className="min-w-0">
      <p className={cn('m-0 mb-1 flex items-center justify-center gap-1 text-xs leading-copy font-medium text-balance', compact ? '@[15rem]/author:justify-start' : '@[19.5rem]/author:justify-start')}>
        <AuthorBrandIcon brand="wechat" className="size-4" />{t(compact ? 'wechatChannel' : 'wechatTitle')}
      </p>
      <p className="m-0 text-xs leading-body text-reading">{compact ? t('scanToFollow', { name: author.name }) : t('wechatPrompt')}<br />{t('wechatNote')}</p>
    </div>
  </WechatQrLink>;
}

export function AuthorCard({ blog = false }: { blog?: boolean }) {
  const t = useTranslations('Author');
  return <section data-slot="author-card" aria-label={t('label')} className="min-h-0 overflow-y-auto">
      <div className="@container/author author-window-body">
        <AuthorIdentity blog={blog}>
          <AuthorAction href={author.websiteUrl} label={t('website')} className="w-full @[18rem]/author:w-auto"><span aria-hidden className="pointer-events-none relative -top-px inline-flex size-5 shrink-0 items-center justify-center"><GlobeIcon size={16} weight="fill" /></span><span className="min-w-0 whitespace-normal">{t('website')}</span></AuthorAction>
        </AuthorIdentity>
        <div className="author-window-muted mt-4 text-caption leading-body"><p className="m-0">{t('intro')}</p><p className="m-0 mt-0.5">{t('invitation')}</p></div>
        {blog ? <BlogFollowActions /> : <AuthorSupportActions className="mt-4" />}
        <AuthorWechat className="mt-4" compact={blog} />
      </div>
  </section>;
}

export function AuthorDialog({ children, variant = 'icon' }: { children?: ReactElement; variant?: 'icon' | 'text' }) {
  const t = useTranslations('Author');
  const blog = useHomeDestination() === 'resources';
  const ui = useTranslations('Ui');
  const text = variant === 'text';
  const triggerClass = text ? 'min-h-11 px-4 text-ui text-brand max-[721px]:min-h-12' : 'size-11 shrink-0 rounded-sm text-lg hover:bg-brand-soft focus-visible:outline-brand';
  const label = text ? t('about') : <span aria-hidden>👋</span>;
  return <>
    <Dialog>
      <DialogTrigger asChild>
        {children ?? <Button data-slot="author-dialog-trigger" variant="ghost" size={text ? 'default' : 'icon'} aria-label={t('label')} title={t('label')} className={cn(triggerClass, '[@media(scripting:none)]:hidden')}>{label}</Button>}
      </DialogTrigger>
      <DialogContent data-author-dialog overlayClassName="author-window-overlay" className="author-window">
        <header className="author-window-bar">
          <DialogTitle className="mac-window-heading author-window-title"><span>{t('label')}</span></DialogTitle>
          <DialogClose asChild><Button variant="plain" size="icon" aria-label={ui('close')} className="author-window-close">
            <span aria-hidden><XIcon size={14} weight="bold" /></span>
          </Button></DialogClose>
        </header>
        <DialogDescription className="sr-only">{t('intro')}</DialogDescription>
        <AuthorCard blog={blog} />
      </DialogContent>
    </Dialog>
    {!children && <noscript><Button asChild variant="ghost" size={text ? 'default' : 'icon'} className={triggerClass}><a href={author.websiteUrl} target="_blank" rel="noopener noreferrer" aria-label={t('website')} title={t('website')}>{label}</a></Button></noscript>}
  </>;
}
