'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoFrame, DemoTabs } from '../controls';

export function BadgeDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [count, setCount] = useState(3);
  return <DemoFrame note={t('badgeNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setCount(value => value >= 9 ? 1 : value + 1)}>
      {t('addUnread')}
    </Button>}>
    <div className="cm-badge-anchor">
      <span className="cm-badge-host">{t('inbox')}</span>
      <span className="cm-badge-count">{count}</span>
    </div>
  </DemoFrame>;
}

export function TagDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const initial = ['Design', 'UI', 'Tokens'] as const;
  const [tags, setTags] = useState<string[]>([...initial]);
  return <DemoFrame note={t('tagNote')}
    controls={tags.length < initial.length ? <Button variant="outline" size="sm" onClick={() => setTags([...initial])}>{t('reset')}</Button> : undefined}>
    <div className="cm-tags">
      {tags.map(tag => <button key={tag} type="button" className="cm-tag"
        onClick={() => setTags(list => list.filter(item => item !== tag))}>
        <span>{tag}</span>
        <span aria-hidden>×</span>
      </button>)}
      {!tags.length && <span className="cm-readout">{t('allRemoved')}</span>}
    </div>
  </DemoFrame>;
}

export function AvatarDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [mode, setMode] = useState<'image' | 'fallback'>('image');
  return <DemoTabs label={t('avatarMode')} value={mode} onChange={setMode}
    options={[{ value: 'image', label: t('avatarPhoto') }, { value: 'fallback', label: t('avatarFallback') }]}
    note={t('avatarNote')}>
    <div className="cm-avatar" data-mode={mode}>
      {mode === 'image' ? <svg viewBox="0 0 40 40" className="cm-avatar-svg" aria-hidden>
        <rect width="40" height="40" fill="var(--color-brand-soft)" />
        <circle cx="20" cy="15" r="7" fill="var(--color-brand)" />
        <path d="M8 38c2-8 22-8 24 0" fill="var(--color-brand)" />
      </svg> : <span>AK</span>}
    </div>
  </DemoTabs>;
}

export function CardComponentDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [mode, setMode] = useState<'matched' | 'nested'>('nested');
  return <DemoTabs label={t('cardRadius')} value={mode} onChange={setMode}
    options={[{ value: 'matched', label: '16px / 16px' }, { value: 'nested', label: '16px / 8px' }]}
    note={t('cardNote')}>
    <div className="cm-card-outer" style={{ borderRadius: 16, padding: 8 }}>
      <div className="cm-card-media" style={{ borderRadius: mode === 'nested' ? 8 : 16 }} aria-hidden />
      <strong>{t('cardTitle')}</strong>
    </div>
  </DemoTabs>;
}

export function DataTableDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [mode, setMode] = useState<'plain' | 'tabular'>('tabular');
  return <DemoTabs label={t('tableAlign')} value={mode} onChange={setMode}
    options={[{ value: 'plain', label: t('leftPlain') }, { value: 'tabular', label: t('rightTabular') }]}
    note={t('tableNote')}>
    <table className="cm-table" data-mode={mode}>
      <thead><tr><th>{t('itemCol')}</th><th>{t('amountCol')}</th></tr></thead>
      <tbody>
        <tr><td>Plan A</td><td>$111.00</td></tr>
        <tr><td>Plan B</td><td>$1,288.50</td></tr>
        <tr><td>Plan C</td><td>$49.00</td></tr>
      </tbody>
    </table>
  </DemoTabs>;
}

export function SeparatorDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [mode, setMode] = useState<'lines' | 'space'>('space');
  return <DemoTabs label={t('dividerMode')} value={mode} onChange={setMode}
    options={[{ value: 'lines', label: t('manyLines') }, { value: 'space', label: t('spacingInstead') }]}
    note={t('separatorNote')}>
    <div className="cm-sep-list" data-mode={mode}>
      <span>{t('sepItem1')}</span>
      <span>{t('sepItem2')}</span>
      <span>{t('sepItem3')}</span>
    </div>
  </DemoTabs>;
}
