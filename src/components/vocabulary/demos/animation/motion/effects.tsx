'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DemoFrame, DemoTabs, Range } from '../../controls';

export function MarqueeDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [running, setRunning] = useState(true);
  return <DemoFrame note={t('marqueeNote')}
    controls={<Button variant="brand-outline" onClick={() => setRunning(value => !value)}>{t(running ? 'pause' : 'resume')}</Button>}>
    <div className="motion-demo motion-stack" aria-hidden>
      <div className="motion-marquee" data-running={running}>
        <div className="motion-marquee-track">
          <span>Tokens · Spring · Easing · Transitions · </span>
          <span>Tokens · Spring · Easing · Transitions · </span>
        </div>
      </div>
    </div>
  </DemoFrame>;
}

export function LoopDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'once' | 'infinite'>('infinite');
  return <DemoTabs label={t('loopMode')} value={mode} onChange={setMode}
    options={[{ value: 'once', label: '1×' }, { value: 'infinite', label: 'infinite' }]}
    note={t('loopNote')}>
    <div className="motion-demo motion-xform-stage">
      <span className="motion-loop-dot" data-mode={mode} aria-hidden />
    </div>
  </DemoTabs>;
}

export function AlternateYoyoDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'normal' | 'alternate'>('alternate');
  return <DemoTabs label={t('directionMode')} value={mode} onChange={setMode}
    options={[{ value: 'normal', label: 'normal' }, { value: 'alternate', label: 'alternate' }]}
    note={t('yoyoNote')}>
    <div className="motion-demo motion-track motion-track-wide">
      <span className="motion-yoyo-dot" data-mode={mode} aria-hidden />
    </div>
  </DemoTabs>;
}

export function OrbitDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [running, setRunning] = useState(true);
  return <DemoFrame note={t('orbitNote')}
    controls={<Button variant="brand-outline" onClick={() => setRunning(value => !value)}>{t(running ? 'pause' : 'resume')}</Button>}>
    <div className="motion-orbit" data-running={running} aria-hidden>
      <span className="motion-orbit-core" />
      <span className="motion-orbit-arm"><i /></span>
    </div>
  </DemoFrame>;
}

export function PulseDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [active, setActive] = useState(true);
  return <DemoFrame note={t('pulseNote')}
    controls={<Button variant="brand-outline" onClick={() => setActive(value => !value)}>{t(active ? 'pause' : 'resume')}</Button>}>
    <Badge variant="secondary" className="motion-pulse-wrap" data-active={active}>
      <span className="motion-pulse-dot" aria-hidden />
      <span>{t('liveStatus')}</span>
    </Badge>
  </DemoFrame>;
}

export function FloatDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [active, setActive] = useState(true);
  return <DemoFrame note={t('floatNote')}
    controls={<Button variant="brand-outline" onClick={() => setActive(value => !value)}>{t(active ? 'pause' : 'resume')}</Button>}>
    <Badge variant="secondary" className="motion-float-badge" data-active={active}>{t('floatingLabel')}</Badge>
  </DemoFrame>;
}

export function IdleAnimationDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'still' | 'idle'>('idle');
  return <DemoTabs label={t('idleMode')} value={mode} onChange={setMode}
    options={[{ value: 'still', label: t('staticState') }, { value: 'idle', label: t('idleState') }]}
    note={t('idleNote')}>
    <Badge variant="secondary" className="motion-idle-chip" data-idle={mode === 'idle'}>{t('waitingPrompt')}</Badge>
  </DemoTabs>;
}

export function BlurDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [px, setPx] = useState(4);
  return <DemoFrame note={t('blurNote')}
    controls={<Range label="blur" value={px} min={0} max={10} step={1} unit="px" onChange={setPx} />}>
    <div className="motion-mini-card" style={{ filter: `blur(${px}px)` }}>
      <strong>{t('softCard')}</strong>
      <Badge variant="outline">blur({px}px)</Badge>
    </div>
  </DemoFrame>;
}

export function ClipPathDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [pct, setPct] = useState(35);
  return <DemoFrame note={t('clipPathNote')}
    controls={<Range label="inset" value={pct} min={0} max={80} step={5} unit="%" onChange={setPct} />}>
    <div className="motion-demo motion-clip-box">
      <div className="motion-clip-inner" style={{ clipPath: `inset(0 ${pct}% 0 0)` }}>{t('revealedSurface')}</div>
    </div>
  </DemoFrame>;
}

export function MaskDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'hard' | 'soft'>('soft');
  return <DemoTabs label={t('edgeMode')} value={mode} onChange={setMode}
    options={[{ value: 'hard', label: 'clip-path' }, { value: 'soft', label: 'mask-image' }]}
    note={t('maskNote')}>
    <div className="motion-demo motion-mask-box" data-mode={mode}>
      <span>{t('softFadeText')}</span>
    </div>
  </DemoTabs>;
}

