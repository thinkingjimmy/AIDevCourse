'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowClockwiseIcon } from '@phosphor-icons/react/dist/ssr/ArrowClockwise';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { DemoFrame, DemoTabs } from '../../controls';

export function FrameRateDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [run, setRun] = useState(0);
  return <DemoFrame note={t('fpsNote')}
    controls={<Button variant="brand-outline" onClick={() => setRun(v => v + 1)}><ArrowClockwiseIcon size={16} aria-hidden />{t('raceAgain')}</Button>}>
    <div className="motion-demo motion-race-list" key={run}>
      <div className="motion-race-row">
        <Badge variant="outline">12 fps</Badge>
        <div className="motion-track"><span className="motion-race-dot motion-race-choppy" /></div>
      </div>
      <div className="motion-race-row">
        <Badge variant="secondary">60 fps</Badge>
        <div className="motion-track"><span className="motion-race-dot motion-race-smooth" /></div>
      </div>
    </div>
  </DemoFrame>;
}

export function JankDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'janky' | 'smooth'>('janky');
  const [run, setRun] = useState(0);
  return <DemoTabs label={t('smoothness')} value={mode}
    onChange={value => { setMode(value); setRun(v => v + 1); }}
    options={[{ value: 'janky', label: t('janky') }, { value: 'smooth', label: t('smooth') }]}
    note={t('jankNote')}
    controls={<Button variant="brand-outline" onClick={() => setRun(v => v + 1)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-stack" key={`${mode}-${run}`}>
      <div className="motion-track motion-track-wide">
        <span className={mode === 'janky' ? 'motion-race-dot motion-race-jank' : 'motion-race-dot motion-race-smooth'} />
      </div>
      <Badge variant="outline">{mode === 'janky' ? t('jankStutter') : t('smoothGlide')}</Badge>
    </div>
  </DemoTabs>;
}

export function DroppedFrameDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [missed, setMissed] = useState<'missed' | 'onTime'>('missed');
  return <DemoTabs label={t('frameBudget')} value={missed} onChange={setMissed}
    options={[{ value: 'missed', label: t('overBudget') }, { value: 'onTime', label: t('withinBudget') }]}
    note={t('droppedNote')}>
    <div className="motion-demo motion-stack">
      <div className="motion-frame-strip" aria-hidden>
        {[1, 2, 3, 4, 5, 6].map(n => <span key={n} data-dropped={missed === 'missed' && n === 4}>
          {missed === 'missed' && n === 4 ? '✗' : n}
        </span>)}
      </div>
      <code className="motion-readout" data-alert={missed === 'missed'}>
        {missed === 'missed' ? '24ms > 16.7ms' : '9ms ≤ 16.7ms'}
      </code>
    </div>
  </DemoTabs>;
}

export function CompositingDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'cpu' | 'gpu'>('gpu');
  const [shifted, setShifted] = useState(false);
  return <DemoTabs label={t('layerMode')} value={mode} onChange={setMode}
    options={[{ value: 'cpu', label: 'Layout + Paint' }, { value: 'gpu', label: 'GPU Layer' }]}
    note={t('compositingNote')}
    controls={<Button variant="brand-outline" onClick={() => setShifted(v => !v)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-layer-stack" data-mode={mode}>
      <div className="motion-layer-base" data-repainted={mode === 'cpu' && shifted}>
        <span>{t('pageBaseLayer')}</span>
      </div>
      <div className="motion-layer-top" style={{ transform: shifted ? 'translateX(24px)' : 'translateX(0)' }}>
        {mode === 'gpu' ? 'GPU Layer' : 'Repaints Page'}
      </div>
    </div>
  </DemoTabs>;
}

export function WillChangeDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'auto' | 'promoted'>('promoted');
  return <DemoTabs label="will-change" value={mode} onChange={setMode}
    options={[{ value: 'auto', label: 'auto' }, { value: 'promoted', label: 'will-change' }]}
    note={t('willChangeNote')}>
    <div className="motion-demo motion-will-stage" data-promoted={mode === 'promoted'}>
      <div className="motion-will-card">
        <strong>{t(mode === 'promoted' ? 'layerPromoted' : 'layerAuto')}</strong>
        <Badge variant="outline">{mode === 'promoted' ? 'will-change: transform' : 'auto'}</Badge>
      </div>
    </div>
  </DemoTabs>;
}

