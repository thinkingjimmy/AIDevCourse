'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoTabs } from '../controls';

export function RedlineAnnotationDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [mode, setMode] = useState<'clean' | 'annotated'>('annotated');
  return <DemoTabs label={t('redlineMode')} value={mode} onChange={setMode}
    options={[{ value: 'clean', label: t('cleanView') }, { value: 'annotated', label: t('redlines') }]}
    note={t('redlineNote')}>
    <div className="tl-redline" data-annotated={mode === 'annotated'}>
      {mode === 'annotated' && <code className="tl-redline-tag tl-redline-pad">16px</code>}
      <strong>{t('brandCardTitle')}</strong>
      {mode === 'annotated' && <code className="tl-redline-gap">gap: 8px</code>}
      <span className="tl-redline-btn">{t('save')}</span>
    </div>
  </DemoTabs>;
}

export function MoodboardDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [mode, setMode] = useState<'random' | 'curated'>('curated');
  return <DemoTabs label={t('moodboardMode')} value={mode} onChange={setMode}
    options={[{ value: 'random', label: t('scattered') }, { value: 'curated', label: t('cohesive') }]}
    note={t('moodboardNote')}>
    <div className="tl-moodboard" data-mode={mode} aria-hidden>
      <span className="tl-mb-tile tl-mb-1" />
      <span className="tl-mb-tile tl-mb-2">Aa</span>
      <span className="tl-mb-tile tl-mb-3" />
      <span className="tl-mb-tile tl-mb-4" />
    </div>
  </DemoTabs>;
}

export function HidpiRetinaDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [density, setDensity] = useState<'1x' | '2x'>('2x');
  return <DemoTabs label={t('pixelDensity')} value={density} onChange={setDensity}
    options={[{ value: '1x', label: '1× (72ppi)' }, { value: '2x', label: '2× Retina' }]}
    note={t('hidpiNote')}>
    <div className="tl-hidpi" data-density={density}>
      <div className="tl-hidpi-icon" aria-hidden>
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="8" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <code className="tl-readout">{density === '1x' ? 'icon.png · 24px' : 'icon@2x.png · 48px'}</code>
    </div>
  </DemoTabs>;
}

export function OpenGraphDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [mode, setMode] = useState<'missing' | 'configured'>('configured');
  return <DemoTabs label={t('ogState')} value={mode} onChange={setMode}
    options={[{ value: 'missing', label: t('noOg') }, { value: 'configured', label: t('withOg') }]}
    note={t('ogNote')}>
    <div className="tl-og" data-mode={mode}>
      {mode === 'missing' ? <code className="tl-og-url">https://aidevcourse.com/vocabulary</code> : <>
        <div className="tl-og-banner" aria-hidden>OG · 1200 × 630</div>
        <div className="tl-og-meta">
          <strong>{t('ogTitle')}</strong>
          <span>{t('ogDesc')}</span>
        </div>
      </>}
    </div>
  </DemoTabs>;
}
