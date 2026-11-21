'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoTabs } from '../controls';

export function SignpostDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'without' | 'with'>('with');
  return <DemoTabs label={t('signpostMode')} value={mode} onChange={setMode}
    options={[{ value: 'without', label: t('noSignpost') }, { value: 'with', label: t('withSignpost') }]}
    note={t('signpostNote')}>
    <div className="ia-card" data-mode={mode}>
      {mode === 'with' && <div className="ia-signpost-head">
        <code>{t('stepSignpost')}</code>
        <strong>{t('signpostTitle')}</strong>
      </div>}
      <div className="ia-field-row">{t('field1')}</div>
      <div className="ia-field-row">{t('field2')}</div>
    </div>
  </DemoTabs>;
}

export function LabellingDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'internal' | 'clear'>('internal');
  return <DemoTabs label={t('labelChoice')} value={mode} onChange={setMode}
    options={[{ value: 'internal', label: t('internalLabel') }, { value: 'clear', label: t('userLabel') }]}
    note={t('labellingNote')}>
    <div className="ia-card" data-mode={mode}>
      <div className="ia-row">
        <span>{t('menuLabel')}</span>
        <strong>{t(mode === 'internal' ? 'badLabel' : 'goodLabel')}</strong>
      </div>
      <code className="ia-readout" data-alert={mode === 'internal'}>
        {t(mode === 'internal' ? 'searchQuerySignal' : 'directBrowseSignal')}
      </code>
    </div>
  </DemoTabs>;
}

export function SearchEscapeDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'buried' | 'surfaced'>('buried');
  const searchShare = mode === 'buried' ? 68 : 9;
  return <DemoTabs label={t('findability')} value={mode} onChange={setMode}
    options={[{ value: 'buried', label: t('buriedInNav') }, { value: 'surfaced', label: t('surfacedInNav') }]}
    note={t('searchEscapeNote')}>
    <div className="ia-card" data-mode={mode}>
      <div className="ia-row">
        <span>{t('searchFallback')}</span>
        <strong data-alert={mode === 'buried'}>{searchShare}%</strong>
      </div>
      <div className="ia-meter" aria-hidden>
        <span style={{ width: `${searchShare}%` }} data-alert={mode === 'buried'} />
      </div>
      <code className="ia-readout">{t(mode === 'buried' ? 'escapeWarning' : 'escapeHealthy')}</code>
    </div>
  </DemoTabs>;
}

export function ContentInventoryDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'raw' | 'audited'>('raw');
  return <DemoTabs label={t('inventoryState')} value={mode} onChange={setMode}
    options={[{ value: 'raw', label: t('beforeAudit') }, { value: 'audited', label: t('afterAudit') }]}
    note={t('inventoryNote')}>
    <div className="ia-inventory" data-mode={mode}>
      <div className="ia-inv-row"><span>/pricing</span><code data-tag="ok">{t('invKeep')}</code></div>
      {mode === 'raw' && <div className="ia-inv-row"><span>/plans-old</span><code data-tag="warn">{t('invDuplicate')}</code></div>}
      {mode === 'raw' && <div className="ia-inv-row"><span>/promo-2023</span><code data-tag="warn">{t('invOrphan')}</code></div>}
      <div className="ia-inv-row"><span>/faq</span><code data-tag="ok">{t('invKeep')}</code></div>
    </div>
  </DemoTabs>;
}

export function CardSortingDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [view, setView] = useState<'team' | 'users'>('team');
  const groups = view === 'team'
    ? [{ title: t('csTeamA'), items: [t('csItem1'), t('csItem3')] }, { title: t('csTeamB'), items: [t('csItem2'), t('csItem4')] }]
    : [{ title: t('csUserA'), items: [t('csItem1'), t('csItem2')] }, { title: t('csUserB'), items: [t('csItem3'), t('csItem4')] }];
  return <DemoTabs label={t('sortPerspective')} value={view} onChange={setView}
    options={[{ value: 'team', label: t('teamGrouping') }, { value: 'users', label: t('userGrouping') }]}
    note={t('cardSortNote')}>
    <div className="ia-sort-grid" data-view={view}>
      {groups.map(group => <div key={group.title} className="ia-sort-col">
        <strong>{group.title}</strong>
        {group.items.map(item => <span key={item}>{item}</span>)}
      </div>)}
    </div>
  </DemoTabs>;
}
