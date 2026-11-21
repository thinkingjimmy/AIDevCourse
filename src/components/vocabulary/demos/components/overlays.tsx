'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { DemoFrame, DemoTabs } from '../controls';

export function ModalDialogDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [open, setOpen] = useState(true);
  return <DemoFrame note={t('modalNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setOpen(value => !value)}>{t(open ? 'close' : 'openModal')}</Button>}>
    <div className="cm-overlay-frame" data-open={open}>
      <div className="cm-overlay-bg" aria-hidden />
      {open && <div className="cm-modal">
        <strong>{t('modalTitle')}</strong>
        <p>{t('modalBody')}</p>
        <div className="cm-modal-actions"><span>{t('cancel')}</span><span className="cm-modal-primary">{t('save')}</span></div>
      </div>}
    </div>
  </DemoFrame>;
}

export function SheetDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [open, setOpen] = useState(true);
  return <DemoFrame note={t('sheetNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setOpen(value => !value)}>{t(open ? 'close' : 'openSheet')}</Button>}>
    <div className="cm-overlay-frame" data-open={open}>
      <div className="cm-overlay-bg" aria-hidden />
      <div className="cm-sheet" data-open={open}>
        <strong>{t('filters')}</strong>
        <span className="cm-skeleton-bar" aria-hidden />
        <span className="cm-skeleton-bar cm-short" aria-hidden />
      </div>
    </div>
  </DemoFrame>;
}

export function DrawerDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [open, setOpen] = useState(true);
  return <DemoFrame note={t('drawerNote')}
    controls={<Button variant="outline" size="sm" onClick={() => setOpen(value => !value)}>{t(open ? 'close' : 'openDrawer')}</Button>}>
    <div className="cm-phone-frame" data-open={open}>
      <div className="cm-drawer" data-open={open}>
        <span className="cm-drawer-handle" aria-hidden />
        <strong>{t('shareSheet')}</strong>
        <span>{t('copyLink')}</span>
      </div>
    </div>
  </DemoFrame>;
}

export function PopoverDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  return <DemoFrame note={t('popoverNote')}>
    <div className="cm-popover-wrap">
      <Button variant="outline" size="sm" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        {t('share')}
      </Button>
      {open && <div className="cm-popover">
        <span>{t('inviteLink')}</span>
        <Button variant="default" size="sm" onClick={() => setCopied(true)}>
          {t(copied ? 'copied' : 'copyLink')}
        </Button>
      </div>}
    </div>
  </DemoFrame>;
}

export function TooltipDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [visible, setVisible] = useState(true);
  return <DemoFrame note={t('tooltipNote')}>
    <div className="cm-tooltip-wrap">
      {visible && <span className="cm-tooltip" role="tooltip">{t('tooltipText')}</span>}
      <Button variant="outline" size="sm" onMouseEnter={() => setVisible(true)} onClick={() => setVisible(value => !value)}>
        ⌘K
      </Button>
    </div>
  </DemoFrame>;
}

export function ToastDemo() {
  const t = useTranslations('Vocabulary.compPreview');
  const [length, setLength] = useState<'short' | 'long'>('short');
  return <DemoTabs label={t('toastLength')} value={length} onChange={setLength}
    options={[{ value: 'short', label: '2s' }, { value: 'long', label: '5s' }]}
    note={t('toastNote')}>
    <div className="cm-toast" data-length={length}>
      <span>{t(length === 'short' ? 'toastShort' : 'toastLong')}</span>
      <code>{length === 'short' ? '2s' : '5s'}</code>
    </div>
  </DemoTabs>;
}
