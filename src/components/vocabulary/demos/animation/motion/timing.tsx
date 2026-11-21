'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowClockwiseIcon } from '@phosphor-icons/react/dist/ssr/ArrowClockwise';
import { Button } from '@/components/ui/button';
import { DemoFrame, DemoTabs, Range } from '../../controls';

export function KeyframesDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [pct, setPct] = useState(50);
  const scale = pct <= 50 ? 1 + (pct / 50) * 0.22 : 1.22 - ((pct - 50) / 50) * 0.22;
  return <DemoFrame note={t('keyframesNote')}
    controls={<Range label="keyframe" value={pct} min={0} max={100} step={25} unit="%" onChange={setPct} />}>
    <div className="motion-demo motion-stack">
      <div className="motion-xform-stage">
        <div className="motion-xform-box" style={{ transform: `scale(${scale.toFixed(2)})` }}>{pct}%</div>
      </div>
      <div className="motion-kf-stops" aria-hidden>
        {[0, 50, 100].map(stop => <code key={stop} data-active={pct === stop}>{stop}%</code>)}
      </div>
    </div>
  </DemoFrame>;
}

export function InterpolationDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [progress, setProgress] = useState(50);
  const x = Math.round((progress / 100) * 120);
  return <DemoFrame note={t('interpNote')}
    controls={<Range label="t" value={progress} min={0} max={100} step={10} unit="%" onChange={setProgress} />}>
    <div className="motion-demo motion-stack">
      <div className="motion-track motion-track-wide">
        <span className="motion-dot" style={{ transform: `translateX(${x}px)`, transition: 'none' }} />
      </div>
      <code className="motion-readout">x = {x}px (0 → 120px)</code>
    </div>
  </DemoFrame>;
}

export function StaggerDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'simultaneous' | 'staggered'>('staggered');
  const [shown, setShown] = useState(true);
  return <DemoTabs label={t('staggerMode')} value={mode} onChange={setMode}
    options={[{ value: 'simultaneous', label: '0ms' }, { value: 'staggered', label: '+40ms' }]}
    note={t('staggerNote')}
    controls={<Button variant="brand-outline" onClick={() => setShown(value => !value)}>{t(shown ? 'hideList' : 'showList')}</Button>}>
    <div className="motion-demo motion-stagger-list" data-mode={mode} data-shown={shown}>
      {[0, 1, 2, 3].map(index => {
        const delay = mode === 'staggered' ? index * 40 : 0;
        return <div key={index} className="motion-stagger-row" style={{
          transitionDelay: `${delay}ms`,
          opacity: shown ? 1 : 0.12,
          transform: shown ? 'translateY(0)' : 'translateY(10px)',
        }}>
          <span>{t('listItem', { number: index + 1 })}</span>
          <code>{delay}ms</code>
        </div>;
      })}
    </div>
  </DemoTabs>;
}

