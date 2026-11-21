'use client';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoTabs, Range, usePreviewWidth } from '../controls';

function LandscapeGraphic() {
  return <svg className="layout-landscape" viewBox="0 0 120 48" aria-hidden>
    <circle cx="92" cy="14" r="6" className="layout-landscape-sun" />
    <path d="M0 48 L34 18 L60 38 L84 22 L120 48 Z" className="layout-landscape-hill" />
  </svg>;
}

export function LayoutShiftDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [strategy, setStrategy] = useState<'unreserved' | 'reserved'>('unreserved');
  const [loaded, setLoaded] = useState(false);
  const shifted = strategy === 'unreserved' && loaded;
  return <DemoTabs label={t('loadingStrategy')} value={strategy}
    onChange={value => { setStrategy(value); setLoaded(false); }}
    options={(['unreserved', 'reserved'] as const).map(value => ({ value, label: t(value) }))} note={t('shiftNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setLoaded(value => !value)}>
      {t(loaded ? 'resetLoad' : 'simulateLoad')}
    </Button>}>
    <div className="layout-stack">
      <div className="layout-shift-card" data-strategy={strategy} data-loaded={loaded}>
        {shifted && <span className="layout-shift-ghost" aria-hidden />}
        {(strategy === 'reserved' || loaded) && <div className="layout-shift-media" data-loaded={loaded}>
          {loaded ? <LandscapeGraphic /> : <span>{t('reservedSlot')}</span>}
        </div>}
        <div className="layout-shift-text">
          <strong>{t('shiftTitle')}</strong>
          <p>{t('shiftBody')}</p>
          <span className="layout-shift-cta">{t('shiftAction')}</span>
        </div>
      </div>
      <code className="layout-readout" data-alert={shifted}>
        {loaded ? (shifted ? t('shiftMoved', { px: 74 }) : t('shiftStable')) : t('reservedSlot')}
      </code>
    </div>
  </DemoTabs>;
}

export function OverflowDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [mode, setMode] = useState<'hidden' | 'scroll' | 'auto'>('hidden');
  const [count, setCount] = useState(5);
  const overflows = count > 3;
  const stateKey = mode === 'hidden' ? (overflows ? 'overflowClipped' : 'overflowFits')
    : mode === 'scroll' ? 'overflowScroll' : (overflows ? 'overflowScroll' : 'overflowFits');
  return <DemoTabs label={t('overflowMode')} value={mode} onChange={setMode}
    options={(['hidden', 'scroll', 'auto'] as const).map(value => ({ value, label: value }))} note={t('overflowNote')}
    controls={<Range label={t('contentItems')} value={count} min={2} max={6} step={1} onChange={setCount} />}>
    <div className="layout-stack">
      <div className="layout-overflow-box" data-overflow={mode} data-overflows={overflows} style={{ overflowY: mode }}
        role="region" aria-label={t('overflowRegion')} tabIndex={mode === 'hidden' ? undefined : 0}>
        {Array.from({ length: count }, (_, index) => <div key={index} className="layout-overflow-row">
          {t('overflowItem', { number: index + 1 })}
        </div>)}
      </div>
      <code className="layout-readout">overflow-y: {mode} · {t(stateKey)}</code>
    </div>
  </DemoTabs>;
}

