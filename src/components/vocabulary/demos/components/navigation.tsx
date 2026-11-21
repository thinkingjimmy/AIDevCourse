'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoFrame } from '../controls';

export function AccordionDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [open, setOpen] = useState<number>(0);
  const items = [
    { q: t('faqQ1'), a: t('faqA1') },
    { q: t('faqQ2'), a: t('faqA2') },
  ];
  return <DemoFrame note={t('accordionNote')}>
    <div className="cm-accordion">
      {items.map((item, index) => <div key={index} className="cm-acc-item" data-open={open === index}>
        <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
          <span>{item.q}</span>
          <span aria-hidden>{open === index ? '−' : '+'}</span>
        </button>
        {open === index && <p>{item.a}</p>}
      </div>)}
    </div>
  </DemoFrame>;
}

export function TabsComponentDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [active, setActive] = useState<'all' | 'active' | 'done'>('all');
  const counts = { all: 12, active: 4, done: 8 };
  return <DemoFrame note={t('tabsNote')}>
    <div className="cm-tabs-demo">
      <div className="cm-tabs-bar" role="group" aria-label={t('filterTasks')}>
        {(['all', 'active', 'done'] as const).map(key => <button key={key} type="button"
          aria-pressed={active === key} onClick={() => setActive(key)}>
          {t(`tab.${key}`)}
        </button>)}
      </div>
      <div className="cm-tabs-panel">{t('taskCount', { count: counts[active] })}</div>
    </div>
  </DemoFrame>;
}

export function StepperDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [step, setStep] = useState(2);
  return <DemoFrame note={t('stepperNote')}
    controls={<div className="cm-inline-btns">
      <Button variant="outline" size="sm" disabled={step === 1} onClick={() => setStep(value => value - 1)}>{t('prev')}</Button>
      <Button variant="outline" size="sm" disabled={step === 3} onClick={() => setStep(value => value + 1)}>{t('next')}</Button>
    </div>}>
    <ol className="cm-stepper">
      {[1, 2, 3].map(number => <li key={number} data-state={number < step ? 'done' : number === step ? 'active' : 'todo'}>
        <span>{number < step ? '✓' : number}</span>
        <em>{t(`step${number}`)}</em>
      </li>)}
    </ol>
  </DemoFrame>;
}

export function CarouselDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [index, setIndex] = useState(0);
  return <DemoFrame note={t('carouselNote')}
    controls={<div className="cm-inline-btns">
      <Button variant="outline" size="sm" disabled={index === 0} onClick={() => setIndex(value => value - 1)}>←</Button>
      <Button variant="outline" size="sm" disabled={index === 2} onClick={() => setIndex(value => value + 1)}>→</Button>
    </div>}>
    <div className="cm-carousel" data-index={index}>
      {[1, 2, 3].map((item, pos) => <div key={item} className="cm-carousel-slide" data-active={pos === index}>
        <strong>{t('slideLabel', { number: item })}</strong>
      </div>)}
    </div>
  </DemoFrame>;
}

export function NavigationMenuDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [open, setOpen] = useState(true);
  return <DemoFrame note={t('navMenuNote')}>
    <div className="cm-navmenu">
      <div className="cm-navmenu-bar">
        <button type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>
          {t('products')} ▾
        </button>
        <span>{t('pricing')}</span>
        <span>{t('docs')}</span>
      </div>
      {open && <div className="cm-navmenu-panel">
        <span>{t('navSub1')}</span>
        <span>{t('navSub2')}</span>
      </div>}
    </div>
  </DemoFrame>;
}

export function SidebarComponentDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [section, setSection] = useState<'overview' | 'projects' | 'settings'>('projects');
  return <DemoFrame note={t('sidebarNote')}>
    <div className="cm-sidebar-frame">
      <div className="cm-sidebar-rail">
        {(['overview', 'projects', 'settings'] as const).map(key => <button key={key} type="button"
          aria-pressed={section === key} onClick={() => setSection(key)}>
          {t(`sb.${key}`)}
        </button>)}
      </div>
      <div className="cm-sidebar-main">
        <strong>{t(`sb.${section}`)}</strong>
        <span className="cm-skeleton-bar" aria-hidden />
      </div>
    </div>
  </DemoFrame>;
}

export function BreadcrumbDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [depth, setDepth] = useState(3);
  const crumbs = [t('bc1'), t('bc2'), t('bc3')];
  return <DemoFrame note={t('breadcrumbNote')}>
    <div className="cm-stack">
      <nav aria-label={t('breadcrumbLabel')} className="cm-breadcrumb">
        {crumbs.slice(0, depth).map((label, idx) => <button key={label} type="button"
          onClick={() => setDepth(idx === depth - 1 ? 3 : idx + 1)}>
          {idx > 0 ? '› ' : ''}{label}
        </button>)}
      </nav>
      <code className="cm-readout">{crumbs[depth - 1]}</code>
    </div>
  </DemoFrame>;
}

export function PaginationDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [page, setPage] = useState(2);
  return <DemoFrame note={t('paginationNote')}>
    <div className="cm-stack">
      <div className="cm-pagination">
        {[1, 2, 3, 4].map(num => <button key={num} type="button" aria-current={page === num ? 'page' : undefined}
          onClick={() => setPage(num)}>{num}</button>)}
      </div>
      <code className="cm-readout">{t('pageRange', { start: (page - 1) * 10 + 1, end: page * 10 })}</code>
    </div>
  </DemoFrame>;
}