export function LayoutThrashingDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'thrash' | 'safe'>('thrash');
  const [active, setActive] = useState(false);
  return <DemoTabs label={t('animatedProp')} value={mode}
    onChange={value => { setMode(value); setActive(false); }}
    options={[{ value: 'thrash', label: 'height' }, { value: 'safe', label: 'transform' }]}
    note={t('thrashingNote')}
    controls={<Button variant="brand-outline" onClick={() => setActive(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-prop-stack" data-mode={mode}>
      <div className="motion-prop-target" style={{
        height: mode === 'thrash' && active ? 56 : 36,
        transform: mode === 'safe' && active ? 'scaleX(1.06)' : 'none',
      }}>{mode === 'thrash' ? 'height' : 'transform'}</div>
      <div className="motion-prop-sibling">{t('neighborBelow')}</div>
    </div>
  </DemoTabs>;
}

export function TransitionPropertyDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'all' | 'safe'>('safe');
  const [active, setActive] = useState(false);
  return <DemoTabs label={t('transitionProp')} value={mode}
    onChange={value => { setMode(value); setActive(false); }}
    options={[{ value: 'all', label: 'transition: all' }, { value: 'safe', label: 'transform, opacity' }]}
    note={t('propertyNote')}
    controls={<Button variant="brand-outline" onClick={() => setActive(value => !value)}>{t('toggleState')}</Button>}>
    <div className="motion-demo motion-prop-stack" data-mode={mode} data-active={active}>
      <div className="motion-prop-target" style={{
        paddingBlock: mode === 'all' && active ? 18 : 8,
        transform: mode === 'safe' && active ? 'scale(1.04)' : 'scale(1)',
        transitionProperty: mode === 'all' ? 'all' : 'transform, opacity',
      }}>{t('animatedElement')}</div>
      <div className="motion-prop-sibling">{t('neighborBelow')}</div>
      <code className="motion-readout" data-alert={mode === 'all' && active}>
        {mode === 'all' ? t('reflowWarning') : t('gpuSafeLabel')}
      </code>
    </div>
  </DemoTabs>;
}

export function GpuCompositingDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'layout' | 'gpu'>('gpu');
  const [expanded, setExpanded] = useState(false);
  return <DemoTabs label={t('pipelineMode')} value={mode}
    onChange={value => { setMode(value); setExpanded(false); }}
    options={[{ value: 'layout', label: 'margin-top' }, { value: 'gpu', label: 'transform' }]}
    note={t('gpuNote')}
    controls={<Button variant="brand-outline" onClick={() => setExpanded(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-gpu-stack" data-mode={mode} data-expanded={expanded}>
      <div className="motion-gpu-box" style={{
        marginTop: mode === 'layout' && expanded ? 22 : 0,
        transform: mode === 'gpu' && expanded ? 'translateY(10px)' : 'translateY(0)',
      }}>{mode === 'gpu' ? 'transform: translateY()' : 'margin-top'}</div>
      <div className="motion-prop-sibling">{t('neighborBelow')}</div>
      <code className="motion-readout" data-alert={mode === 'layout'}>
        {mode === 'gpu' ? 'Composite (GPU)' : 'Layout → Paint → Composite'}
      </code>
    </div>
  </DemoTabs>;
}

export function PurposefulDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'decorative' | 'functional'>('functional');
  const [saved, setSaved] = useState(false);
  return <DemoTabs label={t('motionPurpose')} value={mode}
    onChange={value => { setMode(value); setSaved(false); }}
    options={[{ value: 'decorative', label: t('decorative') }, { value: 'functional', label: t('functional') }]}
    note={t('purposefulNote')}>
    <div className="motion-demo motion-purpose-box" data-mode={mode}>
      <div className="motion-purpose-icons" aria-hidden>
        <span>★</span><span>●</span><span>▲</span>
      </div>
      <Button variant={saved ? 'default' : 'outline'} size="sm" onClick={() => setSaved(v => !v)}>
        {saved ? `✓ ${t('fbSuccessSample')}` : t('saveBtn')}
      </Button>
    </div>
  </DemoTabs>;
}

export function AnticipationDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [tick, setTick] = useState(0);
  return <DemoFrame note={t('anticipationNote')}
    controls={<Button variant="brand-outline" onClick={() => setTick(v => v + 1)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-xform-stage" key={tick}>
      <div className="motion-anticipate-box">{t('jumpLabel')}</div>
    </div>
  </DemoFrame>;
}

export function FollowThroughDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [shifted, setShifted] = useState(false);
  return <DemoFrame note={t('followThroughNote')}
    controls={<Button variant="brand-outline" onClick={() => setShifted(v => !v)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-follow-stack">
      <span className="motion-follow-lead" style={{ transform: shifted ? 'translateX(44px)' : 'translateX(0)' }}>{t('leadPart')}</span>
      <span className="motion-follow-trail" style={{ transform: shifted ? 'translateX(44px)' : 'translateX(0)' }}>{t('trailingPart')}</span>
    </div>
  </DemoFrame>;
}

export function SquashStretchDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [state, setState] = useState<'rest' | 'squash' | 'stretch'>('squash');
  const xform = state === 'squash' ? 'scaleX(1.24) scaleY(0.76)' : state === 'stretch' ? 'scaleX(0.82) scaleY(1.24)' : 'scale(1)';
  return <DemoTabs label={t('deformation')} value={state} onChange={setState}
    options={[{ value: 'rest', label: t('restState') }, { value: 'squash', label: t('squash') }, { value: 'stretch', label: t('stretch') }]}
    note={t('squashNote')}>
    <div className="motion-demo motion-xform-stage">
      <span className="motion-ball" style={{ transform: xform }} aria-hidden />
    </div>
  </DemoTabs>;
}

export function PerceivedPerformanceDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'blank' | 'progressive'>('progressive');
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const simulate = () => {
    setLoading(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setLoading(false), 800);
  };
  return <DemoTabs label={t('waitExperience')} value={mode}
    onChange={value => { setMode(value); setLoading(false); }}
    options={[{ value: 'blank', label: t('blankWait') }, { value: 'progressive', label: t('guidedWait') }]}
    note={t('perceivedNote')}
    controls={<Button variant="brand-outline" onClick={simulate}>{t('runWait')}</Button>}>
    <div className="motion-demo motion-perc-box">
      {loading ? (mode === 'blank' ? <span className="motion-readout">{t('waitingBlank')}</span> : <div className="motion-perc-loading">
        <Spinner className="text-brand" />
        <div className="motion-skeleton-lines"><span className="motion-skeleton-bar" /><span className="motion-skeleton-bar motion-skeleton-short" /></div>
      </div>) : <div className="motion-perc-ready">
        <strong>{t(mode === 'progressive' ? 'feelsFaster' : 'feelsSlower')}</strong>
        <Badge variant="outline">800ms</Badge>
      </div>}
    </div>
  </DemoTabs>;
}

export function FrequencyOfUseDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [freq, setFreq] = useState<'slow' | 'fast'>('fast');
  const [done, setDone] = useState(false);
  return <DemoTabs label={t('usageFreq')} value={freq} onChange={setFreq}
    options={[{ value: 'slow', label: t('slowAnnoying') }, { value: 'fast', label: t('fastFrequent') }]}
    note={t('frequencyNote')}>
    <Button variant="outline" className="motion-freq-btn" onClick={() => setDone(v => !v)}>
      <span className="motion-freq-check" data-done={done} data-speed={freq} aria-hidden>{done ? '✓' : ''}</span>
      <span>{t('dailyTask')}</span>
    </Button>
  </DemoTabs>;
}

export function SpatialConsistencyDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [open, setOpen] = useState(true);
  return <DemoTabs label={t('spatialState')} value={open ? 'detail' : 'list'} onChange={v => setOpen(v === 'detail')}
    options={[{ value: 'list', label: t('listView') }, { value: 'detail', label: t('detailView') }]}
    note={t('spatialNote')}>
    <div className="motion-spatial" data-open={open}>
      <div className="motion-spatial-card">{t('sharedItem')}</div>
    </div>
  </DemoTabs>;
}

