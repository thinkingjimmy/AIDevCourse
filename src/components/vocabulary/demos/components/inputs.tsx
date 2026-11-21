'use client';
import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';
import { DemoFrame, DemoTabs, Range } from '../controls';

export function ButtonDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [state, setState] = useState<'default' | 'hover' | 'disabled' | 'loading'>('default');
  return <DemoTabs label={t('buttonState')} value={state} onChange={setState}
    options={(['default', 'hover', 'disabled', 'loading'] as const).map(value => ({ value, label: t(`btnState.${value}`) }))}
    note={t('buttonNote')}>
    <div className="cm-btn-row">
      <span className="cm-btn-primary" data-state={state}>
        {state === 'loading' ? `${t('saving')}…` : t('save')}
      </span>
      <span className="cm-btn-secondary">{t('cancel')}</span>
    </div>
  </DemoTabs>;
}

export function InputDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [state, setState] = useState<'default' | 'focus' | 'error' | 'disabled'>('focus');
  const id = useId();
  return <DemoTabs label={t('inputState')} value={state} onChange={setState}
    options={(['default', 'focus', 'error', 'disabled'] as const).map(value => ({ value, label: t(`fieldState.${value}`) }))}
    note={t('inputNote')}>
    <div className="cm-field" data-state={state}>
      <label htmlFor={id}>{t('emailLabel')}</label>
      <input id={id} type="text" readOnly disabled={state === 'disabled'}
        value={state === 'error' ? 'alex.example' : 'alex@example.com'} />
      {state === 'error' && <span className="cm-err">{t('emailInvalid')}</span>}
    </div>
  </DemoTabs>;
}

export function TextareaDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [state, setState] = useState<'default' | 'focus' | 'error'>('default');
  const id = useId();
  return <DemoTabs label={t('textareaState')} value={state} onChange={setState}
    options={(['default', 'focus', 'error'] as const).map(value => ({ value, label: t(`fieldState.${value}`) }))}
    note={t('textareaNote')}>
    <div className="cm-field" data-state={state}>
      <label htmlFor={id}>{t('notesLabel')}</label>
      <textarea id={id} rows={3} readOnly value={t('notesSample')} />
      {state === 'error' && <span className="cm-err">{t('notesRequired')}</span>}
    </div>
  </DemoTabs>;
}

export function SelectDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [choice, setChoice] = useState('comfortable');
  const id = useId();
  return <DemoFrame note={t('selectNote')}>
    <div className="cm-field">
      <label htmlFor={id}>{t('densityLabel')}</label>
      <select id={id} className="cm-select" value={choice} onChange={event => setChoice(event.target.value)}>
        <option value="compact">{t('compact')}</option>
        <option value="comfortable">{t('comfortable')}</option>
        <option value="spacious">{t('spacious')}</option>
      </select>
    </div>
  </DemoFrame>;
}

export function CheckboxDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [checked, setChecked] = useState(true);
  const id = useId();
  return <DemoFrame note={t('checkboxNote')}>
    <div className="cm-stack">
      <label htmlFor={id} className="cm-check-row">
        <input id={id} type="checkbox" checked={checked} onChange={event => setChecked(event.target.checked)} />
        <span>{t('agreeTerms')}</span>
      </label>
      <code className="cm-readout">{t(checked ? 'stateChecked' : 'stateUnchecked')}</code>
    </div>
  </DemoFrame>;
}

export function RadioGroupDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [value, setValue] = useState<'monthly' | 'annual'>('annual');
  const group = useId();
  return <DemoFrame note={t('radioNote')}>
    <fieldset className="cm-radio-group">
      <legend className="sr-only">{t('billingCycle')}</legend>
      {(['monthly', 'annual'] as const).map(option => <label key={option} className="cm-check-row" data-selected={value === option}>
        <input type="radio" name={group} value={option} checked={value === option} onChange={() => setValue(option)} />
        <span>{t(option)}</span>
      </label>)}
    </fieldset>
  </DemoFrame>;
}

export function SwitchDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [enabled, setEnabled] = useState(true);
  return <DemoFrame note={t('switchNote')}>
    <div className="cm-switch-row">
      <span>{t('autoSave')}</span>
      <button type="button" role="switch" aria-checked={enabled} aria-label={t('autoSave')}
        className="cm-switch" onClick={() => setEnabled(value => !value)}>
        <span aria-hidden />
      </button>
    </div>
  </DemoFrame>;
}

export function SliderComponentDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [volume, setVolume] = useState(64);
  return <DemoFrame note={t('sliderNote')}
    controls={<Range label={t('volume')} value={volume} min={0} max={100} step={2} unit="%" onChange={setVolume} />}>
    <div className="cm-slider-preview">
      <div className="cm-slider-meter" aria-hidden><span style={{ width: `${volume}%` }} /></div>
      <code>{volume}%</code>
    </div>
  </DemoFrame>;
}
