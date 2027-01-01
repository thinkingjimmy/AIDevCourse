'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CaretDownIcon } from '@phosphor-icons/react/dist/ssr/CaretDown';
import { CheckIcon } from '@phosphor-icons/react/dist/ssr/Check';
import { cn } from '@/lib/utils';

type CardId = 'copy' | 'headless' | 'kit';
const options = ['公开可见', '仅自己可见', '凭链接查看'] as const;

export function ComponentLibraryCompare() {
  const [openCard, setOpenCard] = useState<CardId | null>(null);
  const [choice, setChoice] = useState<Record<CardId, string>>({
    copy: options[0],
    headless: options[0],
    kit: options[0],
  });
  const triggers = useRef<Record<CardId, HTMLButtonElement | null>>({ copy: null, headless: null, kit: null });

  useEffect(() => {
    if (!openCard) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const current = openCard;
      setOpenCard(null);
      triggers.current[current]?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openCard]);

  const pick = (card: CardId, value: string) => {
    setChoice((prev) => ({ ...prev, [card]: value }));
    setOpenCard(null);
    triggers.current[card]?.focus();
  };

  return (
    <figure
      data-component-library-compare
      aria-label="三种常见组件库思路的直观对比"
      lang="zh-CN"
      className="not-prose my-8 grid gap-4 md:grid-cols-3"
    >
      <Card step="01" title="代码复制进项目" note="自带清爽样式，源码在项目里，Agent 随时能改">
        <div className="w-full max-w-44">
          <button
            ref={(el) => { triggers.current.copy = el; }}
            type="button"
            data-demo-trigger="copy"
            aria-expanded={openCard === 'copy'}
            aria-haspopup="menu"
            onClick={() => setOpenCard((cur) => (cur === 'copy' ? null : 'copy'))}
            className="flex w-full cursor-pointer items-center justify-between rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <span>{choice.copy}</span>
            <CaretDownIcon size={14} aria-hidden className={cn('transition-transform', openCard === 'copy' && 'rotate-180')} />
          </button>
          {openCard === 'copy' ? (
            <div role="menu" data-demo-menu="copy" className="mt-1.5 flex flex-col gap-0.5 rounded-md border border-border bg-background p-1 shadow-sm">
              {options.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="menuitemradio"
                  aria-checked={choice.copy === item}
                  onClick={() => pick('copy', item)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-xs transition-colors',
                    choice.copy === item ? 'bg-secondary font-medium text-foreground' : 'text-foreground hover:bg-surface',
                  )}
                >
                  <span>{item}</span>
                  {choice.copy === item ? <CheckIcon size={12} aria-hidden /> : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </Card>

      <Card step="02" title="只管交互不管样式" note="默认没外观，但点选和 Esc 全做好，视觉自己定">
        <div className="w-full max-w-44">
          <button
            ref={(el) => { triggers.current.headless = el; }}
            type="button"
            data-demo-trigger="headless"
            aria-expanded={openCard === 'headless'}
            aria-haspopup="menu"
            onClick={() => setOpenCard((cur) => (cur === 'headless' ? null : 'headless'))}
            className="inline-flex cursor-pointer items-center gap-1 border border-[#767676] bg-[#efefef] px-2.5 py-0.5 font-serif text-sm text-black"
          >
            <span>{choice.headless}</span>
            <span aria-hidden className="text-xs">▾</span>
          </button>
          {openCard === 'headless' ? (
            <div role="menu" data-demo-menu="headless" className="mt-1 flex flex-col border border-[#767676] bg-white p-0.5 font-serif text-sm text-black">
              {options.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="menuitemradio"
                  aria-checked={choice.headless === item}
                  onClick={() => pick('headless', item)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between px-2 py-1 text-left text-xs',
                    choice.headless === item ? 'bg-[#e5e5e5] font-bold' : 'hover:bg-[#f2f2f2]',
                  )}
                >
                  <span>{item}</span>
                  {choice.headless === item ? <span aria-hidden>✓</span> : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </Card>

      <Card step="03" title="开箱即用全家桶" note="自带整套风格和复杂控件，做后台拿来就用">
        <div className="w-full max-w-44">
          <button
            ref={(el) => { triggers.current.kit = el; }}
            type="button"
            data-demo-trigger="kit"
            aria-expanded={openCard === 'kit'}
            aria-haspopup="menu"
            onClick={() => setOpenCard((cur) => (cur === 'kit' ? null : 'kit'))}
            className="flex w-full cursor-pointer items-center justify-between rounded-md bg-[#1677ff] px-3 py-1.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#0958d9]"
          >
            <span>{choice.kit}</span>
            <CaretDownIcon size={14} aria-hidden className={cn('transition-transform', openCard === 'kit' && 'rotate-180')} />
          </button>
          {openCard === 'kit' ? (
            <div role="menu" data-demo-menu="kit" className="mt-1.5 flex flex-col gap-0.5 rounded-lg border border-border bg-white p-1 shadow-md">
              {options.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="menuitemradio"
                  aria-checked={choice.kit === item}
                  onClick={() => pick('kit', item)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs transition-colors',
                    choice.kit === item ? 'bg-[#e6f4ff] font-medium text-[#0958d9]' : 'text-zinc-900 hover:bg-zinc-100',
                  )}
                >
                  <span>{item}</span>
                  {choice.kit === item ? <CheckIcon size={12} aria-hidden /> : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </Card>
    </figure>
  );
}

function Card({ step, title, note, children }: { step: string; title: string; note: string; children: ReactNode }) {
  return (
    <section
      aria-label={`${step} ${title}`}
      className="flex min-w-0 flex-col overflow-hidden rounded-sm border border-border bg-background"
    >
      <header className="border-b border-border px-4 py-3">
        <p className="m-0 flex items-baseline gap-2 text-sm font-semibold text-foreground">
          <span className="font-mono text-caption text-brand">{step}</span>
          <span>{title}</span>
        </p>
        <p className="m-0 mt-1 text-caption leading-body text-muted-foreground">{note}</p>
      </header>
      <div className="flex min-h-48 flex-1 flex-col items-center justify-start bg-surface p-4 pt-5">{children}</div>
    </section>
  );
}
