import Image from 'next/image';
import Link from 'next/link';
import type { KeyboardEvent, MouseEvent } from 'react';
import { CaretLeftIcon } from '@phosphor-icons/react/dist/ssr/CaretLeft';
import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr/CaretRight';
import type { Locale } from '@/lib/i18n/config';
import { homePath, type GalleryView } from '@/lib/i18n/routing';
import { Macintosh } from './macintosh';

export type SwitchDirection = -1 | 1;
export type HomeOrbit = { animations: Animation[]; start: number; end: number };
type StageLabels = {
  switchView: string;
  views: Record<GalleryView, string>;
  switchTo: Record<GalleryView, { previous: string; next: string }>;
};

export const playStationArtwork = '/images/home/pixel-playstation.webp';
const galleryViews = ['courses', 'resources', 'dictionaries'] as const satisfies readonly GalleryView[];
const fullTurn = 2 * Math.PI;
const step = fullTurn / galleryViews.length;
// Stage-width (cqi) tilted 3-tier ring: front (center 1.00x), mid (left 0.77x), back (right 0.62x).
const ring = { spreadLeft: 31, spreadRight: 36, lift: 26, shrink: .41, veil: .42, tilt: .28, booksSpread: .66, booksLift: .86 };

export function adjacentView(view: GalleryView, direction: SwitchDirection) {
  return galleryViews[(galleryViews.indexOf(view) + direction + galleryViews.length) % galleryViews.length];
}

function restAngle(view: GalleryView) { return galleryViews.indexOf(view) * step; }