export function HardwareAccelerationDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [run, setRun] = useState(0);
  return <DemoFrame note={t('hwAccelNote')}
    controls={<Button variant="brand-outline" onClick={() => setRun(v => v + 1)}><ArrowClockwiseIcon size={16} aria-hidden />{t('raceAgain')}</Button>}>
    <div className="motion-demo motion-race-list" key={run}>
      <div className="motion-race-row">
        <Badge variant="outline">CPU</Badge>
        <div className="motion-track"><span className="motion-race-dot motion-race-jank" /></div>
      </div>
      <div className="motion-race-row">
        <Badge variant="secondary">GPU</Badge>
        <div className="motion-track"><span className="motion-race-dot motion-race-smooth" /></div>
      </div>
    </div>
  </DemoFrame>;
}

export function ReducedMotionDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'full' | 'reduced'>('full');
  const [shown, setShown] = useState(true);
  return <DemoTabs label={t('motionPreference')} value={mode} onChange={setMode}
    options={[{ value: 'full', label: t('fullMotion') }, { value: 'reduced', label: t('reducedLabel') }]}
    note={t('reducedNote')}
    controls={<Button variant="brand-outline" onClick={() => setShown(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-stack" data-preference={mode} data-shown={shown}>
      <div className="motion-reduced-card" style={{
        opacity: shown ? 1 : 0.15,
        transform: mode === 'full' ? (shown ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.86)') : 'none',
        transition: mode === 'full' ? 'transform 360ms ease-out, opacity 360ms ease-out' : 'opacity 140ms ease',
      }}>
        <strong>{t('notificationCard')}</strong>
        <Badge variant="outline">{mode === 'full' ? 'translateY + scale' : 'opacity only'}</Badge>
      </div>
    </div>
  </DemoTabs>;
}
