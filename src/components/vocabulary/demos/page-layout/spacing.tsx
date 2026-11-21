'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoFrame, DemoTabs, Range } from '../controls';

export function BorderRadiusDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [mode, setMode] = useState<'matched' | 'concentric'>('matched');
  const [padding, setPadding] = useState(20);
  const outer = 56;
  const inner = mode === 'matched' ? outer : outer - padding;
  return <DemoTabs label={t('radiusMode')} value={mode} onChange={setMode}
    options={(['matched', 'concentric'] as const).map(value => ({ value, label: t(value) }))} note={t('radiusNote')}
    controls={<Range label={t('padding')} value={padding} min={8} max={28} step={2} unit="px" onChange={setPadding} />}>
    <div className="layout-stack">
      <div className="layout-radius-crop" data-mode={mode}>
        <div className="layout-radius-outer" style={{ borderTopLeftRadius: outer, paddingTop: padding, paddingLeft: padding }}>
          <div className="layout-radius-inner" style={{ borderTopLeftRadius: inner }}>
            <code>{inner}px</code>
          </div>
        </div>
      </div>
      <code className="layout-readout">{mode === 'matched' ? `${outer}px / ${inner}px` : `${outer}px − ${padding}px = ${inner}px`}</code>
    </div>
  </DemoTabs>;
}

export function GapDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [method, setMethod] = useState<'margin' | 'gap'>('margin');
  const [space, setSpace] = useState(14);
  return <DemoTabs label={t('spacingMethod')} value={method} onChange={setMethod}
    options={[{ value: 'margin', label: 'margin' }, { value: 'gap', label: 'gap' }]} note={t('gapNote')}
    controls={<Range label={t('spacing')} value={space} min={4} max={24} step={2} unit="px" onChange={setSpace} />}>
    <div className="layout-stack">
      <div className="layout-gap-box" data-method={method} style={{ gap: method === 'gap' ? space : 0 }}>
        {[1, 2, 3].map(item => <div key={item} className="layout-gap-item"
          style={{ marginInlineEnd: method === 'margin' ? space : 0 }}>{item}</div>)}
        {method === 'margin' && <span className="layout-gap-trailing" style={{ width: space }} aria-hidden />}
      </div>
      <code className="layout-readout">{method === 'gap' ? `gap: ${space}px` : `margin-inline-end: ${space}px`}</code>
    </div>
  </DemoTabs>;
}

export function NegativeSpaceDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [space, setSpace] = useState(2);
  return <DemoFrame note={t('spaceNote')}
    controls={<Range label={t('breathingRoom')} value={space} min={2} max={20} step={2} unit="px" onChange={setSpace} />}>
    <div className="layout-space-card" style={{ padding: space, gap: Math.max(2, Math.round(space * 0.7)) }}>
      <div className="layout-space-head">
        <span className="layout-space-badge">{t('spaceBadge')}</span>
        <strong>{t('spaceTitle')}</strong>
      </div>
      <p>{t('spaceBody')}</p>
      <div className="layout-space-footer" style={{ paddingTop: Math.max(2, Math.round(space * 0.5)) }}>
        <span className="layout-pill">{t('spaceAction')}</span>
      </div>
    </div>
  </DemoFrame>;
}

export function FlexboxDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [direction, setDirection] = useState<'row' | 'column'>('row');
  const [grow, setGrow] = useState(1);
  return <DemoTabs label={t('direction')} value={direction} onChange={setDirection}
    options={(['row', 'column'] as const).map(value => ({ value, label: t(value) }))} note={t('flexNote')}
    controls={<Range label={t('flexGrow')} value={grow} min={0} max={3} step={1} onChange={setGrow} />}>
    <div className="layout-stack">
      <div className="layout-flex-box" data-direction={direction} style={{ flexDirection: direction }}>
        <span className="layout-flex-item">A</span>
        <span className="layout-flex-item layout-flex-accent" data-grow-item="true" style={{ flexGrow: grow }}>B · {grow}</span>
        <span className="layout-flex-item layout-flex-peer" style={{ flexGrow: 1 }}>C · 1</span>
      </div>
      <code className="layout-readout">{direction === 'row' ? '→ row' : '↓ column'} · B:C = {grow}:1</code>
    </div>
  </DemoTabs>;
}

export function AutoLayoutDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [direction, setDirection] = useState<'row' | 'column'>('row');
  const [count, setCount] = useState(2);
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const labels = [t('autoItem1'), t('autoItem2'), t('autoItem3')];

  useEffect(() => {
    if (!frame) return;
    const measure = () => {
      const rect = frame.getBoundingClientRect();
      setSize({ width: Math.round(rect.width), height: Math.round(rect.height) });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [frame, direction, count]);

  return <DemoTabs label={t('direction')} value={direction} onChange={setDirection}
    options={(['row', 'column'] as const).map(value => ({ value, label: t(value) }))} note={t('autoNote')}
    controls={<Range label={t('itemCount')} value={count} min={1} max={3} step={1} onChange={setCount} />}>
    <div className="layout-stack">
      <div className="layout-auto-canvas">
        <div className="layout-auto-frame" ref={setFrame} data-direction={direction} style={{ flexDirection: direction }}>
          <span className="layout-auto-handle layout-auto-tl" aria-hidden />
          <span className="layout-auto-handle layout-auto-tr" aria-hidden />
          <span className="layout-auto-handle layout-auto-bl" aria-hidden />
          <span className="layout-auto-handle layout-auto-br" aria-hidden />
          {labels.slice(0, count).map((label, index) => <span key={index} className="layout-auto-chip">{label}</span>)}
        </div>
      </div>
      <code className="layout-auto-pill">{size.width > 0 ? `${size.width} × ${size.height}` : 'Hug'} · Hug</code>
    </div>
  </DemoTabs>;
}
