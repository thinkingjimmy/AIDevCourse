'use client';
import { useState, type CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { DemoTabs } from '../controls';

export function DesignSystemDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [mode, setMode] = useState<'drifted' | 'shared'>('shared');
  return <DemoTabs label={t('systemMode')} value={mode} onChange={setMode}
    options={[{ value: 'drifted', label: t('drifted') }, { value: 'shared', label: t('sharedSystem') }]}
    note={t('designSystemNote')}>
    <div className="tl-ds-row" data-mode={mode}>
      <span className="tl-ds-btn tl-ds-a">{t('save')}</span>
      <span className="tl-ds-btn tl-ds-b">{t('publish')}</span>
      <span className="tl-ds-btn tl-ds-c">{t('share')}</span>
    </div>
  </DemoTabs>;
}

export function SourceOfTruthDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [source, setSource] = useState<'figma' | 'code'>('code');
  return <DemoTabs label={t('truthLocation')} value={source} onChange={setSource}
    options={[{ value: 'figma', label: 'Figma' }, { value: 'code', label: t('codebase') }]}
    note={t('sourceNote')}>
    <div className="tl-truth" data-source={source}>
      <div className="tl-truth-node" data-active={source === 'figma'}>
        <strong>Figma</strong>
        <span>{t(source === 'figma' ? 'canonical' : 'reference')}</span>
      </div>
      <span aria-hidden>{source === 'code' ? '←' : '→'}</span>
      <div className="tl-truth-node" data-active={source === 'code'}>
        <strong>{t('codebase')}</strong>
        <span>{t(source === 'code' ? 'canonical' : 'syncedFromDesign')}</span>
      </div>
    </div>
  </DemoTabs>;
}

export function VariablesDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [theme, setTheme] = useState<'forest' | 'cobalt'>('forest');
  const accent = theme === 'forest' ? '#31564b' : '#2d4f8f';
  const style = { '--tl-accent': accent } as CSSProperties;
  return <DemoTabs label={t('variableValue')} value={theme} onChange={setTheme}
    options={[{ value: 'forest', label: '#31564b' }, { value: 'cobalt', label: '#2d4f8f' }]}
    note={t('variablesNote')}>
    <div className="tl-stack" style={style}>
      <div className="tl-var-group">
        <span className="tl-var-badge">{t('statusNew')}</span>
        <span className="tl-var-btn">{t('save')}</span>
        <span className="tl-var-ring" aria-hidden />
      </div>
      <code className="tl-readout">--accent: {accent}</code>
    </div>
  </DemoTabs>;
}

export function TokensDemo() {
  const t = useTranslations('Vocabulary.toolsPreview');
  const [platform, setPlatform] = useState<'figma' | 'css' | 'ios'>('css');
  const snippet = platform === 'figma' ? 'spacing / 4 → 16'
    : platform === 'css' ? 'gap: var(--spacing-4);'
      : 'Spacing.space4 // 16pt';
  return <DemoTabs label={t('tokenPlatform')} value={platform} onChange={setPlatform}
    options={[{ value: 'figma', label: 'Figma' }, { value: 'css', label: 'CSS' }, { value: 'ios', label: 'iOS' }]}
    note={t('tokensNote')}>
    <div className="tl-stack" data-platform={platform}>
      <div className="tl-token-box">
        <code>--spacing-4</code>
        <span>16px</span>
      </div>
      <code className="tl-readout">{snippet}</code>
    </div>
  </DemoTabs>;
}
