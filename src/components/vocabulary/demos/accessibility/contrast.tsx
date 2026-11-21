'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoTabs, Range } from '../controls';

export function WcagDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [target, setTarget] = useState<'body' | 'large'>('body');
  const [gray, setGray] = useState(118);
  const channel = gray / 255;
  const luminance = channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  const ratio = 1.05 / (luminance + 0.05);
  const threshold = target === 'body' ? 4.5 : 3.0;
  const passes = ratio >= threshold;
  const display = (Math.floor(ratio * 100) / 100).toFixed(2);
  return <DemoTabs label={t('wcagTarget')} value={target} onChange={setTarget}
    options={[{ value: 'body', label: t('wcagBody') }, { value: 'large', label: t('wcagLarge') }]} note={t('wcagNote')}
    controls={<Range label={t('foregroundGray')} value={gray} min={0} max={180} step={2} onChange={setGray} />}>
    <div className="a11y-stack">
      <div className="a11y-contrast-box" data-size={target} style={{ color: `rgb(${gray} ${gray} ${gray})` }} aria-hidden>
        <span>{t('sampleHeading')}</span>
      </div>
      <div className="a11y-ratio-row">
        <code>{display}:1</code>
        <span className="a11y-badge" data-pass={passes}>
          AA {threshold.toFixed(1)}:1 · {t(passes ? 'pass' : 'fail')}
        </span>
      </div>
    </div>
  </DemoTabs>;
}

export function ApcaDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [style, setStyle] = useState<'thin' | 'bold'>('thin');
  // #757575 on #ffffff gives WCAG 4.54:1 (passes AA) while APCA Lc is ~71 (needs >= 75 for 14px/300, passes for 24px/700).
  const passesApca = style === 'bold';
  return <DemoTabs label={t('apcaStyle')} value={style} onChange={setStyle}
    options={[{ value: 'thin', label: '14px / 300' }, { value: 'bold', label: '24px / 700' }]} note={t('apcaNote')}>
    <div className="a11y-stack">
      <div className="a11y-apca-box" data-style={style} aria-hidden>
        <span style={{ fontSize: style === 'thin' ? '14px' : '24px', fontWeight: style === 'thin' ? 300 : 700 }}>
          {t('sampleHeading')}
        </span>
      </div>
      <div className="a11y-apca-scores">
        <span className="a11y-badge" data-pass="true">WCAG 4.54:1 · {t('pass')}</span>
        <span className="a11y-badge" data-pass={passesApca}>APCA Lc 71 · {t(passesApca ? 'pass' : 'fail')}</span>
      </div>
    </div>
  </DemoTabs>;
}

export function ColorOnlyStateDemo() {
  const t = useTranslations('Vocabulary.a11yPreview');
  const [mode, setMode] = useState<'colorOnly' | 'paired'>('colorOnly');
  const [grayscale, setGrayscale] = useState(false);
  return <DemoTabs label={t('errorCue')} value={mode} onChange={setMode}
    options={[{ value: 'colorOnly', label: t('colorOnly') }, { value: 'paired', label: t('colorPlusCue') }]}
    note={t('colorOnlyNote')}
    controls={<Button variant="outline" size="sm" aria-pressed={grayscale} onClick={() => setGrayscale(value => !value)}>
      {t(grayscale ? 'restoreColor' : 'simulateGrayscale')}
    </Button>}>
    <div className="a11y-color-only" data-grayscale={grayscale} data-mode={mode}>
      <span className="a11y-field-label">{t('emailLabel')}</span>
      <div className="a11y-field-box">
        <span>alex.example.com</span>
        {mode === 'paired' && <span className="a11y-error-icon" aria-hidden>!</span>}
      </div>
      {mode === 'paired' && <span className="a11y-error-text">{t('emailError')}</span>}
    </div>
  </DemoTabs>;
}