export function BeforeAfterDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [split, setSplit] = useState(50);
  return <DemoFrame note={t('beforeAfterNote')}
    controls={<Range label={t('dividerPos')} value={split} min={10} max={90} step={5} unit="%" onChange={setSplit} />}>
    <div className="motion-demo motion-ba-frame">
      <div className="motion-ba-after"><span>After</span></div>
      <div className="motion-ba-before" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}><span>Before</span></div>
      <span className="motion-ba-line" style={{ left: `${split}%` }} aria-hidden />
    </div>
  </DemoFrame>;
}

export function LineDrawingDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [drawn, setDrawn] = useState(true);
  return <DemoFrame note={t('lineDrawingNote')}
    controls={<Button variant="brand-outline" onClick={() => setDrawn(value => !value)}>{t(drawn ? 'erase' : 'draw')}</Button>}>
    <svg className="motion-draw-svg" viewBox="0 0 180 64" aria-hidden>
      <path d="M 12 46 Q 48 8, 90 34 T 168 18" className="motion-draw-path" data-drawn={drawn} />
    </svg>
  </DemoFrame>;
}

export function TextMorphDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [second, setSecond] = useState(false);
  const text = second ? t('morphAfter') : t('morphBefore');
  return <DemoFrame note={t('textMorphNote')}
    controls={<Button variant="brand-outline" onClick={() => setSecond(value => !value)}>{t('toggleText')}</Button>}>
    <div className="motion-morph-text" data-second={second} key={String(second)}>
      {[...text].map((char, index) => <span key={index} className="motion-morph-char" style={{ animationDelay: `${index * 28}ms` }}>
        {char === ' ' ? '\u00a0' : char}
      </span>)}
    </div>
  </DemoFrame>;
}

export function SkeletonShimmerDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'shimmer' | 'reduced'>('shimmer');
  return <DemoTabs label={t('skeletonMode')} value={mode} onChange={setMode}
    options={[{ value: 'shimmer', label: t('shimmerOn') }, { value: 'reduced', label: t('reducedLabel') }]}
    note={t('skeletonNote')}>
    <div className="motion-demo motion-skeleton-card" data-shimmer={mode === 'shimmer'}>
      <div className="motion-skeleton-avatar" />
      <div className="motion-skeleton-lines">
        <span className="motion-skeleton-bar" />
        <span className="motion-skeleton-bar motion-skeleton-mid" />
        <span className="motion-skeleton-bar motion-skeleton-short" />
      </div>
    </div>
  </DemoTabs>;
}

export function NumberTickerDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [target, setTarget] = useState(1284);
  const [shown, setShown] = useState(1284);
  const raf = useRef<number | null>(null);
  const bump = () => {
    const start = shown;
    const end = target + 137;
    setTarget(end);
    const t0 = performance.now();
    if (raf.current) cancelAnimationFrame(raf.current);
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 360);
      const eased = 1 - (1 - p) ** 3;
      setShown(Math.round(start + (end - start) * eased));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);
  return <DemoFrame note={t('tickerNote')}
    controls={<Button variant="brand-outline" onClick={bump}>{t('increment')}</Button>}>
    <div className="motion-ticker">{shown.toLocaleString('en-US')}</div>
  </DemoFrame>;
}

export function TabularNumbersDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [tabular, setTabular] = useState<'proportional' | 'tabular'>('tabular');
  return <DemoTabs label={t('digitWidth')} value={tabular} onChange={setTabular}
    options={[{ value: 'proportional', label: t('proportional') }, { value: 'tabular', label: 'tabular-nums' }]}
    note={t('tabularNote')}>
    <div className="motion-tabular" style={{ fontVariantNumeric: tabular === 'tabular' ? 'tabular-nums' : 'proportional-nums' }}>
      <div>11:11:11</div>
      <div>88:88:88</div>
    </div>
  </DemoTabs>;
}

export function TypewriterDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const full = t('typewriterSample');
  const [chars, setChars] = useState(full.length);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stop = () => { if (timer.current) { clearInterval(timer.current); timer.current = null; } };
  useEffect(() => stop, []);
  const play = () => {
    stop();
    setChars(1);
    let current = 1;
    timer.current = setInterval(() => {
      current += 1;
      setChars(current);
      if (current >= full.length) stop();
    }, 55);
  };
  return <DemoFrame note={t('typewriterNote')}
    controls={<Button variant="brand-outline" onClick={play}>{t('playTyping')}</Button>}>
    <div className="motion-typewriter">
      <span>{full.slice(0, chars)}</span>
      <span className="motion-caret" aria-hidden />
    </div>
  </DemoFrame>;
}
