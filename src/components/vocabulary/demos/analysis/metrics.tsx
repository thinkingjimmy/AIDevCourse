'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoFrame, DemoTabs, Range } from '../controls';

export function ConversionDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [mode, setMode] = useState<'friction' | 'clear'>('clear');
  return <DemoTabs label={t('conversionFactors')} value={mode} onChange={setMode}
    options={[{ value: 'friction', label: t('highFriction') }, { value: 'clear', label: t('lowFriction') }]}
    note={t('conversionNote')}>
    <div className="an-metric-card" data-good={mode === 'clear'}>
      <code>{mode === 'friction' ? '1.9%' : '5.4%'}</code>
      <span>{t(mode === 'friction' ? 'convFrictionDesc' : 'convClearDesc')}</span>
    </div>
  </DemoTabs>;
}

export function BounceRateDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [mode, setMode] = useState<'mismatch' | 'matched'>('mismatch');
  return <DemoTabs label={t('expectationMatch')} value={mode} onChange={setMode}
    options={[{ value: 'mismatch', label: t('mismatch') }, { value: 'matched', label: t('matched') }]}
    note={t('bounceNote')}>
    <div className="an-metric-card" data-good={mode === 'matched'}>
      <code>{mode === 'mismatch' ? '78%' : '26%'}</code>
      <span>{t(mode === 'mismatch' ? 'bounceHighDesc' : 'bounceLowDesc')}</span>
    </div>
  </DemoTabs>;
}

export function RetentionDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [mode, setMode] = useState<'weak' | 'strong'>('strong');
  const path = mode === 'strong'
    ? 'M 10 14 Q 56 42, 110 46 L 190 48'
    : 'M 10 14 Q 56 64, 110 74 L 190 80';
  return <DemoTabs label={t('retentionCurve')} value={mode} onChange={setMode}
    options={[{ value: 'weak', label: t('weakRetention') }, { value: 'strong', label: t('strongRetention') }]}
    note={t('retentionNote')}>
    <div className="an-stack" data-mode={mode}>
      <svg className="an-ret-svg" viewBox="0 0 200 90" aria-hidden>
        <line x1="10" y1="84" x2="194" y2="84" className="an-axis" />
        <line x1="10" y1="10" x2="10" y2="84" className="an-axis" />
        <path d={path} className="an-ret-line" data-good={mode === 'strong'} />
      </svg>
      <code className="an-readout">{mode === 'strong' ? 'D30 · 42%' : 'D30 · 7%'}</code>
    </div>
  </DemoTabs>;
}

export function ChurnDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [rate, setRate] = useState(10);
  const remaining = Math.round(100 * (1 - rate / 100) ** 6);
  return <DemoFrame note={t('churnNote')}
    controls={<Range label={t('monthlyChurn')} value={rate} min={2} max={20} step={2} unit="%" onChange={setRate} />}>
    <div className="an-stack">
      <div className="an-churn-bars">
        {[0, 1, 2, 3, 4, 5, 6].map(month => {
          const pct = Math.round(100 * (1 - rate / 100) ** month);
          return <div key={month} className="an-churn-col">
            <span style={{ height: `${pct}%` }} data-alert={rate >= 14} />
            <code>M{month}</code>
          </div>;
        })}
      </div>
      <code className="an-readout">{t('churnRemaining', { remaining })}</code>
    </div>
  </DemoFrame>;
}

export function NpsDemo() {
  const t = useTranslations('Vocabulary.analysisPreview');
  const [score, setScore] = useState(9);
  const bucket = score >= 9 ? 'promoter' : score >= 7 ? 'passive' : 'detractor';
  return <DemoFrame note={t('npsNote')}
    controls={<Range label={t('npsScore')} value={score} min={0} max={10} step={1} onChange={setScore} />}>
    <div className="an-nps" data-bucket={bucket}>
      <strong>{score} / 10</strong>
      <span className="an-nps-badge">{t(`npsBucket.${bucket}`)}</span>
      <code className="an-readout">NPS = %Promoters − %Detractors</code>
    </div>
  </DemoFrame>;
}
