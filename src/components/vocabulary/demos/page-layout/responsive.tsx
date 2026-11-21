'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoFrame, DemoTabs, Range, usePreviewWidth } from '../controls';

export function SafeAreaDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [mode, setMode] = useState<'ignored' | 'respected'>('ignored');
  return <DemoTabs label={t('safeAreaMode')} value={mode} onChange={setMode}
    options={(['ignored', 'respected'] as const).map(value => ({ value, label: t(value) }))} note={t('safeNote')}>
    <div className="layout-stack">
      <div className="layout-safe-phone" data-safe={mode}>
        <div className="layout-safe-notch" aria-hidden />
        <div className="layout-safe-body" aria-hidden />
        <div className="layout-safe-bar">
          <span className="layout-safe-action">{t('continue')}</span>
        </div>
        <div className="layout-safe-indicator" aria-hidden />
      </div>
      <code className="layout-readout">{mode === 'respected' ? 'env(safe-area-inset-bottom)' : 'padding-bottom: 0'}</code>
    </div>
  </DemoTabs>;
}

export function MaxWidthDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [mode, setMode] = useState<'none' | 'capped'>('none');
  const [width, setWidth] = useState(248);
  const { ref, available } = usePreviewWidth(248);
  const previewWidth = Math.min(width, available);
  return <DemoTabs label={t('maxWidthMode')} value={mode} onChange={setMode}
    options={[{ value: 'none', label: t('uncapped') }, { value: 'capped', label: 'max-width' }]} note={t('maxWidthNote')}
    controls={<Range label={t('screenWidth')} value={previewWidth} min={Math.min(136, available)} max={available} step={4} unit="px" onChange={setWidth} />}>
    <div className="layout-width-host layout-maxwidth-host" ref={ref}>
      <div className="layout-maxwidth-screen" data-capped={mode === 'capped'} style={{ width: previewWidth }}>
        <div className="layout-browser-dots" aria-hidden><span /><span /><span /></div>
        <div className="layout-maxwidth-body">
          <div className="layout-maxwidth-content" style={{ maxWidth: mode === 'capped' ? 136 : 'none' }}>
            <p>{t('maxWidthSample')}</p>
          </div>
        </div>
      </div>
    </div>
  </DemoTabs>;
}

export function BreakpointDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [width, setWidth] = useState(220);
  const { ref, available } = usePreviewWidth(240);
  const previewWidth = Math.min(width, available);
  const wide = previewWidth >= 188;
  const thresholdPercent = Math.min(100, Math.round((188 / available) * 100));
  return <DemoFrame note={t('breakpointNote')}
    controls={<Range label={t('containerWidth')} value={previewWidth} min={Math.min(136, available)} max={available} step={4} unit="px" onChange={setWidth} />}>
    <div className="layout-width-host" ref={ref}>
      <div className="layout-bp-ruler">
        <div className="layout-bp-meta">
          <code>{previewWidth}px</code>
          <span>{t(wide ? 'twoColumns' : 'oneColumn')}</span>
        </div>
        <div className="layout-bp-bar" aria-hidden>
          <span className="layout-bp-fill" style={{ width: `${Math.round((previewWidth / available) * 100)}%` }} />
          <span className="layout-bp-tick" style={{ left: `${thresholdPercent}%` }} />
        </div>
      </div>
      <div className="layout-bp-frame" style={{ width: previewWidth }}>
        <div className="layout-bp-grid">
          <div className="layout-bp-card">
            <span className="layout-bp-dot" aria-hidden />
            <div><strong>{t('bpCard1')}</strong><span className="layout-bp-line" aria-hidden /></div>
          </div>
          <div className="layout-bp-card">
            <span className="layout-bp-dot" aria-hidden />
            <div><strong>{t('bpCard2')}</strong><span className="layout-bp-line" aria-hidden /></div>
          </div>
        </div>
      </div>
    </div>
  </DemoFrame>;
}

export function ResponsiveDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [mode, setMode] = useState<'fixed' | 'responsive'>('fixed');
  const [width, setWidth] = useState(160);
  const { ref, available } = usePreviewWidth(240);
  const previewWidth = Math.min(width, available);
  return <DemoTabs label={t('layoutMode')} value={mode} onChange={setMode}
    options={(['fixed', 'responsive'] as const).map(value => ({ value, label: t(value) }))} note={t('responsiveNote')}
    controls={<Range label={t('viewportWidth')} value={previewWidth} min={Math.min(140, available)} max={available} step={4} unit="px" onChange={setWidth} />}>
    <div className="layout-width-host" ref={ref}>
      <div className="layout-resp-viewport" data-mode={mode} style={{ width: previewWidth }}>
        <div className="layout-resp-card">
          <div className="layout-resp-media" aria-hidden>
            <svg viewBox="0 0 80 45" className="layout-landscape">
              <circle cx="60" cy="14" r="5" className="layout-landscape-sun" />
              <path d="M0 45 L24 18 L44 36 L60 22 L80 45 Z" className="layout-landscape-hill" />
            </svg>
          </div>
          <div className="layout-resp-copy">
            <strong>{t('respTitle')}</strong>
            <span>{t('respBody')}</span>
          </div>
        </div>
      </div>
    </div>
  </DemoTabs>;
}
