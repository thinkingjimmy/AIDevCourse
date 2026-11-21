'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoTabs } from '../controls';

export function VoiceDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [voice, setVoice] = useState<'formal' | 'plain'>('plain');
  return <DemoTabs label={t('voiceStyle')} value={voice} onChange={setVoice}
    options={[{ value: 'formal', label: t('formalVoice') }, { value: 'plain', label: t('plainVoice') }]}
    note={t('voiceNote')}>
    <div className="cp-voice-list" data-voice={voice}>
      <div><code>{t('ctxWelcome')}</code><p>{t(voice === 'formal' ? 'voiceFormal1' : 'voicePlain1')}</p></div>
      <div><code>{t('ctxError')}</code><p>{t(voice === 'formal' ? 'voiceFormal2' : 'voicePlain2')}</p></div>
    </div>
  </DemoTabs>;
}

export function ToneDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [moment, setMoment] = useState<'onboarding' | 'settings' | 'destructive'>('onboarding');
  return <DemoTabs label={t('toneMoment')} value={moment} onChange={setMoment}
    options={[
      { value: 'onboarding', label: t('toneOnboard') },
      { value: 'settings', label: t('toneSettings') },
      { value: 'destructive', label: t('toneDanger') },
    ]} note={t('toneNote')}>
    <div className="cp-card" data-moment={moment}>
      <code className="cp-readout">{t(`toneRegister.${moment}`)}</code>
      <p className="cp-copy-text">{t(`toneSample.${moment}`)}</p>
    </div>
  </DemoTabs>;
}

export function TruncationStrategyDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'midChar' | 'boundary'>('boundary');
  return <DemoTabs label={t('truncMode')} value={mode} onChange={setMode}
    options={[{ value: 'midChar', label: t('midWord') }, { value: 'boundary', label: t('wordBoundary') }]}
    note={t('truncNote')}>
    <div className="cp-card" data-mode={mode}>
      <strong className="cp-trunc-sample" lang="en">
        {mode === 'midChar' ? 'Design Systems Playb...' : 'Design Systems…'}
      </strong>
      <code className="cp-readout">{mode === 'midChar' ? '3 periods · mid-word' : 'U+2026 (…) · word boundary'}</code>
    </div>
  </DemoTabs>;
}

export function ContextualHelpDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'docs' | 'inline'>('inline');
  return <DemoTabs label={t('helpMode')} value={mode} onChange={setMode}
    options={[{ value: 'docs', label: t('separateDocs') }, { value: 'inline', label: t('contextualHelp') }]}
    note={t('helpNote')}>
    <div className="cp-card" data-mode={mode}>
      <span className="cp-label">{t('webhookLabel')}</span>
      <div className="cp-fake-input">https://api.example.com/hook</div>
      <span className="cp-hint" data-muted={mode === 'docs'}>
        {t(mode === 'docs' ? 'docsLinkCopy' : 'inlineHelpCopy')}
      </span>
    </div>
  </DemoTabs>;
}

export function NumericFormattingDemo() {
  const t = useTranslations('Vocabulary.copyPreview');
  const [mode, setMode] = useState<'mixed' | 'consistent'>('consistent');
  return <DemoTabs label={t('numMode')} value={mode} onChange={setMode}
    options={[{ value: 'mixed', label: t('mixedNums') }, { value: 'consistent', label: t('consistentNums') }]}
    note={t('numNote')}>
    <div className="cp-num-grid" data-mode={mode}>
      {mode === 'mixed' ? <>
        <div><span>{t('numUsers')}</span><code>3500</code></div>
        <div><span>{t('numViews')}</span><code>1,200</code></div>
        <div><span>{t('numPrice')}</span><code>$9.00</code></div>
      </> : <>
        <div><span>{t('numUsers')}</span><code>3,500</code></div>
        <div><span>{t('numViews')}</span><code>1,200</code></div>
        <div><span>{t('numPrice')}</span><code>$9</code></div>
      </>}
    </div>
  </DemoTabs>;
}
