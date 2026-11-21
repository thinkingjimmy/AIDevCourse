'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoFrame, DemoTabs } from '../controls';

export function OptimisticUpdateDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [outcome, setOutcome] = useState<'succeed' | 'fail'>('succeed');
  const [liked, setLiked] = useState(false);
  const [status, setStatus] = useState<'idle' | 'syncing' | 'saved' | 'rolledBack'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const toggle = () => {
    if (timer.current) clearTimeout(timer.current);
    const previous = liked;
    setLiked(!previous);
    setStatus('syncing');
    timer.current = setTimeout(() => {
      if (outcome === 'fail') {
        setLiked(previous);
        setStatus('rolledBack');
      } else {
        setStatus('saved');
      }
    }, 450);
  };

  return <DemoTabs label={t('requestOutcome')} value={outcome}
    onChange={value => { setOutcome(value); setStatus('idle'); }}
    options={[{ value: 'succeed', label: t('serverOk') }, { value: 'fail', label: t('serverFail') }]}
    note={t('optimisticNote')}>
    <div className="ix-stack">
      <Button variant={liked ? 'default' : 'outline'} aria-pressed={liked} onClick={toggle} className="ix-like-btn">
        <span aria-hidden>{liked ? '♥' : '♡'}</span>
        <span>{liked ? 13 : 12}</span>
      </Button>
      <output className="ix-readout" data-alert={status === 'rolledBack'} aria-live="polite">
        {t(`optimisticStatus.${status}`)}
      </output>
    </div>
  </DemoTabs>;
}

export function DebounceDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [query, setQuery] = useState('');
  const [rawCalls, setRawCalls] = useState(0);
  const [debouncedCalls, setDebouncedCalls] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const handleInput = (value: string) => {
    setQuery(value);
    setRawCalls(count => count + 1);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setDebouncedCalls(count => count + 1), 300);
  };

  const simulateBurst = () => {
    const word = 'design';
    setQuery(word);
    setRawCalls(count => count + word.length);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setDebouncedCalls(count => count + 1), 300);
  };

  return <DemoFrame note={t('debounceNote')}
    controls={<Button variant="outline" size="sm" onClick={simulateBurst}>{t('simulateTyping')}</Button>}>
    <div className="ix-debounce">
      <input className="ix-debounce-input" type="text" value={query} aria-label={t('searchInput')}
        placeholder={t('typeHere')} onChange={event => handleInput(event.target.value)} />
      <div className="ix-debounce-counts">
        <div>
          <span>{t('immediate')}</span>
          <strong data-counter="raw">{rawCalls}</strong>
        </div>
        <div>
          <span>300ms</span>
          <strong data-counter="debounced">{debouncedCalls}</strong>
        </div>
      </div>
    </div>
  </DemoFrame>;
}

export function CopyToClipboardDemo() {
  const t = useTranslations('Vocabulary.interactionPreview');
  const [mode, setMode] = useState<'silent' | 'confirmed'>('confirmed');
  const [copied, setCopied] = useState(false);
  const [clicks, setClicks] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const copy = () => {
    void navigator.clipboard?.writeText('npm i design-tokens').catch(() => {});
    setClicks(count => count + 1);
    if (mode === 'confirmed') {
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    }
  };

  return <DemoTabs label={t('copyMode')} value={mode}
    onChange={value => { setMode(value); setCopied(false); setClicks(0); }}
    options={[{ value: 'silent', label: t('noFeedback') }, { value: 'confirmed', label: t('withFeedback') }]}
    note={t('copyNote')}>
    <div className="ix-stack">
      <div className="ix-copy-box">
        <code>npm i tokens</code>
        <Button variant="outline" size="sm" onClick={copy} data-copied={copied}>
          {copied ? `✓ ${t('copied')}` : t('copy')}
        </Button>
      </div>
      <output className="ix-readout" aria-live="polite">
        {t('copyAttempts', { count: clicks })}
      </output>
    </div>
  </DemoTabs>;
}
