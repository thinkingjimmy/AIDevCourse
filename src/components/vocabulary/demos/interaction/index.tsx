import type { InteractionTermId } from '@/lib/vocabulary/catalog';
import { AffordanceDemo, HoverStateDemo, FocusStateDemo, ActiveStateDemo, DisabledStateDemo } from './states';
import { CursorDemo, PointerEventsDemo, TouchTargetDemo, SkipLinkDemo } from './input';
import { OptimisticUpdateDemo, DebounceDemo, CopyToClipboardDemo } from './feedback';

export function InteractionDemo({ id }: { id: InteractionTermId }) {
  switch (id) {
    case 'affordance': return <AffordanceDemo />;
    case 'hover-state': return <HoverStateDemo />;
    case 'focus-state': return <FocusStateDemo />;
    case 'active-state': return <ActiveStateDemo />;
    case 'disabled-state': return <DisabledStateDemo />;
    case 'cursor': return <CursorDemo />;
    case 'pointer-events': return <PointerEventsDemo />;
    case 'optimistic-update': return <OptimisticUpdateDemo />;
    case 'debounce': return <DebounceDemo />;
    case 'touch-target': return <TouchTargetDemo />;
    case 'copy-to-clipboard': return <CopyToClipboardDemo />;
    case 'skip-link': return <SkipLinkDemo />;
  }
}
