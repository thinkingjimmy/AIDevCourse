'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoTabs } from '../controls';

export function CursorDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'wrong' | 'matched'>('wrong');
  const items = mode === 'matched'
    ? [
      { key: 'clickable', cursor: 'pointer' },
      { key: 'staticText', cursor: 'default' },
      { key: 'selectable', cursor: 'text' },
    ]
    : [
      { key: 'clickable', cursor: 'default' },
      { key: 'staticText', cursor: 'pointer' },
      { key: 'selectable', cursor: 'not-allowed' },
    ];
  return <DemoTabs label={t('cursorMode')} value={mode} onChange={setMode}
    options={(['wrong', 'matched'] as const).map(value => ({ value, label: t(value) }))} note={t('cursorNote')}>
    <div className="ix-cursor-list" data-mode={mode}>
      {items.map(item => <div key={item.key} className="ix-cursor-row" style={{ cursor: item.cursor }}>
        <span>{t(item.key)}</span>
        <code>{item.cursor}</code>
      </div>)}
    </div>
  </DemoTabs>;
}

export function PointerEventsDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'auto' | 'none'>('auto');
  const [clicks, setClicks] = useState(0);
  const [blocked, setBlocked] = useState(0);
  return <DemoTabs label={t('pointerMode')} value={mode} onChange={setMode}
    options={[{ value: 'auto', label: 'pointer-events: auto' }, { value: 'none', label: 'pointer-events: none' }]}
    note={t('pointerNote')}>
    <div className="ix-stack">
      <div className="ix-pointer-stage">
        <button type="button" className="ix-pointer-btn" onClick={() => setClicks(count => count + 1)}>
          {t('underlyingButton')}
        </button>
        <div className="ix-pointer-overlay" data-mode={mode} style={{ pointerEvents: mode }}
          onClick={() => setBlocked(count => count + 1)}>
          <span>{t('decorativeLayer')}</span>
        </div>
      </div>
      <output className="ix-readout" aria-live="polite">
        {t('pointerStats', { clicks, blocked })}
      </output>
    </div>
  </DemoTabs>;
}

export function TouchTargetDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'small' | 'minimum'>('small');
  const [taps, setTaps] = useState(0);
  return <DemoTabs label={t('targetSize')} value={mode} onChange={setMode}
    options={[{ value: 'small', label: '20 × 20px' }, { value: 'minimum', label: '44 × 44px' }]} note={t('touchNote')}>
    <div className="ix-stack">
      <div className="ix-touch-frame">
        <button type="button" className="ix-touch-btn" data-size={mode} aria-label={t('closeAction')}
          onClick={() => setTaps(count => count + 1)}>
          <span className="ix-touch-glyph" aria-hidden>×</span>
        </button>
      </div>
      <code className="ix-readout" data-alert={mode === 'small'}>
        {mode === 'small' ? '20 × 20px' : '44 × 44px'} · {t('tapCount', { count: taps })}
      </code>
    </div>
  </DemoTabs>;
}

export function SkipLinkDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'without' | 'with'>('with');
  const [step, setStep] = useState(0);
  const stops = mode === 'with' ? ['skip', 'main'] : ['nav1', 'nav2', 'nav3', 'main'];
  const current = stops[step % stops.length];
  return <DemoTabs label={t('skipMode')} value={mode}
    onChange={value => { setMode(value); setStep(0); }}
    options={[{ value: 'without', label: t('noSkip') }, { value: 'with', label: t('withSkip') }]} note={t('skipNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setStep(value => (value + 1) % stops.length)}>
      {t('nextTab')}
    </Button>}>
    <div className="ix-skip-page" data-current={current}>
      {mode === 'with' && <span className="ix-skip-pill" data-visible={current === 'skip'}>{t('skipToMain')}</span>}
      <div className="ix-skip-nav">
        {(['nav1', 'nav2', 'nav3'] as const).map(item => <span key={item} data-focused={current === item}>{t(item)}</span>)}
      </div>
      <div className="ix-skip-main" data-focused={current === 'main'}>
        <strong>{t('mainContent')}</strong>
        <code>Tab {step + 1}/{stops.length}</code>
      </div>
    </div>
  </DemoTabs>;
}
