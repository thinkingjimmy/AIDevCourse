'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoTabs } from '../controls';

export function AffordanceDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'missing' | 'clear'>('missing');
  return <DemoTabs label={t('affordanceMode')} value={mode} onChange={setMode}
    options={(['missing', 'clear'] as const).map(value => ({ value, label: t(value) }))} note={t('affordanceNote')}>
    <div className="ix-affordance" data-mode={mode}>
      <span className="ix-affordance-btn">{t('saveChanges')}</span>
      <span className="ix-affordance-link">{t('learnMore')}</span>
    </div>
  </DemoTabs>;
}

export function HoverStateDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'colorOnly' | 'combined'>('colorOnly');
  const [previewHovered, setPreviewHovered] = useState(true);
  return <DemoTabs label={t('hoverMode')} value={mode} onChange={setMode}
    options={(['colorOnly', 'combined'] as const).map(value => ({ value, label: t(value) }))} note={t('hoverNote')}>
    <div className="ix-stack">
      <button type="button" className="ix-hover-target" data-mode={mode} data-hovered={previewHovered}
        onMouseEnter={() => setPreviewHovered(true)} onClick={() => setPreviewHovered(value => !value)}>
        <span>{t('openDetails')}</span>
        <span className="ix-hover-arrow" aria-hidden>→</span>
      </button>
      <code className="ix-readout">
        cursor: {mode === 'combined' ? 'pointer' : 'default'} · {t(previewHovered ? 'hoverOn' : 'hoverRest')}
      </code>
    </div>
  </DemoTabs>;
}

export function FocusStateDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'removed' | 'custom'>('removed');
  const [focused, setFocused] = useState(true);
  return <DemoTabs label={t('focusMode')} value={mode} onChange={setMode}
    options={(['removed', 'custom'] as const).map(value => ({ value, label: t(value) }))} note={t('focusNote')}>
    <div className="ix-stack">
      <div className="ix-focus-row">
        <span className="ix-focus-item" aria-hidden>{t('cancel')}</span>
        <button type="button" className="ix-focus-item ix-focus-target" data-mode={mode} data-sim-focus={focused}
          onFocus={() => setFocused(true)} onClick={() => setFocused(value => !value)}>
          {t('saveChanges')}
        </button>
      </div>
      <code className="ix-readout" data-alert={mode === 'removed'}>
        {mode === 'removed' ? 'outline: none' : 'outline: 2px solid var(--color-brand)'}
      </code>
    </div>
  </DemoTabs>;
}

export function ActiveStateDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'none' | 'responsive'>('responsive');
  const [pressed, setPressed] = useState(false);
  const [pressCount, setPressCount] = useState(0);
  return <DemoTabs label={t('activeMode')} value={mode} onChange={setMode}
    options={(['none', 'responsive'] as const).map(value => ({ value, label: t(value === 'none' ? 'noFeedback' : 'withFeedback') }))}
    note={t('activeNote')}>
    <div className="ix-stack">
      <button type="button" className="ix-active-btn" data-mode={mode} data-pressed={pressed}
        onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
        onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') setPressed(true); }}
        onKeyUp={() => setPressed(false)} onClick={() => setPressCount(count => count + 1)}>
        {t('pressMe')}
      </button>
      <code className="ix-readout">
        {mode === 'responsive' ? 'transform: scale(0.96)' : 'transform: none'} · {t('pressCount', { count: pressCount })}
      </code>
    </div>
  </DemoTabs>;
}

export function DisabledStateDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'opacity' | 'token'>('opacity');
  return <DemoTabs label={t('disabledMode')} value={mode} onChange={setMode}
    options={[{ value: 'opacity', label: 'opacity: 0.35' }, { value: 'token', label: t('mutedToken') }]} note={t('disabledNote')}>
    <div className="ix-disabled-pair" data-mode={mode}>
      <div className="ix-disabled-surface ix-surface-light">
        <span className="ix-disabled-btn" aria-disabled="true">{t('submit')}</span>
        <code>#ffffff</code>
      </div>
      <div className="ix-disabled-surface ix-surface-tinted">
        <span className="ix-disabled-btn" aria-disabled="true">{t('submit')}</span>
        <code>tinted</code>
      </div>
    </div>
  </DemoTabs>;
}
