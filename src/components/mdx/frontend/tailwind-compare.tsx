'use client';

import { Fragment, useId, useState } from 'react';
import { cn } from '@/lib/utils';

type MappingId = 'selector' | 'radius' | 'background' | 'padding' | 'size' | 'color';

interface StyleMapping {
  id: Exclude<MappingId, 'selector'>;
  cssProperty: string;
  cssValue: string;
  tailwind: string;
  calloutTitle: string;
  calloutDetail: string;
  placement: 'top' | 'bottom';
}

const styleMappings: readonly StyleMapping[] = [
  {
    id: 'radius',
    cssProperty: 'border-radius',
    cssValue: '6px',
    tailwind: 'rounded-md',
    calloutTitle: '中等圆角（6px）',
    calloutDetail: 'rounded-md',
    placement: 'top',
  },
  {
    id: 'background',
    cssProperty: 'background-color',
    cssValue: '#000',
    tailwind: 'bg-black',
    calloutTitle: '黑色背景',
    calloutDetail: 'bg-black',
    placement: 'top',
  },
  {
    id: 'padding',
    cssProperty: 'padding',
    cssValue: '8px 16px',
    tailwind: 'px-4 py-2',
    calloutTitle: '上下 8px · 左右 16px',
    calloutDetail: 'px-4 py-2',
    placement: 'bottom',
  },
  {
    id: 'size',
    cssProperty: 'font-size',
    cssValue: '14px',
    tailwind: 'text-sm',
    calloutTitle: '14px 小号文字',
    calloutDetail: 'text-sm',
    placement: 'bottom',
  },
  {
    id: 'color',
    cssProperty: 'color',
    cssValue: '#fff',
    tailwind: 'text-white',
    calloutTitle: '白色文字',
    calloutDetail: 'text-white',
    placement: 'bottom',
  },
];

const calloutById: Record<MappingId, { title: string; detail: string; placement: 'top' | 'bottom' }> = {
  selector: { title: '类名关联两个文件', detail: '.work-btn', placement: 'top' },
  ...Object.fromEntries(
    styleMappings.map((item) => [item.id, { title: item.calloutTitle, detail: item.calloutDetail, placement: item.placement }]),
  ) as Record<StyleMapping['id'], { title: string; detail: string; placement: 'top' | 'bottom' }>,
};

function ButtonAnnotation({ active }: { active: MappingId | null }) {
  const callout = active ? calloutById[active] : null;

  return (
    <div className="relative inline-flex items-center justify-center">
      {callout && callout.placement === 'top' ? (
        <div
          data-preview-callout={active}
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-7 w-max max-w-44 -translate-x-1/2 rounded-sm border border-brand bg-background px-2.5 py-1.5 text-center shadow-[3px_3px_0_var(--color-brand-soft)]"
        >
          <div className="text-xs leading-copy font-medium text-foreground">{callout.title}</div>
          <div className="font-mono text-xs leading-copy text-brand">{callout.detail}</div>
        </div>
      ) : null}

      <span
        data-preview-button
        className={cn(
          'relative inline-block rounded-md bg-black px-4 py-2 text-sm text-white transition-shadow',
          active === 'background' && 'ring-2 ring-brand ring-offset-2 ring-offset-surface',
          active === 'selector' && 'outline-2 outline-dashed outline-offset-4 outline-brand',
        )}
      >
        {active === 'padding' ? (
          <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-md">
            <span className="absolute inset-x-0 top-0 h-2 bg-brand/75" />
            <span className="absolute inset-x-0 bottom-0 h-2 bg-brand/75" />
            <span className="absolute inset-y-2 left-0 w-4 bg-brand/75" />
            <span className="absolute inset-y-2 right-0 w-4 bg-brand/75" />
          </span>
        ) : null}

        <span
          className={cn(
            'relative z-10',
            active === 'size' && 'border-y border-dashed border-brand-soft py-px',
            active === 'color' && 'underline decoration-brand-soft decoration-2 underline-offset-4',
          )}
        >
          查看作品
        </span>

        {active === 'radius' ? (
          <span aria-hidden data-preview-connector="radius" className="pointer-events-none absolute inset-0">
            <svg width="14" height="14" viewBox="0 0 14 14" className="absolute -top-px -left-px overflow-visible">
              <path d="M 1 12 L 1 7 Q 1 1 7 1 L 12 1" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="absolute bottom-[calc(100%-2px)] left-0.5 h-4 w-0.5 -translate-x-1/2 bg-brand" />
            <span className="absolute right-1/2 bottom-[calc(100%+14px)] left-0.5 h-0.5 bg-brand" />
            <span className="absolute bottom-[calc(100%+14px)] left-1/2 h-3.5 w-0.5 -translate-x-1/2 bg-brand" />
            <span className="absolute top-0.5 left-0.5 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-background" />
          </span>
        ) : null}

        {active === 'background' ? (
          <span aria-hidden data-preview-connector="background" className="pointer-events-none absolute inset-0">
            <span className="absolute bottom-[calc(100%-4px)] left-1/2 h-8 w-0.5 -translate-x-1/2 bg-brand" />
            <span className="absolute top-1 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-background" />
          </span>
        ) : null}

        {active === 'selector' ? (
          <span aria-hidden data-preview-connector="selector" className="pointer-events-none absolute inset-0">
            <span className="absolute bottom-[calc(100%+4px)] left-1/2 h-6 w-0.5 -translate-x-1/2 bg-brand" />
            <span className="absolute bottom-[calc(100%+4px)] left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-brand" />
          </span>
        ) : null}

        {active === 'padding' ? (
          <span aria-hidden data-preview-connector="padding" className="pointer-events-none absolute inset-0">
            <span className="absolute top-[calc(100%-4px)] left-2 h-4.5 w-0.5 -translate-x-1/2 bg-brand" />
            <span className="absolute top-[calc(100%+14px)] right-1/2 left-2 h-0.5 bg-brand" />
            <span className="absolute top-[calc(100%+14px)] left-1/2 h-3.5 w-0.5 -translate-x-1/2 bg-brand" />
            <span className="absolute bottom-1 left-2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-brand bg-background" />
          </span>
        ) : null}

        {active === 'size' || active === 'color' ? (
          <span aria-hidden data-preview-connector={active} className="pointer-events-none absolute inset-0">
            <span className="absolute top-[calc(100%-6px)] left-1/2 h-8.5 w-0.5 -translate-x-1/2 bg-brand" />
            <span className="absolute bottom-1.5 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-brand bg-background" />
          </span>
        ) : null}
      </span>

      {callout && callout.placement === 'bottom' ? (
        <div
          data-preview-callout={active}
          role="status"
          aria-live="polite"
          className="pointer-events-none absolute top-full left-1/2 z-10 mt-7 w-max max-w-44 -translate-x-1/2 rounded-sm border border-brand bg-background px-2.5 py-1.5 text-center shadow-[3px_3px_0_var(--color-brand-soft)]"
        >
          <div className="text-xs leading-copy font-medium text-foreground">{callout.title}</div>
          <div className="font-mono text-xs leading-copy text-brand">{callout.detail}</div>
        </div>
      ) : null}
    </div>
  );
}

