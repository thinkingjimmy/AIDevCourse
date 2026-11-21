'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoTabs } from '../controls';

export function ProgressiveDisclosureDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'all' | 'progressive'>('progressive');
  const [expanded, setExpanded] = useState(false);
  const showAdvanced = mode === 'all' || expanded;
  return <DemoTabs label={t('disclosureMode')} value={mode}
    onChange={value => { setMode(value); setExpanded(false); }}
    options={[{ value: 'all', label: t('everythingShown') }, { value: 'progressive', label: t('progressive') }]}
    note={t('disclosureNote')}>
    <div className="ia-card" data-mode={mode}>
      <div className="ia-row"><span>{t('exportFormat')}</span><code>PNG</code></div>
      {mode === 'progressive' && <Button variant="ghost" size="sm" className="ia-toggle" aria-expanded={expanded}
        onClick={() => setExpanded(value => !value)}>
        {t(expanded ? 'hideAdvanced' : 'showAdvanced')}
      </Button>}
      {showAdvanced && <div className="ia-advanced">
        <div className="ia-row"><span>{t('colorProfile')}</span><code>P3</code></div>
        <div className="ia-row"><span>{t('dpiScale')}</span><code>2×</code></div>
      </div>}
    </div>
  </DemoTabs>;
}

export function NavigationDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'internal' | 'user'>('internal');
  const items = mode === 'internal' ? ['navJargon1', 'navJargon2', 'navJargon3'] : ['navUser1', 'navUser2', 'navUser3'];
  return <DemoTabs label={t('navLabels')} value={mode} onChange={setMode}
    options={[{ value: 'internal', label: t('internalTerms') }, { value: 'user', label: t('userTerms') }]}
    note={t('navNote')}>
    <div className="ia-nav-bar" data-mode={mode}>
      {items.map((key, index) => <span key={key} data-active={index === 0}>{t(key)}</span>)}
    </div>
  </DemoTabs>;
}

export function MentalModelDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'mismatch' | 'matched'>('mismatch');
  return <DemoTabs label={t('modelFit')} value={mode} onChange={setMode}
    options={[{ value: 'mismatch', label: t('systemModel') }, { value: 'matched', label: t('userModel') }]}
    note={t('mentalNote')}>
    <div className="ia-card" data-mode={mode}>
      <span className="ia-kicker">{t('findDeleted')}</span>
      <code className="ia-path" data-alert={mode === 'mismatch'}>
        {mode === 'mismatch' ? t('mentalPathBad') : t('mentalPathGood')}
      </code>
    </div>
  </DemoTabs>;
}

export function HierarchyDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'flat' | 'ranked'>('flat');
  return <DemoTabs label={t('hierarchyMode')} value={mode} onChange={setMode}
    options={[{ value: 'flat', label: t('equalWeight') }, { value: 'ranked', label: t('clearHierarchy') }]}
    note={t('hierarchyNote')}>
    <div className="ia-hierarchy" data-mode={mode}>
      <span className="ia-h-title">{t('planTitle')}</span>
      <span className="ia-h-meta">{t('planMeta')}</span>
      <span className="ia-h-cta">{t('planAction')}</span>
    </div>
  </DemoTabs>;
}

export function DepthDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'deep' | 'shallow'>('deep');
  const levels = mode === 'deep'
    ? [t('lvl1'), t('lvl2'), t('lvl3'), t('lvl4'), t('lvl5')]
    : [t('lvl1'), t('lvl5')];
  return <DemoTabs label={t('navDepth')} value={mode} onChange={setMode}
    options={[{ value: 'deep', label: t('fiveLevels') }, { value: 'shallow', label: t('twoLevels') }]}
    note={t('depthNote')}>
    <div className="ia-stack">
      <div className="ia-crumbs" data-deep={mode === 'deep'}>
        {levels.map((label, index) => <span key={index} className="ia-crumb">{index > 0 ? '› ' : ''}{label}</span>)}
      </div>
      <code className="ia-readout" data-alert={mode === 'deep'}>{t('clicksNeeded', { count: levels.length })}</code>
    </div>
  </DemoTabs>;
}
