'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoTabs } from '../controls';

export function GridDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [columns, setColumns] = useState<'12' | '8'>('12');
  const count = Number(columns);
  const mainSpan = count === 12 ? 8 : 5;
  const sideSpan = count === 12 ? 4 : 3;
  const cards = count === 12 ? 3 : 2;
  return <DemoTabs label={t('gridColumns')} value={columns} onChange={setColumns}
    options={[{ value: '12', label: t('twelveCols') }, { value: '8', label: t('eightCols') }]} note={t('gridNote')}>
    <div className="layout-grid-frame" data-columns={columns}>
      <div className="layout-grid-indices" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }} aria-hidden>
        {Array.from({ length: count }, (_, index) => <span key={index}>{index + 1}</span>)}
      </div>
      <div className="layout-grid-body">
        <div className="layout-grid-guides" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }} aria-hidden>
          {Array.from({ length: count }, (_, index) => <span key={index} />)}
        </div>
        <div className="layout-grid-blocks" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
          <div className="layout-grid-block" style={{ gridColumn: '1 / -1' }}>{t('gridHeader')}</div>
          <div className="layout-grid-block layout-grid-primary" style={{ gridColumn: `span ${mainSpan}` }}>{t('gridMain')} · {mainSpan}</div>
          <div className="layout-grid-block" style={{ gridColumn: `span ${sideSpan}` }}>{sideSpan}</div>
          {Array.from({ length: cards }, (_, index) => <div key={index} className="layout-grid-block" style={{ gridColumn: 'span 4' }}>4</div>)}
        </div>
      </div>
    </div>
  </DemoTabs>;
}

export function AsymmetryDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [balance, setBalance] = useState<'symmetric' | 'asymmetric'>('symmetric');
  const asymmetric = balance === 'asymmetric';
  return <DemoTabs label={t('balanceMode')} value={balance} onChange={setBalance}
    options={(['symmetric', 'asymmetric'] as const).map(value => ({ value, label: t(value) }))} note={t('asymmetryNote')}>
    <div className="layout-asymmetry-grid" data-balance={balance}>
      <div className="layout-asymmetry-lead">
        <span className="layout-asymmetry-shape" aria-hidden />
        <span>{t('asymmetryLead')}</span>
      </div>
      <div className="layout-asymmetry-side">
        {asymmetric && <code className="layout-asymmetry-index">04</code>}
        <div className="layout-asymmetry-caption">
          <strong>{t('asymmetrySide')}</strong>
          <span className="layout-asymmetry-bar" aria-hidden />
          <span className="layout-asymmetry-bar layout-asymmetry-short" aria-hidden />
        </div>
      </div>
    </div>
  </DemoTabs>;
}

export function BaselineGridDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [mode, setMode] = useState<'off' | 'aligned'>('off');
  const aligned = mode === 'aligned';
  return <DemoTabs label={t('baselineMode')} value={mode} onChange={setMode}
    options={[{ value: 'off', label: t('freeSpacing') }, { value: 'aligned', label: t('baselineAligned') }]} note={t('baselineNote')}>
    <div className="layout-stack">
      <div className="layout-baseline-frame" data-aligned={aligned}>
        <div className="layout-baseline-columns">
          <div className="layout-baseline-col">
            <strong className="layout-baseline-heading"
              style={{ lineHeight: aligned ? '20px' : '24px', marginBottom: aligned ? '20px' : '11px' }}>
              {t('baselineHeading')}
            </strong>
            <p className="layout-baseline-body" style={{ lineHeight: '20px' }}>{t('baselineLeft')}</p>
          </div>
          <div className="layout-baseline-col">
            <p className="layout-baseline-body" style={{ lineHeight: '20px' }}>{t('baselineRight')}</p>
          </div>
        </div>
      </div>
      <code className="layout-readout">20px {aligned ? '× 2 = 40px' : '≠ 35px'}</code>
    </div>
  </DemoTabs>;
}

export function ZIndexDemo() {
  const t = useTranslations('Vocabulary.layoutPreview');
  const [mode, setMode] = useState<'behind' | 'above'>('behind');
  const z = mode === 'above' ? 10 : 0;
  return <DemoTabs label={t('stackingOrder')} value={mode} onChange={setMode}
    options={[{ value: 'behind', label: 'z-index: 0' }, { value: 'above', label: 'z-index: 10' }]} note={t('zNote')}>
    <div className="layout-z-stage" data-stacking={mode}>
      <div className="layout-z-trigger-wrap" style={{ zIndex: z }}>
        <div className="layout-z-trigger">{t('zTrigger')}</div>
        <div className="layout-z-dropdown" data-layer="dropdown">
          <span>{t('zOption1')}</span>
          <span>{t('zOption2')}</span>
          <code>z-index: {z}</code>
        </div>
      </div>
      <div className="layout-z-card" data-layer="card">
        <strong>{t('zCard')}</strong>
        <code>z-index: 1</code>
      </div>
    </div>
  </DemoTabs>;
}
