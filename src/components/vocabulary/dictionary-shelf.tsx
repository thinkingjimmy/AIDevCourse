'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, type MouseEvent } from 'react';
import { canAnimateNavigation } from '@/components/home/course-transition';
import type { DictionaryBook } from '@/lib/vocabulary/books';

type Opening = { link: HTMLAnchorElement; motion: Animation[] };
const motionPreference = '(prefers-reduced-motion: reduce)';
const timing: KeyframeAnimationOptions = { duration: 340, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'both' };

export function DictionaryShelf({ books }: { books: DictionaryBook[] }) {
  const router = useRouter();
  const opening = useRef<Opening | null>(null);
  const reset = useCallback(() => {
    const active = opening.current;
    if (!active) return;
    opening.current = null;
    delete active.link.dataset.opening;
    active.motion.forEach(animation => animation.cancel());
  }, []);

  useEffect(() => {
    const motion = window.matchMedia(motionPreference);
    const settle = () => {
      if (motion.matches) opening.current?.motion.forEach(animation => animation.finish());
    };
    const escape = (event: KeyboardEvent) => {
      const active = opening.current;
      if (event.key !== 'Escape' || !active || active.motion[0].playState === 'finished') return;
      event.preventDefault();
      reset();
      active.link.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', escape);
    window.addEventListener('popstate', reset);
    motion.addEventListener('change', settle);
    return () => {
      window.removeEventListener('keydown', escape);
      window.removeEventListener('popstate', reset);
      motion.removeEventListener('change', settle);
      reset();
    };
  }, [reset]);

  function openBook(event: MouseEvent<HTMLAnchorElement>, url: string) {
    if (!canAnimateNavigation(event, { requireViewTransition: false })) return;
    const link = event.currentTarget;
    const book = link.querySelector<HTMLElement>('.dictionary-book');
    const cover = book?.querySelector<HTMLElement>('.dictionary-book-cover');
    if (!book || !cover) return;
    event.preventDefault();
    if (opening.current?.link === link && opening.current.motion[0].playState === 'running') return;
    reset();

    const { left, width } = book.getBoundingClientRect();
    // The left page needs room even when the closed book begins next to the viewport edge.
    const shift = Math.max(0, width + 20 - left);
    link.dataset.opening = '';
    const hinge = cover.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-164deg)' }], timing);
    const lift = book.animate([{ transform: 'translate(0, 0)' }, { transform: `translate(${shift}px, -6px)` }], timing);
    const active = { link, motion: [hinge, lift] };
    opening.current = active;
    void hinge.finished.then(() => {
      if (opening.current === active) router.push(url);
    }, () => {});
  }

  return <ul className="gallery-media-grid" role="list">
    {books.map(({ kind, title, description, count, url }) => {
      const id = `dictionary-${kind}`;
      return <li key={kind}>
        <Link href={url} prefetch={false} className="gallery-media-link dictionary-book-link" data-dictionary={kind}
          aria-labelledby={id} aria-describedby={`${id}-description ${id}-count`}
          onClick={event => openBook(event, url)} onNavigate={reset}>
          <div className="dictionary-book-scene" aria-hidden="true">
            <div className="dictionary-book">
              <div className="dictionary-book-pages" />
              <div className="dictionary-book-cover">
                <div className="dictionary-book-front">
                  <Image src={`/images/dictionaries/${kind}.webp`} alt="" width={384} height={584} loading="eager" unoptimized />
                </div>
                <div className="dictionary-book-endpaper" />
              </div>
            </div>
          </div>
          <div>
            <h2 id={id} className="dictionary-book-title">{title}</h2>
            <p id={`${id}-count`} className="dictionary-book-count">{count}</p>
            <p id={`${id}-description`} className="dictionary-book-description">{description}</p>
          </div>
        </Link>
      </li>;
    })}
  </ul>;
}
