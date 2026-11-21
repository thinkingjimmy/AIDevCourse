'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowClockwiseIcon } from '@phosphor-icons/react/dist/ssr/ArrowClockwise';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DemoFrame, DemoTabs } from '../../controls';

export function HoverEffectDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [hovered, setHovered] = useState(true);
  return <DemoFrame note={t('hoverEffectNote')}>
    <Button variant="outline" className="motion-hover-card" data-hovered={hovered}
      onMouseEnter={() => setHovered(true)} onClick={() => setHovered(value => !value)}>
      <span>{t('hoverCardLabel')}</span>
      <span className="motion-hover-arrow" aria-hidden>↗</span>
    </Button>
  </DemoFrame>;
}

export function PressTapDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [pressed, setPressed] = useState(false);
  return <DemoFrame note={t('pressTapNote')}>
    <Button variant="default" className="motion-press-btn" data-pressed={pressed}
      onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
      onClick={() => { setPressed(true); setTimeout(() => setPressed(false), 160); }}>
      {t('pressMe')}
    </Button>
  </DemoFrame>;
}

export function HoldToConfirmDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [progress, setProgress] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stop = () => { if (timer.current) { clearInterval(timer.current); timer.current = null; } };
  useEffect(() => stop, []);
  const start = () => {
    stop();
    timer.current = setInterval(() => {
      setProgress(value => {
        if (value >= 100) { stop(); return 100; }
        return Math.min(100, value + 10);
      });
    }, 60);
  };
  const release = () => {
    stop();
    setProgress(value => value >= 100 ? 100 : 0);
  };
  return <DemoFrame note={t('holdNote')}
    controls={progress === 100 ? <Button variant="brand-outline" onClick={() => setProgress(0)}>{t('reset')}</Button> : undefined}>
    <Button variant="outline" className="motion-hold-btn" onPointerDown={start} onPointerUp={release} onPointerLeave={release}
      onClick={() => setProgress(value => value < 100 ? 100 : 0)}>
      <span className="motion-hold-fill" style={{ width: `${progress}%` }} aria-hidden />
      <span className="relative">{progress >= 100 ? t('confirmed') : t('holdAction')}</span>
    </Button>
  </DemoFrame>;
}

export function DragDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; originX: number; originY: number } | null>(null);
  return <DemoFrame note={t('dragNote')}
    controls={<Button variant="brand-outline" onClick={() => setPos({ x: 0, y: 0 })}>{t('reset')}</Button>}>
    <div className="motion-demo motion-drag-arena">
      <div role="button" tabIndex={0} className="motion-drag-chip"
        style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId);
          dragRef.current = { startX: event.clientX, startY: event.clientY, originX: pos.x, originY: pos.y };
        }}
        onPointerMove={event => {
          if (!dragRef.current) return;
          const dx = Math.max(-56, Math.min(56, dragRef.current.originX + event.clientX - dragRef.current.startX));
          const dy = Math.max(-24, Math.min(24, dragRef.current.originY + event.clientY - dragRef.current.startY));
          setPos({ x: Math.round(dx), y: Math.round(dy) });
        }}
        onPointerUp={() => { dragRef.current = null; }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') setPos(p => ({ ...p, x: Math.min(56, p.x + 12) }));
          if (event.key === 'ArrowLeft') setPos(p => ({ ...p, x: Math.max(-56, p.x - 12) }));
        }}>
        {t('dragCard')}
      </div>
    </div>
  </DemoFrame>;
}

export function DragToReorderDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [items, setItems] = useState(['A', 'B', 'C']);
  const moveTop = () => setItems(([first, second, third]) => [second, third, first]);
  return <DemoFrame note={t('reorderNote')}
    controls={<Button variant="brand-outline" onClick={moveTop}>{t('reorderAction')}</Button>}>
    <div className="motion-demo motion-stagger-list">
      {items.map((label, index) => <div key={label} className="motion-stagger-row" data-highlight={index === 0}>
        <span>{t('listItem', { number: label })}</span>
        <Badge variant="outline">#{index + 1}</Badge>
      </div>)}
    </div>
  </DemoFrame>;
}