function smoothstep(from: number, to: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

function veilFilter(haze: number, animated = false) {
  if (haze <= .001) return animated ? 'contrast(1) brightness(1)' : 'none';
  // Solid atmospheric veil (opacity stays 1) so rear hardware never ghosts through overlapping devices.
  const alpha = 1 - ring.veil * haze;
  const bright = 1 + (1 - alpha) * .94;
  const contrast = alpha / bright;
  return `contrast(${contrast.toFixed(4)}) brightness(${bright.toFixed(4)})`;
}

function deviceFrame(device: GalleryView, angle: number, animated = false) {
  const phase = angle - restAngle(device);
  const side = Math.sin(phase);
  const distance = (1 - Math.cos(phase)) / 2 * (1 + ring.tilt * side);
  // The low book stack sits ahead of both tall devices, so the rear pair tightens into a solid 3-tier overlap.
  const booksFront = smoothstep(.15, 1, Math.cos(angle - restAngle('dictionaries')));
  const x = side * (side < 0 ? ring.spreadLeft : ring.spreadRight) * (1 - (1 - ring.booksSpread) * booksFront);
  const lift = ring.lift * (1 - (1 - ring.booksLift) * booksFront);
  const haze = smoothstep(.15, 1, distance);
  return {
    transform: `translate(calc(-50% + ${x.toFixed(3)}cqi), ${(-lift * distance).toFixed(3)}cqi) scale(${(1 - ring.shrink * distance).toFixed(4)})`,
    filter: veilFilter(haze, animated),
    zIndex: 1 + Math.round((1.2 - distance) * 50),
  };
}

function deviceMotionFrame(element: Element) {
  const { transform, filter, zIndex } = getComputedStyle(element);
  return { transform, filter: filter === 'none' ? 'contrast(1) brightness(1)' : filter, zIndex };
}

function deckMotionFrame(element: Element) {
  const { transform, opacity, visibility, zIndex } = getComputedStyle(element);
  return { transform, opacity, visibility, zIndex };
}

export function orbitDevices(home: HTMLElement, from: GalleryView, to: GalleryView, direction: SwitchDirection, previous?: HomeOrbit) {
  const progress = previous?.animations[0].effect?.getComputedTiming().progress ?? 0;
  const start = previous ? previous.start + (previous.end - previous.start) * progress : restAngle(from);
  const rest = restAngle(to);
  const turns = (start - rest) / fullTurn;
  const round = direction > 0 ? Math.ceil(turns - 1e-6) : Math.floor(turns + 1e-6);
  const end = rest + round * fullTurn;
  const duration = Math.max(220, Math.min(620, 480 * Math.abs(end - start) / step));
  const timing: KeyframeAnimationOptions = { duration, easing: 'cubic-bezier(.45,0,.15,1)', fill: 'both' };
  const frames = [...home.querySelectorAll<HTMLElement>('[data-home-device]')].map(device => {
    const view = device.dataset.homeDevice as GalleryView;
    const poses: Keyframe[] = Array.from({ length: 21 }, (_, frame) => deviceFrame(view, start + (end - start) * frame / 20, true));
    if (previous) poses[0] = deviceMotionFrame(device);
    return { element: device, poses };
  });
  const offset = Math.min(32, home.clientWidth * .07) * direction;
  const slide = (distance: number) => ({ transform: `translateX(${distance}px)`, opacity: 0, visibility: 'hidden' });
  const resting = { transform: 'translateX(0)', opacity: 1, visibility: 'visible' };
  const handoff = .28;
  const outgoing = home.querySelector<HTMLElement>(`[data-gallery-view="${from}"]`);
  const incoming = home.querySelector<HTMLElement>(`[data-gallery-view="${to}"]`);
  if (outgoing) {
    const start = previous ? deckMotionFrame(outgoing) : resting;
    const end = slide(-offset);
    frames.push({ element: outgoing, poses: [start, { ...end, offset: handoff }, end] });
  }
  if (incoming) {
    const start = previous ? deckMotionFrame(incoming) : slide(offset);
    frames.push({ element: incoming, poses: [start, { ...start, offset: handoff }, resting] });
  }
  previous?.animations.forEach(animation => animation.cancel());
  return { start, end, animations: frames.map(({ element, poses }) => element.animate(poses, timing)) };
}

function PlayStation({ title, status }: { title?: string; status?: string }) {
  return <div className="pixel-playstation" data-slot="home-playstation">
    <Image src={playStationArtwork} alt="" width={384} height={384} loading="eager" unoptimized />
    <div className="playstation-screen" data-slot="playstation-screen">
      {title ? <><span className="pixel-screen-title">{title}</span>{status && <span className="pixel-screen-status">{status}</span>}</>
        : <span className="playstation-greeting">hello.</span>}
    </div>
    <span className="playstation-tray" data-slot="playstation-tray"><span className="playstation-tray-bed" /></span>
  </div>;
}

export function HomeDeviceStage({ view, title, status, locale, labels, onSwitch, onKeyDown }: {
  view: GalleryView; title?: string; status?: string; locale: Locale;
  labels: StageLabels;
  onSwitch: (event: MouseEvent<HTMLAnchorElement>, target: GalleryView, direction: SwitchDirection) => void;
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
}) {
  const angle = restAngle(view);
  const previous = adjacentView(view, -1);
  const next = adjacentView(view, 1);
  const artwork = {
    courses: <Macintosh title={view === 'courses' ? title : undefined} status={status} />,
    resources: <PlayStation title={view === 'resources' ? title : undefined} status={status} />,
    dictionaries: <Image className="pixel-books" src="/images/dictionaries/stack.webp" alt="" width={448} height={246} loading="eager" unoptimized />,
  };
  return <div data-slot="home-hero-art" className="gallery-computer" role="group" aria-label={labels.switchView} onKeyDown={onKeyDown}>
    <Link className="gallery-view-arrow" data-direction="previous" href={homePath(locale, previous)} aria-label={labels.switchTo[previous].previous}
      scroll={false} prefetch={false} onClick={event => onSwitch(event, previous, -1)}><CaretLeftIcon size={18} aria-hidden /></Link>
    <div className="gallery-device-stage">
      {galleryViews.map(device => {
        const active = device === view;
        const books = device === 'dictionaries';
        const label = books ? labels.views[device] : `${device === 'courses' ? 'Macintosh' : 'PS2'} · ${labels.views[device]}`;
        return <div key={device} className="gallery-device" data-home-device={device} data-front={active ? '' : undefined} style={deviceFrame(device, angle)}>
          <div aria-hidden>{artwork[device]}</div>
          {(!active || books) && <Link className="gallery-device-switch" data-slot={books ? 'home-dictionary-link' : 'rear-device-switch'}
            data-switch-view={device} href={active ? '#dictionary-catalog-title' : homePath(locale, device)}
            aria-label={label} aria-current={active ? 'page' : undefined} scroll={active} prefetch={false}
            onClick={active ? undefined : event => onSwitch(event, device, device === next ? 1 : -1)} />}
        </div>;
      })}
    </div>
    <Link className="gallery-view-arrow" data-direction="next" href={homePath(locale, next)} aria-label={labels.switchTo[next].next}
      scroll={false} prefetch={false} onClick={event => onSwitch(event, next, 1)}><CaretRightIcon size={18} aria-hidden /></Link>
  </div>;
}
