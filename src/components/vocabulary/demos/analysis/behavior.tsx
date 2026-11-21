'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoFrame, DemoTabs, Range } from '../controls';

export function AbTestDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [variant, setVariant] = useState<'a' | 'b'>('b');
  return <DemoTabs label={t('abVariant')} value={variant} onChange={setVariant}
    options={[{ value: 'a', label: 'Variant A' }, { value: 'b', label: 'Variant B' }]}
    note={t('abNote')}>
    <div className="an-ab" data-variant={variant}>
      <span className="an-ab-cta" data-winner={variant === 'b'}>
        {t(variant === 'a' ? 'variantACta' : 'variantBCta')}
      </span>
      <div className="an-ab-stats">
        <code>{variant === 'a' ? '3.1%' : '4.8%'}</code>
        <span>{t(variant === 'a' ? 'baseline' : 'winnerLift')}</span>
      </div>
    </div>
  </DemoTabs>;
}

export function HeatmapDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [layer, setLayer] = useState<'clicks' | 'scroll'>('clicks');
  return <DemoTabs label={t('heatmapLayer')} value={layer} onChange={setLayer}
    options={[{ value: 'clicks', label: t('clickMap') }, { value: 'scroll', label: t('scrollMap') }]}
    note={t('heatmapNote')}>
    <div className="an-heatmap" data-layer={layer} aria-hidden>
      <div className="an-hm-hero" />
      <div className="an-hm-cta" />
      <div className="an-hm-footer" />
      {layer === 'clicks' && <>
        <span className="an-hotspot an-hs-1" />
        <span className="an-hotspot an-hs-2" />
      </>}
    </div>
  </DemoTabs>;
}

export function SessionRecordingDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [session, setSession] = useState<'smooth' | 'stuck'>('stuck');
  return <DemoTabs label={t('sessionType')} value={session} onChange={setSession}
    options={[{ value: 'smooth', label: t('smoothFlow') }, { value: 'stuck', label: t('hesitation') }]}
    note={t('sessionNote')}>
    <div className="an-session" data-session={session}>
      <div className="an-timeline">
        <span className="an-event">0:02 · {t('evLand')}</span>
        <span className="an-event" data-alert={session === 'stuck'}>
          {session === 'stuck' ? `0:08 · ${t('evRageClick')}` : `0:06 · ${t('evSubmit')}`}
        </span>
        <span className="an-event" data-alert={session === 'stuck'}>
          {session === 'stuck' ? `0:14 · ${t('evExit')}` : `0:09 · ${t('evSuccess')}`}
        </span>
      </div>
    </div>
  </DemoTabs>;
}

export function FunnelDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [mode, setMode] = useState<'leaky' | 'improved'>('leaky');
  const steps = mode === 'leaky'
    ? [
      { key: 'fnVisit', pct: 100 },
      { key: 'fnSignup', pct: 44 },
      { key: 'fnCheckout', pct: 16 },
      { key: 'fnPaid', pct: 7 },
    ]
    : [
      { key: 'fnVisit', pct: 100 },
      { key: 'fnSignup', pct: 68 },
      { key: 'fnCheckout', pct: 46 },
      { key: 'fnPaid', pct: 28 },
    ];
  return <DemoTabs label={t('funnelState')} value={mode} onChange={setMode}
    options={[{ value: 'leaky', label: t('highDropoff') }, { value: 'improved', label: t('optimized') }]}
    note={t('funnelNote')}>
    <div className="an-funnel" data-mode={mode}>
      {steps.map(step => <div key={step.key} className="an-funnel-row">
        <span>{t(step.key)}</span>
        <div className="an-funnel-track"><i style={{ width: `${step.pct}%` }} /></div>
        <code>{step.pct}%</code>
      </div>)}
    </div>
  </DemoTabs>;
}

export function ScrollDepthDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [depth, setDepth] = useState(50);
  const viewers = Math.max(12, Math.round(100 - depth * 0.82));
  return <DemoFrame note={t('scrollDepthNote')}
    controls={<Range label={t('pageDepth')} value={depth} min={0} max={100} step={10} unit="%" onChange={setDepth} />}>
    <div className="an-depth-wrap">
      <div className="an-depth-page">
        <div className="an-depth-seen" style={{ height: `${Math.max(18, depth)}%` }} aria-hidden />
        <span className="an-depth-line" style={{ top: `${Math.min(92, Math.max(14, depth))}%` }}>
          <code>{viewers}%</code>
        </span>
      </div>
      <code className="an-readout">{t('readersReached', { depth, viewers })}</code>
    </div>
  </DemoFrame>;
}
