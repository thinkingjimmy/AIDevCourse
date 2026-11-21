'use client';
import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoFrame, DemoTabs, Range } from '../controls';

export function SkeletonComponentDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [state, setState] = useState<'loading' | 'loaded'>('loading');
  return <DemoTabs label={t('loadState')} value={state} onChange={setState}
    options={[{ value: 'loading', label: t('skeletonState') }, { value: 'loaded', label: t('loadedState') }]}
    note={t('skeletonNote')}>
    <div className="cm-skel-card">
      {state === 'loading' ? <>
        <span className="cm-skel-dot" aria-hidden />
        <div className="cm-skel-lines"><span className="cm-skeleton-bar" /><span className="cm-skeleton-bar cm-short" /></div>
      </> : <>
        <span className="cm-avatar cm-avatar-sm">AK</span>
        <div className="cm-skel-copy"><strong>Alex Kim</strong><span>{t('roleLabel')}</span></div>
      </>}
    </div>
  </DemoTabs>;
}

export function SpinnerDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [context, setContext] = useState<'action' | 'page'>('action');
  return <DemoTabs label={t('spinnerContext')} value={context} onChange={setContext}
    options={[{ value: 'action', label: t('actionWait') }, { value: 'page', label: t('pageWait') }]}
    note={t('spinnerNote')}>
    <div className="cm-stack" data-context={context}>
      <div className="cm-spinner-box">
        <span className="cm-spinner" aria-hidden />
        <span>{t(context === 'action' ? 'saving' : 'loadingPage')}</span>
      </div>
      <code className="cm-readout" data-alert={context === 'page'}>
        {t(context === 'action' ? 'spinnerGood' : 'spinnerUseSkeleton')}
      </code>
    </div>
  </DemoTabs>;
}

const frameworks = ['React', 'Vue', 'Svelte', 'Solid'] as const;

export function ComboboxDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('React');
  const id = useId();
  const matches = frameworks.filter(item => item.toLowerCase().includes(query.trim().toLowerCase()));
  return <DemoFrame note={t('comboboxNote')}>
    <div className="cm-combobox">
      <input id={id} type="text" value={query} aria-label={t('filterOptions')}
        placeholder={selected} onChange={event => setQuery(event.target.value)} />
      <div className="cm-combo-list">
        {matches.map(item => <button key={item} type="button" data-selected={selected === item}
          onClick={() => { setSelected(item); setQuery(''); }}>{item}</button>)}
      </div>
    </div>
  </DemoFrame>;
}

export function CommandMenuDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [query, setQuery] = useState('');
  const [ran, setRan] = useState('');
  const actions = [
    { id: 'new', label: t('cmdNew'), key: 'N' },
    { id: 'theme', label: t('cmdTheme'), key: 'T' },
    { id: 'export', label: t('cmdExport'), key: 'E' },
  ].filter(item => item.label.toLowerCase().includes(query.trim().toLowerCase()));
  return <DemoFrame note={t('commandNote')}>
    <div className="cm-command">
      <div className="cm-cmd-head">
        <input type="text" value={query} aria-label={t('cmdPlaceholder')} placeholder={t('cmdPlaceholder')}
          onChange={event => setQuery(event.target.value)} />
        <code>⌘K</code>
      </div>
      <div className="cm-cmd-list">
        {actions.map(action => <button key={action.id} type="button" onClick={() => setRan(action.label)}>
          <span>{action.label}</span>
          <code>⌘{action.key}</code>
        </button>)}
      </div>
      {ran && <code className="cm-readout">{t('cmdRan', { action: ran })}</code>}
    </div>
  </DemoFrame>;
}

export function ProgressDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [value, setValue] = useState(65);
  return <DemoFrame note={t('progressNote')}
    controls={<Range label={t('completion')} value={value} min={0} max={100} step={5} unit="%" onChange={setValue} />}>
    <div className="cm-progress-wrap">
      <div className="cm-progress-bar" role="progressbar" aria-label={t('completion')} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${value}%` }} />
      </div>
      <code>{value}%</code>
    </div>
  </DemoFrame>;
}

export function EmptyStateComponentDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [mode, setMode] = useState<'blank' | 'guided'>('guided');
  return <DemoTabs label={t('emptyCompMode')} value={mode} onChange={setMode}
    options={[{ value: 'blank', label: t('blankEmpty') }, { value: 'guided', label: t('guidedEmpty') }]}
    note={t('emptyCompNote')}>
    <div className="cm-empty" data-mode={mode}>
      {mode === 'blank' ? <span>{t('noItemsFound')}</span> : <>
        <strong>{t('emptyCompTitle')}</strong>
        <p>{t('emptyCompBody')}</p>
        <span className="cm-btn-primary">{t('emptyCompCta')}</span>
      </>}
    </div>
  </DemoTabs>;
}
