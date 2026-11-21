'use client';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/ai-elements/collapsible';
import { DemoFrame, DemoTabs } from '../../controls';

export function CrossfadeDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [view, setView] = useState<'a' | 'b'>('a');
  return <DemoTabs label={t('crossfadeView')} value={view} onChange={setView}
    options={[{ value: 'a', label: t('viewA') }, { value: 'b', label: t('viewB') }]}
    note={t('crossfadeNote')}>
    <div className="motion-demo motion-crossfade">
      <span style={{ opacity: view === 'a' ? 1 : 0 }}>{t('viewA')}</span>
      <span style={{ opacity: view === 'b' ? 1 : 0 }}>{t('viewB')}</span>
    </div>
  </DemoTabs>;
}

export function ContinuityDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [expanded, setExpanded] = useState(false);
  return <DemoFrame note={t('continuityNote')}
    controls={<Button variant="brand-outline" onClick={() => setExpanded(v => !v)}>{t(expanded ? 'shrink' : 'expand')}</Button>}>
    <div className="motion-demo motion-xform-stage">
      <div className="motion-cont-box" data-expanded={expanded}>{t(expanded ? 'expandedCard' : 'compactCard')}</div>
    </div>
  </DemoFrame>;
}

export function MorphDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [expanded, setExpanded] = useState(false);
  return <DemoFrame note={t('morphNote')}
    controls={<Button variant="brand-outline" onClick={() => setExpanded(v => !v)}>{t('toggleMorph')}</Button>}>
    <div className="motion-demo motion-xform-stage">
      <div className="motion-island" data-expanded={expanded}>
        <span>{expanded ? t('islandOpen') : '●'}</span>
      </div>
    </div>
  </DemoFrame>;
}

export function SharedElementDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [open, setOpen] = useState(false);
  return <DemoFrame note={t('sharedElementNote')}
    controls={<Button variant="brand-outline" onClick={() => setOpen(v => !v)}>{t(open ? 'backToGrid' : 'openCard')}</Button>}>
    <div className="motion-demo motion-shared-stage" data-open={open}>
      <div className="motion-shared-thumb">{t('sharedPhoto')}</div>
    </div>
  </DemoFrame>;
}

export function LayoutAnimationDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [layout, setLayout] = useState<'list' | 'grid'>('list');
  return <DemoTabs label={t('layoutMode')} value={layout} onChange={setLayout}
    options={[{ value: 'list', label: t('listLayout') }, { value: 'grid', label: t('gridLayout') }]}
    note={t('layoutAnimNote')}>
    <div className="motion-demo motion-layout-grid" data-layout={layout}>
      {[1, 2, 3, 4].map(item => <div key={item} className="motion-layout-tile">{item}</div>)}
    </div>
  </DemoTabs>;
}

export function AccordionCollapseDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [open, setOpen] = useState(true);
  return <DemoFrame note={t('accordionMotionNote')}>
    <Collapsible open={open} onOpenChange={setOpen} className="motion-demo motion-acc">
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full justify-between px-3 font-medium">
          <span>{t('accTitle')}</span>
          <span aria-hidden>{open ? '−' : '+'}</span>
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="motion-acc-content">
        <p>{t('accBody')}</p>
      </CollapsibleContent>
    </Collapsible>
  </DemoFrame>;
}

export function DirectionAwareDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState<'forward' | 'back'>('forward');
  const [moved, setMoved] = useState(0);
  const go = (next: number) => { setDir(next > step ? 'forward' : 'back'); setStep(next); setMoved(v => v + 1); };
  return <DemoFrame note={t('dirAwareNote')}
    controls={<div className="motion-axis-controls">
      <Button variant="brand-outline" disabled={step === 1} onClick={() => go(step - 1)}>{t('stepBack')}</Button>
      <Button variant="brand-outline" disabled={step === 3} onClick={() => go(step + 1)}>{t('stepNext')}</Button>
    </div>}>
    <div className="motion-demo motion-slide-window">
      <div key={`${step}-${dir}`} className={moved > 0 ? 'motion-axis-card motion-slide-enter' : 'motion-axis-card'} data-direction={dir}>
        <span>{t('stepLabel', { step })}</span>
        <Badge variant="outline">{dir === 'forward' ? `→ ${t('forwardDir')}` : `← ${t('backDir')}`}</Badge>
      </div>
    </div>
  </DemoFrame>;
}

