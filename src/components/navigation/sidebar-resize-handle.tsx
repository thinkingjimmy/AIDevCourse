'use client';

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import {
  SIDEBAR_KEYBOARD_LARGE_STEP, SIDEBAR_KEYBOARD_STEP, SIDEBAR_MAX_WIDTH, SIDEBAR_MIN_WIDTH,
  clampSidebarWidth, maxSidebarWidth, type sidebarWidth,
} from './sidebar-width';

type ResizeProps = {
  containerRef: RefObject<HTMLElement | null>;
  resizing: boolean;
  setResizing: (resizing: boolean) => void;
  setWidth: typeof sidebarWidth.write;
  variant?: 'sidebar' | 'outline';
};

export function SidebarResizeHandle({ containerRef, resizing, setResizing, setWidth, variant = 'sidebar' }: ResizeProps) {
  const ui = useTranslations('Ui');
  const [bounds, setBounds] = useState({ width: SIDEBAR_MIN_WIDTH, max: SIDEBAR_MAX_WIDTH });
  const dragRef = useRef<{ pointerId: number; startX: number; startWidth: number; latestWidth: number; moved: boolean } | null>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const measure = () => {
      const width = Math.round(element.getBoundingClientRect().width);
      const max = Math.max(width, maxSidebarWidth(window.innerWidth));
      setBounds(previous => previous.width === width && previous.max === max ? previous : { width, max });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      setResizing(false);
    };
  }, [containerRef, setResizing]);

  const currentWidth = () => Math.round(containerRef.current?.getBoundingClientRect().width ?? bounds.width);

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setResizing(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (drag.moved) setWidth(drag.latestWidth, { persist: true, viewportWidth: window.innerWidth });
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || dragRef.current) return;
    event.preventDefault();
    // A pointer drag or double-click ends keyboard adjustment of the outline.
    if (variant === 'outline') event.currentTarget.blur();
    const startWidth = currentWidth();
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startWidth, latestWidth: startWidth, moved: false };
    setResizing(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const delta = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) < 1) return;
    if (drag.startWidth < SIDEBAR_MIN_WIDTH && delta <= 0 && !drag.moved) return;
    drag.moved = true;
    const next = clampSidebarWidth(drag.startWidth + delta, window.innerWidth);
    drag.latestWidth = next;
    setWidth(next, { persist: false, viewportWidth: window.innerWidth });
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? SIDEBAR_KEYBOARD_LARGE_STEP : SIDEBAR_KEYBOARD_STEP;
    const width = currentWidth();
    // A compact outline is already narrower than the minimum expanded width.
    if (width < SIDEBAR_MIN_WIDTH && (event.key === 'ArrowLeft' || event.key === 'Home')) {
      event.preventDefault();
      return;
    }
    let next: number;
    if (event.key === 'ArrowLeft') next = clampSidebarWidth(width - step, window.innerWidth);
    else if (event.key === 'ArrowRight') next = clampSidebarWidth(width + step, window.innerWidth);
    else if (event.key === 'Home') next = SIDEBAR_MIN_WIDTH;
    else if (event.key === 'End') next = maxSidebarWidth(window.innerWidth);
    else return;
    event.preventDefault();
    setWidth(next, { persist: true, viewportWidth: window.innerWidth });
  };

  return <div
    role="separator"
    tabIndex={0}
    aria-orientation="vertical"
    aria-label={ui('resizeSidebar')}
    aria-valuemin={Math.min(bounds.width, SIDEBAR_MIN_WIDTH)}
    aria-valuemax={bounds.max}
    aria-valuenow={bounds.width}
    data-slot="sidebar-resize-handle"
    data-resizing={resizing ? 'true' : undefined}
    title={variant === 'sidebar' ? ui('resizeSidebar') : undefined}
    onPointerDown={handlePointerDown}
    onPointerMove={handlePointerMove}
    onPointerUp={finishDrag}
    onPointerCancel={finishDrag}
    onLostPointerCapture={finishDrag}
    onKeyDown={handleKeyDown}
    onDoubleClick={() => setWidth(null, { persist: true })}
    className={cn(
      'pointer-events-auto absolute inset-y-0 z-20 cursor-col-resize touch-none outline-none',
      'after:pointer-events-none after:absolute after:inset-y-0 after:w-[2px] after:bg-transparent after:transition-colors after:duration-150',
      'hover:after:bg-brand/45 focus-visible:after:bg-brand data-[resizing=true]:after:bg-brand',
      variant === 'outline'
        ? '-right-3 w-4 after:left-[3px]'
        : '-right-[5px] w-[9px] after:left-[4px] focus-visible:after:left-[3px] focus-visible:after:w-[3px]',
    )}
  />;
}