export function OrchestrationDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [shown, setShown] = useState(true);
  return <DemoFrame note={t('orchestrationNote')}
    controls={<Button variant="brand-outline" onClick={() => setShown(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-choreo" data-shown={shown}>
      {[
        { key: 'orchBg', delay: 0 },
        { key: 'orchCard', delay: 80 },
        { key: 'orchBtn', delay: 160 },
      ].map(({ key, delay }) => <div key={key} className="motion-choreo-item" style={{
        transitionDelay: `${delay}ms`,
        opacity: shown ? 1 : 0.12,
        transform: shown ? 'translateY(0)' : 'translateY(12px)',
      }}>
        <span>{t(key)}</span>
      </div>)}
    </div>
  </DemoFrame>;
}

export function DelayDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [delay, setDelay] = useState(250);
  const [moved, setMoved] = useState(true);
  return <DemoFrame note={t('delayNote')}
    controls={<>
      <Range label="delay" value={delay} min={0} max={600} step={50} unit="ms" onChange={setDelay} />
      <Button variant="brand-outline" onClick={() => setMoved(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>
    </>}>
    <div className="motion-demo motion-track motion-track-wide">
      <span className="motion-pill-mover" style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: '280ms',
        transform: moved ? 'translateX(124px)' : 'translateX(0)',
      }}>+{delay}ms</span>
    </div>
  </DemoFrame>;
}

export function DurationDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [ms, setMs] = useState<'150' | '400' | '900'>('150');
  const [moved, setMoved] = useState(false);
  const feel = ms === '150' ? 'durationNative' : ms === '400' ? 'durationThinking' : 'durationBroken';
  return <DemoTabs label={t('durationSpeed')} value={ms} onChange={setMs}
    options={[{ value: '150', label: '150ms' }, { value: '400', label: '400ms' }, { value: '900', label: '900ms' }]}
    note={t('durationNote')}
    controls={<Button variant="brand-outline" onClick={() => setMoved(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-stack" data-duration={ms} data-moved={moved}>
      <div className="motion-track motion-track-wide">
        <span className="motion-pill-mover" style={{
          transitionDuration: `${ms}ms`,
          transform: moved ? 'translateX(124px)' : 'translateX(0px)',
        }}>{ms}ms</span>
      </div>
      <code className="motion-readout" data-alert={ms === '900'}>{t(feel)}</code>
    </div>
  </DemoTabs>;
}

export function FillModeDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [fill, setFill] = useState<'none' | 'forwards'>('forwards');
  return <DemoTabs label="animation-fill-mode" value={fill} onChange={setFill}
    options={[{ value: 'none', label: 'none' }, { value: 'forwards', label: 'forwards' }]}
    note={t('fillModeNote')}>
    <div className="motion-demo motion-stack">
      <div className="motion-track motion-track-wide">
        <span className="motion-dot" style={{ transform: fill === 'forwards' ? 'translateX(156px)' : 'translateX(0)' }} />
      </div>
      <code className="motion-readout">{t(fill === 'forwards' ? 'keepsEndFrame' : 'snapsBack')}</code>
    </div>
  </DemoTabs>;
}

export function SteppedAnimationDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [step, setStep] = useState(3);
  return <DemoFrame note={t('steppedNote')}
    controls={<Button variant="brand-outline" onClick={() => setStep(v => v <= 1 ? 5 : v - 1)}>{t('nextTick')}</Button>}>
    <div className="motion-demo motion-stack">
      <div className="motion-ticker">{step}</div>
      <code className="motion-readout">steps(5, end)</code>
    </div>
  </DemoFrame>;
}

export function ChoreographyDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'chaotic' | 'choreographed'>('choreographed');
  const [shown, setShown] = useState(true);
  const chaoticTransforms = ['translateX(-34px)', 'translateY(24px) scale(0.8)', 'translateX(34px)'];
  const chaoticDurations = ['480ms', '140ms', '640ms'];
  return <DemoTabs label={t('choreoMode')} value={mode} onChange={setMode}
    options={[{ value: 'chaotic', label: t('chaotic') }, { value: 'choreographed', label: t('choreographed') }]}
    note={t('choreoNote')}
    controls={<Button variant="brand-outline" onClick={() => setShown(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-choreo" data-mode={mode} data-shown={shown}>
      {(['choreoHead', 'choreoCard', 'choreoAction'] as const).map((key, index) => <div key={key} className="motion-choreo-item" style={{
        opacity: shown ? 1 : 0.12,
        transform: shown ? 'none' : (mode === 'choreographed' ? 'translateY(14px)' : chaoticTransforms[index]),
        transitionDuration: mode === 'choreographed' ? '260ms' : chaoticDurations[index],
        transitionDelay: mode === 'choreographed' ? `${index * 55}ms` : `${(2 - index) * 90}ms`,
      }}>{t(key)}</div>)}
    </div>
  </DemoTabs>;
}
