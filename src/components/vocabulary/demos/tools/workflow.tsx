'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoTabs } from '../controls';

export function VisualLanguageDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [style, setStyle] = useState<'editorial' | 'playful'>('editorial');
  return <DemoTabs label={t('languageStyle')} value={style} onChange={setStyle}
    options={[{ value: 'editorial', label: t('editorial') }, { value: 'playful', label: t('playful') }]}
    note={t('visualLangNote')}>
    <div className="tl-lang-card" data-style={style}>
      <span className="tl-lang-pill">{t('statusNew')}</span>
      <strong>{t('brandCardTitle')}</strong>
      <span className="tl-lang-cta">{t('publish')}</span>
    </div>
  </DemoTabs>;
}

export function ArtboardFrameDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [clip, setClip] = useState<'off' | 'on'>('on');
  return <DemoTabs label={t('frameClip')} value={clip} onChange={setClip}
    options={[{ value: 'off', label: t('clipOff') }, { value: 'on', label: t('clipOn') }]}
    note={t('frameNote')}>
    <div className="tl-frame-wrap">
      <code className="tl-frame-name">Frame · 320 × 120</code>
      <div className="tl-frame" data-clip={clip === 'on'}>
        <div className="tl-frame-pill">{t('frameContent')}</div>
        <div className="tl-frame-overflow" aria-hidden />
      </div>
    </div>
  </DemoTabs>;
}

export function PrototypeDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [fidelity, setFidelity] = useState<'low' | 'high'>('low');
  const [screen, setScreen] = useState(1);
  return <DemoTabs label={t('protoFidelity')} value={fidelity} onChange={setFidelity}
    options={[{ value: 'low', label: t('lowFi') }, { value: 'high', label: t('highFi') }]}
    note={t('prototypeNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setScreen(value => value === 1 ? 2 : 1)}>
      {t('switchScreen')} ({screen}/2)
    </Button>}>
    <div className="tl-proto" data-fidelity={fidelity} data-screen={screen}>
      <strong>{t(screen === 1 ? 'protoScreen1' : 'protoScreen2')}</strong>
      <div className="tl-proto-bar" aria-hidden />
      <span className="tl-proto-cta">{t(screen === 1 ? 'protoNext' : 'protoDone')}</span>
    </div>
  </DemoTabs>;
}

export function HandoffDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [mode, setMode] = useState<'bare' | 'ready'>('ready');
  return <DemoTabs label={t('handoffState')} value={mode} onChange={setMode}
    options={[{ value: 'bare', label: t('bareImage') }, { value: 'ready', label: t('specReady') }]}
    note={t('handoffNote')}>
    <div className="tl-handoff" data-mode={mode}>
      <div className="tl-handoff-item">
        <span>{t('save')}</span>
        {mode === 'ready' && <code>12px 16px · --color-brand</code>}
      </div>
      <code className="tl-readout" data-alert={mode === 'bare'}>
        {t(mode === 'bare' ? 'handoffGuess' : 'handoffClear')}
      </code>
    </div>
  </DemoTabs>;
}
