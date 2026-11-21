'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoTabs } from '../controls';

export function EmptyStateDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'deadEnd' | 'helpful'>('deadEnd');
  return <DemoTabs label={t('emptyMode')} value={mode} onChange={setMode}
    options={[{ value: 'deadEnd', label: t('deadEnd') }, { value: 'helpful', label: t('guidedEmpty') }]}
    note={t('emptyNote')}>
    <div className="ia-state-box" data-mode={mode}>
      {mode === 'deadEnd' ? <span className="ia-dead-text">{t('noData')}</span> : <>
        <strong>{t('emptyHeading')}</strong>
        <p>{t('emptyBody')}</p>
        <span className="ia-primary-pill">{t('emptyAction')}</span>
      </>}
    </div>
  </DemoTabs>;
}

export function ErrorStateDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'vague' | 'recoverable'>('vague');
  return <DemoTabs label={t('errorMode')} value={mode} onChange={setMode}
    options={[{ value: 'vague', label: t('vagueError') }, { value: 'recoverable', label: t('withRecovery') }]}
    note={t('errorNote')}>
    <div className="ia-state-box ia-error-box" data-mode={mode}>
      {mode === 'vague' ? <code className="ia-alert-text">Error 500</code> : <>
        <strong>{t('errorHeading')}</strong>
        <p>{t('errorBody')}</p>
        <span className="ia-primary-pill">{t('retryAction')}</span>
      </>}
    </div>
  </DemoTabs>;
}

export function OnboardingDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'tour' | 'action'>('action');
  const [done, setDone] = useState(false);
  return <DemoTabs label={t('onboardingMode')} value={mode}
    onChange={value => { setMode(value); setDone(false); }}
    options={[{ value: 'tour', label: t('tourSlides') }, { value: 'action', label: t('firstAction') }]}
    note={t('onboardingNote')}>
    <div className="ia-state-box" data-mode={mode}>
      {mode === 'tour' ? <>
        <code className="ia-readout">1 / 6</code>
        <strong>{t('tourTitle')}</strong>
        <p>{t('tourBody')}</p>
      </> : <>
        <strong>{done ? t('onboardingDone') : t('onboardingPrompt')}</strong>
        <Button variant={done ? 'outline' : 'default'} size="sm" onClick={() => setDone(value => !value)}>
          {t(done ? 'onboardingReset' : 'onboardingCta')}
        </Button>
      </>}
    </div>
  </DemoTabs>;
}

export function ConfirmationDialogDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'vague' | 'explicit'>('vague');
  return <DemoTabs label={t('dialogMode')} value={mode} onChange={setMode}
    options={[{ value: 'vague', label: t('vaguePrompt') }, { value: 'explicit', label: t('explicitPrompt') }]}
    note={t('dialogNote')}>
    <div className="ia-dialog" data-mode={mode}>
      <strong>{t(mode === 'vague' ? 'vagueQuestion' : 'explicitQuestion')}</strong>
      {mode === 'explicit' && <p>{t('explicitLoss')}</p>}
      <div className="ia-dialog-actions" data-spread={mode === 'explicit'}>
        <span className="ia-btn-safe">{t('cancel')}</span>
        <span className="ia-btn-danger">{t(mode === 'vague' ? 'confirmYes' : 'deleteForever')}</span>
      </div>
    </div>
  </DemoTabs>;
}

export function WayfindingDemo() {
  const t = useTranslations('Vocabulary.iaPreview');
  const [mode, setMode] = useState<'missing' | 'oriented'>('oriented');
  return <DemoTabs label={t('wayfindingMode')} value={mode} onChange={setMode}
    options={[{ value: 'missing', label: t('noSignals') }, { value: 'oriented', label: t('fullSignals') }]}
    note={t('wayfindingNote')}>
    <div className="ia-wayfinding" data-mode={mode}>
      {mode === 'oriented' && <>
        <code className="ia-url">/docs/billing/invoices</code>
        <div className="ia-wf-nav">
          <span>{t('wfNav1')}</span>
          <span data-active="true">{t('wfNav2')}</span>
          <span>{t('wfNav3')}</span>
        </div>
      </>}
      <div className="ia-wf-page">
        <strong>{mode === 'oriented' ? t('wfTitle') : t('wfGeneric')}</strong>
        <span className="ia-line" aria-hidden />
      </div>
    </div>
  </DemoTabs>;
}
