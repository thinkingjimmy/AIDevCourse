'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoTabs } from '../controls';

export function TabOrderDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [mode, setMode] = useState<'broken' | 'logical'>('broken');
  const [step, setStep] = useState(0);
  const activeDomIndex = step % 3;
  const visualOrder = mode === 'broken' ? [2, 3, 1] : [1, 2, 3];
  return <DemoTabs label={t('tabMode')} value={mode}
    onChange={value => { setMode(value); setStep(0); }}
    options={[{ value: 'broken', label: t('outOfSync') }, { value: 'logical', label: t('logicalOrder') }]}
    note={t('tabOrderNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setStep(value => (value + 1) % 3)}>
      {t('pressTab')}
    </Button>}>
    <div className="a11y-stack">
      <div className="a11y-tab-row" data-mode={mode}>
        {[0, 1, 2].map(domIndex => <div key={domIndex} className="a11y-tab-box"
          style={{ order: visualOrder[domIndex] }} data-focused={activeDomIndex === domIndex}>
          <strong>{domIndex + 1}</strong>
          <code>Tab {domIndex + 1}</code>
        </div>)}
      </div>
      <code className="ix-readout" data-alert={mode === 'broken'}>
        {mode === 'broken' ? t('tabBrokenStatus') : t('tabLogicalStatus')}
      </code>
    </div>
  </DemoTabs>;
}

export function PrefersColorSchemeDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [scheme, setScheme] = useState<'light' | 'dark'>('dark');
  return <DemoTabs label={t('systemTheme')} value={scheme} onChange={setScheme}
    options={[{ value: 'light', label: 'light' }, { value: 'dark', label: 'dark' }]} note={t('prefersNote')}>
    <div className="a11y-stack">
      <div className="a11y-scheme-preview" data-scheme={scheme}>
        <div className="a11y-scheme-head">
          <strong>{t('osTheme')}</strong>
          <span>{scheme}</span>
        </div>
        <div className="a11y-scheme-card">
          <span className="a11y-scheme-line" aria-hidden />
          <span className="a11y-scheme-line a11y-scheme-short" aria-hidden />
        </div>
      </div>
      <code className="ix-readout">@media (prefers-color-scheme: {scheme})</code>
    </div>
  </DemoTabs>;
}

export function FocusTrapDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [mode, setMode] = useState<'untrapped' | 'trapped'>('untrapped');
  const [step, setStep] = useState(0);
  const stops = mode === 'trapped' ? ['cancel', 'confirm'] : ['cancel', 'confirm', 'background'];
  const current = stops[step % stops.length];
  return <DemoTabs label={t('trapMode')} value={mode}
    onChange={value => { setMode(value); setStep(0); }}
    options={[{ value: 'untrapped', label: t('noTrap') }, { value: 'trapped', label: t('withTrap') }]}
    note={t('focusTrapNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setStep(value => (value + 1) % stops.length)}>
      {t('pressTab')}
    </Button>}>
    <div className="a11y-trap-scene" data-current={current}>
      <div className="a11y-trap-bg">
        <span className="a11y-trap-bg-link" data-focused={current === 'background'}>{t('pageBehind')}</span>
      </div>
      <div className="a11y-trap-dialog">
        <strong>{t('dialogTitle')}</strong>
        <div className="a11y-trap-actions">
          <span data-focused={current === 'cancel'}>{t('cancelAction')}</span>
          <span data-focused={current === 'confirm'}>{t('confirmAction')}</span>
        </div>
      </div>
    </div>
  </DemoTabs>;
}

export function DomOrderDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [mode, setMode] = useState<'reordered' | 'matched'>('reordered');
  return <DemoTabs label={t('domMode')} value={mode} onChange={setMode}
    options={[{ value: 'reordered', label: 'CSS order: -1' }, { value: 'matched', label: t('domMatched') }]}
    note={t('domOrderNote')}>
    <div className="a11y-dom-compare" data-mode={mode}>
      <div className="a11y-dom-panel">
        <code>DOM</code>
        <div className="a11y-dom-items">
          <span>1. {mode === 'reordered' ? t('secondary') : t('primary')}</span>
          <span>2. {mode === 'reordered' ? t('primary') : t('secondary')}</span>
        </div>
      </div>
      <div className="a11y-dom-panel">
        <code>Visual</code>
        <div className="a11y-dom-visual">
          <span style={{ order: mode === 'reordered' ? 2 : 1 }}>{t('secondary')}</span>
          <span style={{ order: mode === 'reordered' ? 1 : 2 }} className="a11y-dom-primary">{t('primary')}</span>
        </div>
      </div>
    </div>
  </DemoTabs>;
}