export function SwipeToDismissDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [dismissed, setDismissed] = useState(false);
  return <DemoFrame note={t('swipeNote')}
    controls={<Button variant="brand-outline" onClick={() => setDismissed(value => !value)}>
      {t(dismissed ? 'restoreCard' : 'swipeOut')}
    </Button>}>
    <div className="motion-demo motion-xform-stage">
      <div className="motion-mini-card" style={{
        opacity: dismissed ? 0.1 : 1,
        transform: dismissed ? 'translateX(72px) rotate(4deg)' : 'translateX(0)',
      }}>
        <strong>{t('notificationCard')}</strong>
        <code>{dismissed ? 'dismissed' : 'swipe →'}</code>
      </div>
    </div>
  </DemoFrame>;
}

export function RubberBandingDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [pull, setPull] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const tug = () => {
    setPull(84);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setPull(0), 340);
  };
  const damped = Math.round(Math.sqrt(pull) * 4.4);
  return <DemoFrame note={t('rubberNote')}
    controls={<Button variant="brand-outline" onClick={tug}>{t('pullEdge')}</Button>}>
    <div className="motion-demo motion-rubber-box">
      <div className="motion-mini-card motion-rubber-card" style={{ transform: `translateY(${damped}px)` }}>
        <strong>{t('pullList')}</strong>
        <Badge variant="outline">{pull > 0 ? `+${damped}px` : t('snappedBack')}</Badge>
      </div>
    </div>
  </DemoFrame>;
}

export function ShakeWiggleDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [tick, setTick] = useState(0);
  return <DemoFrame note={t('shakeNote')}
    controls={<Button variant="brand-outline" onClick={() => setTick(count => count + 1)}><ArrowClockwiseIcon size={16} aria-hidden />{t('triggerShake')}</Button>}>
    <div className="motion-demo motion-feedback-stage" key={tick}>
      <div className="motion-fb-error">{t('fbErrorSample')}</div>
    </div>
  </DemoFrame>;
}

export function RippleDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [tick, setTick] = useState(0);
  return <DemoFrame note={t('rippleNote')}>
    <Button variant="default" className="motion-ripple-btn" onClick={() => setTick(count => count + 1)}>
      <span>{t('tapSurface')}</span>
      {tick > 0 && <span key={tick} className="motion-ripple-wave" aria-hidden />}
    </Button>
  </DemoFrame>;
}

export function MotionFeedbackDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [kind, setKind] = useState<'press' | 'error' | 'success'>('success');
  const [pulse, setPulse] = useState(0);
  return <DemoTabs label={t('feedbackKind')} value={kind}
    onChange={value => { setKind(value); setPulse(count => count + 1); }}
    options={[{ value: 'press', label: t('fbPress') }, { value: 'error', label: t('fbError') }, { value: 'success', label: t('fbSuccess') }]}
    note={t('feedbackNote')}
    controls={<Button variant="brand-outline" onClick={() => setPulse(count => count + 1)}><ArrowClockwiseIcon size={16} aria-hidden />{t('triggerFeedback')}</Button>}>
    <div className="motion-demo motion-feedback-stage" key={`${kind}-${pulse}`} data-kind={kind} data-pulse={pulse}>
      {kind === 'press' && <div className="motion-fb-press">{t('fbPressSample')}</div>}
      {kind === 'error' && <div className="motion-fb-error">{t('fbErrorSample')}</div>}
      {kind === 'success' && <div className="motion-fb-success">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 13l4 4L19 7" className="motion-check-path" />
        </svg>
        <span>{t('fbSuccessSample')}</span>
      </div>}
    </div>
  </DemoTabs>;
}