export function TailwindCssCompare() {
  const titleId = useId();
  const [pinned, setPinned] = useState<MappingId | null>(null);
  const [hovered, setHovered] = useState<MappingId | null>(null);
  const active = hovered ?? pinned;

  const bind = (id: MappingId) => ({
    type: 'button' as const,
    'data-mapping': id,
    'data-active': active === id ? 'true' : 'false',
    'aria-pressed': pinned === id,
    onClick: () => setPinned((current) => (current === id ? null : id)),
    onMouseEnter: () => setHovered(id),
    onMouseLeave: () => setHovered((current) => (current === id ? null : current)),
    onFocus: () => setHovered(id),
    onBlur: () => setHovered((current) => (current === id ? null : current)),
  });

  return (
    <figure
      data-tailwind-compare
      aria-labelledby={titleId}
      lang="zh-CN"
      className="not-prose @container/tailwind-compare my-8 overflow-hidden rounded-sm border border-border bg-background text-foreground"
    >
      <figcaption id={titleId} className="sr-only">
        传统 CSS 与 Tailwind CSS 按钮写法对比
      </figcaption>

      <div className="grid divide-y divide-border @min-[40rem]/tailwind-compare:grid-cols-[12rem_minmax(0,1fr)] @min-[40rem]/tailwind-compare:divide-x @min-[40rem]/tailwind-compare:divide-y-0">
        <div
          data-compare-preview
          className="flex min-h-52 min-w-0 items-center justify-center bg-surface px-4 py-12"
        >
          <ButtonAnnotation active={active} />
        </div>

        <div className="@container/compare-code flex min-w-0 flex-col divide-y divide-border">
          <section
            data-compare-panel="traditional"
            aria-label="传统 CSS 写法"
            className="flex min-w-0 flex-col gap-3 p-4 sm:p-5"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-foreground">传统 CSS</span>
              <span className="rounded-sm border border-border bg-surface px-2 py-0.5 font-mono text-xs text-muted-foreground">
                2 个文件
              </span>
            </header>

            <div className="grid gap-3 @min-[30rem]/compare-code:grid-cols-2">
              <div className="min-w-0 overflow-hidden rounded-sm border border-border bg-background">
                <div className="border-b border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground">
                  index.html
                </div>
                <div className="overflow-x-auto p-3 font-mono text-caption leading-reading text-foreground">
                  <div className="whitespace-nowrap">
                    <span className="text-muted-foreground">{'<button '}</span>
                    <span>{'class="'}</span>
                    <button
                      {...bind('selector')}
                      className={cn(
                        'cursor-pointer rounded-sm border px-0.5 font-mono text-caption leading-copy transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand',
                        active === 'selector'
                          ? 'border-brand/40 bg-brand-soft text-brand'
                          : 'border-transparent bg-surface text-foreground underline decoration-border decoration-dashed underline-offset-4 hover:border-brand/30 hover:bg-brand-soft/60',
                      )}
                    >
                      work-btn
                    </button>
                    <span>{'"'}</span>
                    <span className="text-muted-foreground">{'>'}</span>
                  </div>
                  <div className="pl-4">查看作品</div>
                  <div className="text-muted-foreground">{'</button>'}</div>
                </div>
              </div>

              <div className="min-w-0 overflow-hidden rounded-sm border border-border bg-background">
                <div className="border-b border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground">
                  styles.css
                </div>
                <div className="overflow-x-auto p-3 font-mono text-caption leading-reading text-foreground">
                  <div className="whitespace-nowrap">
                    <button
                      {...bind('selector')}
                      className={cn(
                        'cursor-pointer rounded-sm border px-0.5 font-mono text-caption leading-copy transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand',
                        active === 'selector'
                          ? 'border-brand/40 bg-brand-soft text-brand'
                          : 'border-transparent bg-surface text-foreground underline decoration-border decoration-dashed underline-offset-4 hover:border-brand/30 hover:bg-brand-soft/60',
                      )}
                    >
                      .work-btn
                    </button>
                    <span className="text-muted-foreground">{' {'}</span>
                  </div>
                  <div className="my-0.5 flex flex-col gap-0.5 pl-3">
                    {styleMappings.map((item) => (
                      <button
                        key={item.id}
                        {...bind(item.id)}
                        className={cn(
                          'w-fit max-w-full cursor-pointer rounded-sm border px-1.5 py-0.5 text-left font-mono text-caption leading-copy whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand',
                          active === item.id
                            ? 'border-brand/40 bg-brand-soft text-brand'
                            : 'border-transparent text-reading hover:border-brand/30 hover:bg-brand-soft/60 hover:text-foreground',
                        )}
                      >
                        <span>{item.cssProperty}</span>
                        <span className="text-muted-foreground">: </span>
                        <span>{item.cssValue}</span>
                        <span className="text-muted-foreground">;</span>
                      </button>
                    ))}
                  </div>
                  <div className="text-muted-foreground">{'}'}</div>
                </div>
              </div>
            </div>
          </section>

          <section
            data-compare-panel="tailwind"
            aria-label="Tailwind CSS 写法"
            className="flex min-w-0 flex-col gap-3 p-4 sm:p-5"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-brand">Tailwind CSS</span>
              <span className="rounded-sm border border-brand/30 bg-brand-soft px-2 py-0.5 font-mono text-xs text-brand">
                1 个文件
              </span>
            </header>

            <div className="grid gap-3 @min-[30rem]/compare-code:grid-cols-2">
              <div className="min-w-0 overflow-hidden rounded-sm border border-border bg-background">
                <div className="border-b border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground">
                  Button.tsx
                </div>
                <div className="overflow-x-auto p-3 font-mono text-caption leading-reading text-foreground">
                  <div>
                    <span className="text-muted-foreground">{'<button '}</span>
                    <span>{'className="'}</span>
                    {styleMappings.map((item, index) => (
                      <Fragment key={item.id}>
                        <button
                          {...bind(item.id)}
                          className={cn(
                            'my-0.5 inline-block cursor-pointer rounded-sm border px-1 py-0.5 font-mono text-caption leading-copy whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand',
                            active === item.id
                              ? 'border-brand bg-brand-soft text-brand'
                              : 'border-border bg-surface text-brand hover:border-brand/40 hover:bg-brand-soft/60',
                          )}
                        >
                          {item.tailwind}
                        </button>
                        {index < styleMappings.length - 1 ? ' ' : null}
                      </Fragment>
                    ))}
                    <span>{'"'}</span>
                    <span className="text-muted-foreground">{'>'}</span>
                  </div>
                  <div className="pl-4">查看作品</div>
                  <div className="text-muted-foreground">{'</button>'}</div>
                </div>
              </div>

              <div
                data-tailwind-note
                data-active={active === 'selector' ? 'true' : 'false'}
                className={cn(
                  'flex min-w-0 flex-col justify-center rounded-sm border border-dashed px-4 py-3 text-caption leading-body transition-colors',
                  active === 'selector'
                    ? 'border-brand bg-brand-soft/60 text-brand'
                    : 'border-border bg-surface text-muted-foreground',
                )}
              >
                <span className="font-mono text-xs">无需 .css 文件</span>
                <p className="m-0 mt-1">不需要额外新建样式文件，也不用给按钮起类名，样式直接写在元素旁边。</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </figure>
  );
}
