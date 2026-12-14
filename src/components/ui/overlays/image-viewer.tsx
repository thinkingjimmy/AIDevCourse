'use client';

import Image from 'next/image';
import { useLayoutEffect, useRef, useState, type ComponentProps } from 'react';
import { useTranslations } from 'next-intl';
import { DownloadSimpleIcon } from '@phosphor-icons/react/dist/ssr/DownloadSimple';
import { MagnifyingGlassMinusIcon } from '@phosphor-icons/react/dist/ssr/MagnifyingGlassMinus';
import { MagnifyingGlassPlusIcon } from '@phosphor-icons/react/dist/ssr/MagnifyingGlassPlus';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle } from './dialog';
import styles from './image-viewer.module.css';

type Source = { src: string; alt: string; width: number; height: number };
type ViewerLinkProps = Omit<ComponentProps<'a'>, 'href' | 'target' | 'download'> & { image: Source };

export function ImageViewerLink({ image, onClick, ...props }: ViewerLinkProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement | null>(null);

  return <Dialog open={open} onOpenChange={setOpen}>
    <a {...props} href={image.src} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" aria-expanded={open}
      onClick={event => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        trigger.current = event.currentTarget;
        setOpen(true);
      }} />
    <DialogContent data-image-viewer aria-describedby={undefined} className={styles.viewer}
      overlayClassName="z-[80] bg-black/75 backdrop-blur-sm"
      onCloseAutoFocus={event => {
        event.preventDefault();
        trigger.current?.focus({ preventScroll: true });
      }}>
      <DialogTitle className="sr-only">{image.alt}</DialogTitle>
      <ViewerImage image={image} />
    </DialogContent>
  </Dialog>;
}

function ViewerImage({ image }: { image: Source }) {
  const t = useTranslations('Ui');
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);
  const zoomLabel = zoomed ? t('fitImage') : t('actualImageSize');
  const ZoomIcon = zoomed ? MagnifyingGlassMinusIcon : MagnifyingGlassPlusIcon;

  useLayoutEffect(() => {
    const area = viewport.current;
    if (!area || !zoomed) return;
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2;
  }, [zoomed]);

  return <>
    <div className={styles.controls}>
      <DialogClose asChild>
        <Button variant="plain" size="icon" aria-label={t('close')} title={t('close')}><XIcon size={22} /></Button>
      </DialogClose>
      <Button asChild variant="plain" size="icon">
        <a href={image.src} download aria-label={t('saveImage')} title={t('saveImage')}><DownloadSimpleIcon size={21} /></a>
      </Button>
      <Button variant="plain" size="icon" aria-label={zoomLabel} title={zoomLabel} onClick={() => setZoomed(!zoomed)}>
        <ZoomIcon size={21} />
      </Button>
    </div>
    <div ref={viewport} className={styles.viewport}>
      <button type="button" aria-pressed={zoomed} className={styles.image} title={zoomLabel}
        onPointerDown={event => {
          drag.current = null;
          const area = viewport.current;
          if (!zoomed || !area || event.pointerType !== 'mouse' || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY, left: area.scrollLeft, top: area.scrollTop, moved: false };
        }}
        onPointerMove={event => {
          const start = drag.current;
          const area = viewport.current;
          if (!area || !start || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (!start.moved && Math.hypot(dx, dy) < 4) return;
          start.moved = true;
          area.scrollTo(start.left - dx, start.top - dy);
        }}
        onClick={event => {
          if (!event.detail || !drag.current?.moved) setZoomed(!zoomed);
        }}>
        <Image {...image} alt={image.alt} unoptimized draggable={false} loading="eager" />
      </button>
    </div>
  </>;
}
