'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoTabs } from '../controls';

export function MicrocopyDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'bare' | 'reassuring'>('reassuring');
  return <DemoTabs label={t('microcopyMode')} value={mode} onChange={setMode}
    options={[{ value: 'bare', label: t('bare') }, { value: 'reassuring', label: t('reassuring') }]}
    note={t('microcopyNote')}>
    <div className="cp-card" data-mode={mode}>
      <span className="cp-label">{t('emailField')}</span>
      <div className="cp-fake-input">alex@example.com</div>
      {mode === 'reassuring' && <span className="cp-hint">{t('privacyMicrocopy')}</span>}
    </div>
  </DemoTabs>;
}

export function CtaDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'generic' | 'specific'>('specific');
  return <DemoTabs label={t('ctaMode')} value={mode} onChange={setMode}
    options={[{ value: 'generic', label: t('genericCta') }, { value: 'specific', label: t('specificCta') }]}
    note={t('ctaNote')}>
    <div className="cp-stack" data-mode={mode}>
      <span className="cp-cta-btn" data-specific={mode === 'specific'}>
        {t(mode === 'generic' ? 'ctaSubmit' : 'ctaSave')}
      </span>
    </div>
  </DemoTabs>;
}

export function ErrorMessageDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'vague' | 'specific'>('vague');
  return <DemoTabs label={t('errorCopyMode')} value={mode} onChange={setMode}
    options={[{ value: 'vague', label: t('vague') }, { value: 'specific', label: t('actionable') }]}
    note={t('errorCopyNote')}>
    <div className="cp-card" data-mode={mode}>
      <div className="cp-fake-input cp-input-err">alex.example.com</div>
      <span className="cp-err-text">{t(mode === 'vague' ? 'errVague' : 'errSpecific')}</span>
    </div>
  </DemoTabs>;
}

export function SuccessMessageDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'verbose' | 'brief'>('brief');
  return <DemoTabs label={t('successMode')} value={mode} onChange={setMode}
    options={[{ value: 'verbose', label: t('verbose') }, { value: 'brief', label: t('specificBrief') }]}
    note={t('successNote')}>
    <div className="cp-toast" data-mode={mode}>
      <span className="cp-check" aria-hidden>✓</span>
      <span>{t(mode === 'verbose' ? 'successVerbose' : 'successBrief')}</span>
    </div>
  </DemoTabs>;
}

export function DestructiveLanguageDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'softened' | 'direct'>('softened');
  return <DemoTabs label={t('destructiveMode')} value={mode} onChange={setMode}
    options={[{ value: 'softened', label: t('softened') }, { value: 'direct', label: t('unambiguous') }]}
    note={t('destructiveNote')}>
    <div className="cp-stack" data-mode={mode}>
      <span className="cp-danger-btn" data-direct={mode === 'direct'}>
        {t(mode === 'softened' ? 'softAction' : 'directAction')}
      </span>
      <code className="cp-readout" data-alert={mode === 'softened'}>
        {t(mode === 'softened' ? 'softWarning' : 'directClear')}
      </code>
    </div>
  </DemoTabs>;
}
