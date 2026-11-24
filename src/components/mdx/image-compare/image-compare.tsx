'use client';

import {
  Children, isValidElement, useId, useRef, useState,
  type ComponentProps, type CSSProperties, type PointerEvent, type ReactNode,
} from 'react';
import { useTranslations } from 'next-intl';
import { CaretLeftIcon } from '@phosphor-icons/react/dist/ssr/CaretLeft';
import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr/CaretRight';
import { cn } from '@/lib/utils';
import styles from './image-compare.module.css';

type ImageCompareProps = Omit<ComponentProps<'figure'>, 'title'> & {
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
  children: ReactNode;
};

function extractImages(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((child) => {
    if (typeof child === 'string') return child.trim() ? [child] : [];
    if (isValidElement<{ children?: ReactNode }>(child) && child.type === 'p') {
      return extractImages(child.props.children);
    }
    return [child];
  });
}

export function ImageCompare({
  beforeLabel, afterLabel, title, children, className, ...props
}: ImageCompareProps) {
  const t = useTranslations('Ui');
  const sliderId = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const images = extractImages(children);
  const [beforeImage, afterImage] = images;
  const leftLabel = beforeLabel ?? t('imageCompareBefore');
  const rightLabel = afterLabel ?? t('imageCompareAfter');
  const percent = Math.round(position);

  const updateFromClientX = (clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const next = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPosition(Math.round(next * 10) / 10);
  };

  const handlePointerDown = (event: PointerEvent<HTMLInputElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    draggingRef.current = true;
    setDragging(true);
    updateFromClientX(event.clientX);
    if (event.pointerType !== 'touch') {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLInputElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  };

  const stopDragging = (event: PointerEvent<HTMLInputElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return <figure {...props} data-component="image-compare" data-position={percent}
    aria-label={title ?? t('imageCompareTitle')}
    className={cn('not-prose @container/image-compare my-8 min-w-0 overflow-hidden rounded-sm border border-brand/35 bg-background text-foreground hover:border-brand/70', className)}>
    <div ref={stageRef} data-slot="compare-stage" data-dragging={dragging ? 'true' : 'false'}
      style={{ '--compare-position': `${position}%` } as CSSProperties}
      className={styles.stage}>
      <div data-slot="compare-after" className={styles.after}>{afterImage}</div>
      <div data-slot="compare-before" className={styles.before}>{beforeImage}</div>
      <div data-slot="compare-divider" aria-hidden="true" className={styles.divider}>
        <span data-slot="compare-handle" className={styles.handle}>
          <CaretLeftIcon size={12} weight="bold" aria-hidden />
          <CaretRightIcon size={12} weight="bold" aria-hidden />
        </span>
      </div>
      <label htmlFor={sliderId} className="sr-only">
        {t('imageCompareSlider', { before: leftLabel, after: rightLabel })}
      </label>
      <input id={sliderId} data-slot="compare-slider" type="range" min={0} max={100} step={1}
        value={percent}
        aria-valuetext={t('imageComparePosition', {
          before: leftLabel, after: rightLabel, percent, afterPercent: 100 - percent,
        })}
        onChange={(event) => {
          if (draggingRef.current) return;
          setPosition(Number(event.target.value));
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onLostPointerCapture={stopDragging}
        className={styles.range} />
    </div>
  </figure>;
}