export function EnterExitAsymmetryDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'mirrored' | 'asymmetric'>('asymmetric');
  const [visible, setVisible] = useState(true);
  const duration = visible ? '280ms' : (mode === 'asymmetric' ? '150ms' : '280ms');
  const timing = visible ? 'cubic-bezier(0, 0, 0.2, 1)' : (mode === 'asymmetric' ? 'cubic-bezier(0.4, 0, 1, 1)' : 'cubic-bezier(0, 0, 0.2, 1)');
  return <DemoTabs label={t('asymmetryMode')} value={mode} onChange={setMode}
    options={[{ value: 'mirrored', label: t('mirrored') }, { value: 'asymmetric', label: t('asymmetric') }]}
    note={t('asymmetryNote')}
    controls={<Button variant="brand-outline" onClick={() => setVisible(value => !value)}>{t(visible ? 'exitAction' : 'enterAction')}</Button>}>
    <div className="motion-demo motion-stack" data-mode={mode} data-visible={visible}>
      <div className="motion-mini-card" style={{
        opacity: visible ? 1 : 0.1,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(-14px) scale(0.95)',
        transitionDuration: duration,
        transitionTimingFunction: timing,
      }}>
        <strong>{t(visible ? 'stateVisible' : 'stateExited')}</strong>
        <Badge variant="outline">{duration} · {visible ? 'ease-out' : (mode === 'asymmetric' ? 'ease-in' : 'ease-out')}</Badge>
      </div>
    </div>
  </DemoTabs>;
}

export function SharedAxisDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'consistent' | 'disoriented'>('consistent');
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [moved, setMoved] = useState(0);
  const move = (next: number) => { setDirection(next > step ? 'forward' : 'back'); setStep(next); setMoved(v => v + 1); };
  const animDir = mode === 'disoriented' ? 'forward' : direction;
  return <DemoTabs label={t('axisMode')} value={mode} onChange={setMode}
    options={[{ value: 'consistent', label: t('consistentAxis') }, { value: 'disoriented', label: t('brokenAxis') }]}
    note={t('sharedAxisNote')}
    controls={<div className="motion-axis-controls">
      <Button variant="brand-outline" disabled={step === 1} onClick={() => move(step - 1)}>{t('stepBack')}</Button>
      <Button variant="brand-outline" disabled={step === 3} onClick={() => move(step + 1)}>{t('stepNext')}</Button>
    </div>}>
    <div className="motion-demo motion-stack" data-mode={mode} data-step={step} data-direction={direction}>
      <div className="motion-slide-window">
        <div key={`${step}-${direction}-${mode}`} className={moved > 0 ? 'motion-axis-card motion-slide-enter' : 'motion-axis-card'} data-direction={animDir}>
          <span>{t('stepLabel', { step })}</span>
          <Badge variant="outline">{animDir === 'forward' ? '→' : '←'} {t(direction === 'forward' ? 'forwardDir' : 'backDir')}</Badge>
        </div>
      </div>
      <div className="motion-axis-dots" aria-hidden>
        {[1, 2, 3].map(item => <span key={item} data-active={item === step} />)}
      </div>
    </div>
  </DemoTabs>;
}

export function ScrollRevealDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [pct, setPct] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const jump = (target: number) => {
    const el = scroller.current;
    if (el) el.scrollTop = (el.scrollHeight - el.clientHeight) * (target / 100);
    setPct(target);
  };
  const visible = pct >= 45;
  return <DemoFrame note={t('scrollRevealNote')}
    controls={<Button variant="brand-outline" onClick={() => jump(visible ? 0 : 100)}>
      {t(visible ? 'scrollTopBtn' : 'scrollDownBtn')}
    </Button>}>
    <div ref={scroller} tabIndex={0} role="region" aria-label={t('scrollPos')} className="motion-demo motion-mini-scroller" onScroll={event => {
      const el = event.currentTarget;
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      setPct(Math.round((el.scrollTop / max) * 100));
    }}>
      <div className="motion-scroll-spacer"><span>↓ {t('scrollHint')}</span></div>
      <div className="motion-mini-card" aria-hidden={!visible} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)' }}>
        <strong>{t(visible ? 'inViewport' : 'belowFold')}</strong>
        <Badge variant="outline">{pct}%</Badge>
      </div>
    </div>
  </DemoFrame>;
}

