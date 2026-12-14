import type { ComponentProps } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ImageViewerLink } from '@/components/ui/overlays/image-viewer';
import { author } from '@/lib/site-config';
import { cn } from '@/lib/utils';

const source = { src: author.wechatQrImage, width: 1074, height: 1431 };

export function WechatQrLink(props: Pick<ComponentProps<'a'>, 'children' | 'className' | 'title' | 'aria-label'>) {
  const t = useTranslations('Author');
  return <ImageViewerLink {...props} image={{ ...source, alt: t('wechatQrAlt') }} />;
}

export function WechatQrImage({ alt, className }: { alt: string; className?: string }) {
  return <span className={cn('author-wechat-qr relative block size-[147px] shrink-0 overflow-hidden bg-white', className)}>
    <Image {...source} alt={alt} unoptimized />
  </span>;
}

export function WechatQrCode() {
  const t = useTranslations('Author');
  return <WechatQrLink aria-label={t('openWechatQr')} className="not-prose mx-auto block w-[196px] max-w-full cursor-zoom-in rounded-sm focus-visible:outline-brand">
    <WechatQrImage alt={t('wechatQrAlt')} className="aspect-square size-auto" />
  </WechatQrLink>;
}
