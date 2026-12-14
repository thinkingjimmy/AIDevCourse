'use client';

import * as Popover from 'radix-ui/popover';
import { useTranslations } from 'next-intl';
import { AuthorBrandIcon, AuthorButton } from '@/components/author/author-actions';
import { WechatQrCode } from '@/components/author/wechat-qr';
import { author } from '@/lib/site-config';
import styles from './update-channels.module.css';

export function WechatPopover({ label, className }: { label: string; className: string }) {
  const t = useTranslations('Author');
  const content = <><AuthorBrandIcon brand="wechat" className="size-[18px]" />{label}</>;

  return <Popover.Root>
    <AuthorButton className={className}>
      <Popover.Trigger data-slot="update-wechat" className="cursor-pointer [@media(scripting:none)]:hidden">{content}</Popover.Trigger>
    </AuthorButton>
    <noscript><AuthorButton className={`w-full ${className}`}>
      <a href={author.wechatQrImage} target="_blank" rel="noopener noreferrer">{content}</a>
    </AuthorButton></noscript>
    <Popover.Portal>
      <Popover.Content data-slot="wechat-popover" aria-label={t('wechatPrompt')} side="top" sideOffset={6}
        collisionPadding={12} hideWhenDetached className={`not-prose ${styles.popover}`}>
        <WechatQrCode />
        <Popover.Arrow width={16} height={8} className="fill-white" />
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>;
}
