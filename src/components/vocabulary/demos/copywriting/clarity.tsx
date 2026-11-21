'use client';
import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoTabs } from '../controls';

export function PlaceholderDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'placeholderOnly' | 'withLabel'>('placeholderOnly');
  const [value, setValue] = useState('2026-11');
  const id = useId();
  return <DemoTabs label={t('placeholderMode')} value={mode} onChange={setMode}
    options={[{ value: 'placeholderOnly', label: t('placeholderOnly') }, { value: 'withLabel', label: t('labelPlusHint') }]}
    note={t('placeholderNote')}>
    <div className="cp-card" data-mode={mode}>
      {mode === 'withLabel' && <label htmlFor={id} className="cp-label">{t('expiryLabel')}</label>}
      <input id={id} type="text" className="cp-real-input" value={value}
        aria-label={mode === 'placeholderOnly' ? t('expiryLabel') : undefined}
        placeholder={t('expiryPlaceholder')} onChange={event => setValue(event.target.value)} />
      <code className="cp-readout" data-alert={mode === 'placeholderOnly' && value.length > 0}>
        {t(mode === 'placeholderOnly' && value.length > 0 ? 'placeholderGone' : 'labelRemains')}
      </code>
    </div>
  </DemoTabs>;
}

export function SentenceCaseDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'title' | 'sentence'>('sentence');
  return <DemoTabs label={t('caseStyle')} value={mode} onChange={setMode}
    options={[{ value: 'title', label: 'Title Case' }, { value: 'sentence', label: 'Sentence case' }]}
    note={t('sentenceCaseNote')}>
    <div className="cp-card" lang="en" data-mode={mode}>
      <strong className="cp-case-sample">
        {mode === 'title' ? 'Create A New Design System Project' : 'Create a new design system project'}
      </strong>
      <span className="cp-case-sub">
        {mode === 'title' ? 'Invite Team Members To Collaborate' : 'Invite team members to collaborate'}
      </span>
    </div>
  </DemoTabs>;
}

export function FrontLoadingDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'buried' | 'front'>('front');
  return <DemoTabs label={t('frontLoadMode')} value={mode} onChange={setMode}
    options={[{ value: 'buried', label: t('buriedKey') }, { value: 'front', label: t('frontLoaded') }]}
    note={t('frontLoadNote')}>
    <div className="cp-card" data-mode={mode}>
      <p className="cp-copy-text">{t(mode === 'buried' ? 'exportBuried' : 'exportFront')}</p>
    </div>
  </DemoTabs>;
}

export function InlineErrorDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'summary' | 'inline'>('inline');
  return <DemoTabs label={t('errorPlacement')} value={mode} onChange={setMode}
    options={[{ value: 'summary', label: t('topSummary') }, { value: 'inline', label: t('inlinePos') }]}
    note={t('inlineErrorNote')}>
    <div className="cp-form" data-mode={mode}>
      {mode === 'summary' && <div className="cp-summary-err">{t('summaryBanner')}</div>}
      <div className="cp-mini-field">{t('nameField')}</div>
      <div className="cp-mini-field cp-input-err">{t('emailField')}</div>
      {mode === 'inline' && <span className="cp-err-text">{t('errSpecific')}</span>}
    </div>
  </DemoTabs>;
}

export function ScannabilityDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'wall' | 'scannable'>('scannable');
  return <DemoTabs label={t('scanMode')} value={mode} onChange={setMode}
    options={[{ value: 'wall', label: t('denseWall') }, { value: 'scannable', label: t('scannable') }]}
    note={t('scanNote')}>
    <div className="cp-card" data-mode={mode}>
      {mode === 'wall' ? <p className="cp-wall-text">{t('wallCopy')}</p> : <div className="cp-scan-list">
        <strong>{t('scanHead')}</strong>
        <ul>
          <li>{t('scanBullet1')}</li>
          <li>{t('scanBullet2')}</li>
        </ul>
      </div>}
    </div>
  </DemoTabs>;
}