export function StickyPositioningDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [parentOverflow, setParentOverflow] = useState<'visible' | 'hidden'>('visible');
  const [scroll, setScroll] = useState(64);
  const scroller = useRef<HTMLDivElement | null>(null);
  const attachScroller = (node: HTMLDivElement | null) => {
    scroller.current = node;
    if (node && Math.abs(node.scrollTop - scroll) > 1) node.scrollTop = scroll;
  };
  const updateScroll = (value: number) => {
    setScroll(value);
    if (scroller.current) scroller.current.scrollTop = value;
  };
  const pastThreshold = scroll >= 44;
  const statusKey = !pastThreshold ? 'stickyNormal' : parentOverflow === 'visible' ? 'stickyPinned' : 'stickyBroken';

  return <DemoTabs label={t('parentOverflow')} value={parentOverflow}
    onChange={setParentOverflow}
    options={[{ value: 'visible', label: 'overflow: visible' }, { value: 'hidden', label: 'overflow: hidden' }]}
    note={t('stickyNote')}
    controls={<Range label={t('scrollPosition')} value={scroll} min={0} max={120} step={8} unit="px" onChange={updateScroll} />}>
    <div className="layout-stack">
      <div className="layout-sticky-viewport" ref={attachScroller} role="region" aria-label={t('stickyRegion')} tabIndex={0}
        onScroll={event => setScroll(Math.min(120, Math.round(event.currentTarget.scrollTop)))}>
        <div className="layout-sticky-parent" data-parent-overflow={parentOverflow} style={{ overflow: parentOverflow }}>
          <div className="layout-sticky-intro">{t('stickyIntro')}</div>
          <div className="layout-sticky-header">{t('stickyHeader')}</div>
          <div className="layout-sticky-list">
            {[1, 2, 3, 4, 5, 6].map(number => <div key={number} className="layout-sticky-row">
              {t('stickyItem', { number })}
            </div>)}
          </div>
        </div>
      </div>
      <code className="layout-readout" data-alert={pastThreshold && parentOverflow === 'hidden'}>{t(statusKey)}</code>
    </div>
  </DemoTabs>;
}

const ratios = [
  { value: '16-9', css: '16 / 9', label: '16:9', numeric: 16 / 9 },
  { value: '4-3', css: '4 / 3', label: '4:3', numeric: 4 / 3 },
  { value: '1-1', css: '1 / 1', label: '1:1', numeric: 1 },
] as const;
type RatioValue = typeof ratios[number]['value'];

export function AspectRatioDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [ratio, setRatio] = useState<RatioValue>('16-9');
  const [width, setWidth] = useState(168);
  const { ref, available } = usePreviewWidth(180);
  const previewWidth = Math.min(width, available);
  const current = ratios.find(item => item.value === ratio) ?? ratios[0];
  const height = Math.round(previewWidth / current.numeric);
  return <DemoTabs label={t('ratio')} value={ratio} onChange={setRatio}
    options={ratios.map(({ value, label }) => ({ value, label }))} note={t('aspectNote')}
    controls={<Range label={t('frameWidth')} value={previewWidth} min={Math.min(100, available)} max={available} step={4} unit="px" onChange={setWidth} />}>
    <div className="layout-width-host" ref={ref}>
      <div className="layout-aspect-box" style={{ width: previewWidth, aspectRatio: current.css }}>
        <svg className="layout-aspect-guides" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <line x1="0" y1="0" x2="100" y2="100" />
          <line x1="100" y1="0" x2="0" y2="100" />
        </svg>
        <div className="layout-aspect-label">
          <span>{current.label}</span>
          <code>{previewWidth} × {height}px</code>
        </div>
      </div>
    </div>
  </DemoTabs>;
}

export function ViewportUnitsDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [unit, setUnit] = useState<'vh' | 'dvh'>('vh');
  const [chromeVisible, setChromeVisible] = useState(true);
  const viewportHeight = 152;
  const bottomBar = chromeVisible ? 26 : 0;
  const pageHeight = unit === 'vh' ? viewportHeight : viewportHeight - bottomBar;
  return <DemoTabs label={t('viewportUnit')} value={unit} onChange={setUnit}
    options={[{ value: 'vh', label: '100vh' }, { value: 'dvh', label: '100dvh' }]} note={t('viewportNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setChromeVisible(value => !value)}>
      {t(chromeVisible ? 'hideBar' : 'showBar')}
    </Button>}>
    <div className="layout-phone-frame" data-unit={unit} data-chrome={chromeVisible}>
      <div className="layout-phone-top" aria-hidden>index.how</div>
      <div className="layout-phone-viewport">
        <div className="layout-phone-page" style={{ height: pageHeight }}>
          <code className="layout-phone-badge">100{unit}</code>
          <span className="layout-phone-cta">{t('continue')}</span>
        </div>
      </div>
      <div className="layout-phone-chrome" style={{ height: bottomBar }} aria-hidden>{chromeVisible ? t('browserBar') : ''}</div>
    </div>
  </DemoTabs>;
}
