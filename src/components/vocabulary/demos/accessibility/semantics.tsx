'use client';
import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoTabs } from '../controls';

export function ScreenReaderDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [view, setView] = useState<'visual' | 'spoken'>('visual');
  return <DemoTabs label={t('readerView')} value={view} onChange={setView}
    options={[{ value: 'visual', label: t('visualView') }, { value: 'spoken', label: t('spokenView') }]}
    note={t('screenReaderNote')}>
    {view === 'visual' ? <div className="a11y-sr-card" data-view="visual">
      <strong>{t('srTitle')}</strong>
      <span className="a11y-sr-cta">{t('srButton')}</span>
      <span className="a11y-sr-meta">{t('srStatus')}</span>
    </div> : <ol className="a11y-sr-tree" data-view="spoken">
      <li><code>heading · 2</code><span>{t('srTitle')}</span></li>
      <li><code>button</code><span>{t('srButton')}</span></li>
      <li><code>status</code><span>{t('srStatus')}</span></li>
    </ol>}
  </DemoTabs>;
}

export function AriaLabelDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [quality, setQuality] = useState<'poor' | 'clear'>('poor');
  const label = quality === 'poor' ? t('ariaPoorLabel') : t('ariaGoodLabel');
  return <DemoTabs label={t('ariaQuality')} value={quality} onChange={setQuality}
    options={[{ value: 'poor', label: `aria-label="${t('ariaPoorLabel')}"` }, { value: 'clear', label: `aria-label="${t('ariaGoodLabel')}"` }]}
    note={t('ariaNote')}>
    <div className="a11y-stack">
      <button type="button" className="a11y-icon-btn" aria-label={label}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
      <div className="a11y-speech" data-quality={quality}>
        <span>{t('readerSays')}</span>
        <code>&ldquo;{label}, button&rdquo;</code>
      </div>
    </div>
  </DemoTabs>;
}

export function SemanticHtmlDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [element, setElement] = useState<'div' | 'button'>('div');
  const native = element === 'button';
  return <DemoTabs label={t('htmlElement')} value={element} onChange={setElement}
    options={[{ value: 'div', label: '<div>' }, { value: 'button', label: '<button>' }]} note={t('semanticNote')}>
    <div className="a11y-semantic" data-element={element}>
      <div className="a11y-semantic-preview" aria-hidden>
        <code>{native ? '<button>' : '<div class="btn">'}</code>
      </div>
      <ul className="a11y-checklist">
        {(['keyboardEvents', 'focusable', 'buttonRole'] as const).map(item =>
          <li key={item} data-built-in={native}>
            <span aria-hidden>{native ? '✓' : '✗'}</span>
            <span>{t(item)}</span>
          </li>)}
      </ul>
    </div>
  </DemoTabs>;
}

export function LabelAssociationDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [linked, setLinked] = useState<'unlinked' | 'linked'>('unlinked');
  const [focused, setFocused] = useState(false);
  const inputId = useId();
  return <DemoTabs label={t('labelMode')} value={linked}
    onChange={value => { setLinked(value); setFocused(false); }}
    options={[{ value: 'unlinked', label: t('unlinked') }, { value: 'linked', label: 'for + id' }]}
    note={t('labelNote')}>
    <div className="a11y-label-demo" data-linked={linked === 'linked'}>
      {linked === 'linked'
        ? <label htmlFor={inputId} className="a11y-field-click">{t('emailLabel')}</label>
        : <span className="a11y-field-click">{t('emailLabel')}</span>}
      <input id={linked === 'linked' ? inputId : undefined} type="text" className="a11y-input"
        aria-label={linked === 'unlinked' ? t('emailLabel') : undefined}
        placeholder="name@example.com" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      <output className="ix-readout" aria-live="polite">
        {t(focused ? 'inputFocused' : 'inputIdle')}
      </output>
    </div>
  </DemoTabs>;
}
