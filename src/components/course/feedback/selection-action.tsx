import { ChatCircleIcon } from '@phosphor-icons/react/dist/ssr/ChatCircle';
import { PencilSimpleLineIcon } from '@phosphor-icons/react/dist/ssr/PencilSimpleLine';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';

export const selectionMenuClass = 'w-max rounded-md border border-border bg-background p-0.5 font-sans text-foreground shadow-md';

type Props = {
  kind: 'question' | 'correction';
  href?: string;
  describedBy?: string;
};

export function SelectionAction({ kind, href, describedBy }: Props) {
  const t = useTranslations('Course');
  const Icon = kind === 'question' ? ChatCircleIcon : PencilSimpleLineIcon;
  const label = <><Icon size={14} aria-hidden />{t(kind === 'question' ? 'selectionQuestion' : 'selectionCorrection')}</>;

  return <Button asChild variant="ghost" size="sm" className="gap-1 rounded-sm px-2 text-xs has-[>svg]:px-2 focus-visible:-outline-offset-2">
    {href
      ? <a href={href} target="_blank" rel="noopener noreferrer" aria-describedby={describedBy}>{label}</a>
      : <span data-action={kind}>{label}</span>}
  </Button>;
}