export function ScrollDrivenDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [pct, setPct] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const jump = (target: number) => {
    const el = scroller.current;
    if (el) el.scrollTop = (el.scrollHeight - el.clientHeight) * (target / 100);
    setPct(target);
  };
  return <DemoFrame note={t('scrollDrivenNote')}
    controls={<Button variant="brand-outline" onClick={() => jump(pct >= 60 ? 0 : 100)}>
      {t(pct >= 60 ? 'scrollTopBtn' : 'scrollDownBtn')}
    </Button>}>
    <div className="motion-demo motion-stack">
      <div className="motion-budget-bar"><span style={{ width: `${pct}%` }} /></div>
      <div ref={scroller} tabIndex={0} role="region" aria-label={t('scrollPos')} className="motion-mini-scroller motion-mini-scroller-sm" onScroll={event => {
        const el = event.currentTarget;
        const max = Math.max(1, el.scrollHeight - el.clientHeight);
        setPct(Math.round((el.scrollTop / max) * 100));
      }}>
        <div className="motion-scroll-tall">
          <div className="motion-xform-box motion-sticky-box" style={{ transform: `rotate(${Math.round(pct * 1.8)}deg)` }}>{pct}%</div>
        </div>
      </div>
    </div>
  </DemoFrame>;
}

export function ParallaxDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [pct, setPct] = useState(20);
  const scroller = useRef<HTMLDivElement>(null);
  const jump = (target: number) => {
    const el = scroller.current;
    if (el) el.scrollTop = (el.scrollHeight - el.clientHeight) * (target / 100);
    setPct(target);
  };
  return <DemoFrame note={t('parallaxNote')}
    controls={<Button variant="brand-outline" onClick={() => jump(pct >= 60 ? 0 : 100)}>
      {t(pct >= 60 ? 'scrollTopBtn' : 'scrollDownBtn')}
    </Button>}>
    <div ref={scroller} tabIndex={0} role="region" aria-label={t('scrollPos')} className="motion-demo motion-mini-scroller motion-parallax-wrap" onScroll={event => {
      const el = event.currentTarget;
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      setPct(Math.round((el.scrollTop / max) * 100));
    }}>
      <div className="motion-parallax-tall">
        <div className="motion-parallax-sticky" aria-hidden>
          <span className="motion-px-bg" style={{ transform: `translateY(${Math.round(pct * 0.22)}px)` }}>{t('farLayer')} · 0.2×</span>
          <span className="motion-px-fg" style={{ transform: `translateY(${Math.round(pct * 0.6)}px)` }}>{t('nearLayer')} · 1.0×</span>
        </div>
      </div>
    </div>
  </DemoFrame>;
}

export function PageTransitionDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [route, setRoute] = useState<'home' | 'detail'>('home');
  return <DemoTabs label={t('routeView')} value={route} onChange={setRoute}
    options={[{ value: 'home', label: t('listPage') }, { value: 'detail', label: t('detailPage') }]}
    note={t('pageTransNote')}>
    <div className="motion-demo motion-browser-mini">
      <div className="motion-browser-bar" aria-hidden>
        <i /><i /><i />
        <code>{route === 'home' ? '/home' : '/post/1'}</code>
      </div>
      <div key={route} className="motion-browser-page motion-slide-enter" data-direction={route === 'detail' ? 'forward' : 'back'}>
        <strong>{t(route === 'home' ? 'listPage' : 'detailPage')}</strong>
        <span className="motion-skeleton-bar" aria-hidden />
        <span className="motion-skeleton-bar motion-skeleton-mid" aria-hidden />
      </div>
    </div>
  </DemoTabs>;
}

export function ViewTransitionDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [selected, setSelected] = useState<number | null>(null);
  return <DemoFrame note={t('viewTransNote')}
    controls={selected !== null ? <Button variant="brand-outline" onClick={() => setSelected(null)}>{t('backToGrid')}</Button> : undefined}>
    <div className="motion-demo motion-vt-gallery" data-expanded={selected !== null}>
      {selected === null ? [1, 2, 3, 4].map(item =>
        <Button key={item} variant="brand-outline" className="motion-vt-tile" onClick={() => setSelected(item)}>
          #{item}
        </Button>)
        : <div className="motion-vt-hero motion-morph-text">
          <strong>{t('photoDetail', { number: selected })}</strong>
          <Badge variant="secondary">#{selected}</Badge>
        </div>}
    </div>
  </DemoFrame>;
}
