import type { AccessibilityTermId } from '@/lib/vocabulary/catalog';
import { WcagDemo, ApcaDemo, ColorOnlyStateDemo } from './contrast';
import { ScreenReaderDemo, AriaLabelDemo, SemanticHtmlDemo, LabelAssociationDemo } from './semantics';
import { TabOrderDemo, PrefersColorSchemeDemo, FocusTrapDemo, DomOrderDemo } from './keyboard';

export function AccessibilityDemo({ id }: { id: AccessibilityTermId }) {
  switch (id) {
    case 'wcag': return <WcagDemo />;
    case 'apca': return <ApcaDemo />;
    case 'screen-reader': return <ScreenReaderDemo />;
    case 'tab-order': return <TabOrderDemo />;
    case 'prefers-color-scheme': return <PrefersColorSchemeDemo />;
    case 'aria-label': return <AriaLabelDemo />;
    case 'focus-trap': return <FocusTrapDemo />;
    case 'dom-order': return <DomOrderDemo />;
    case 'semantic-html': return <SemanticHtmlDemo />;
    case 'label-association': return <LabelAssociationDemo />;
    case 'color-only-state': return <ColorOnlyStateDemo />;
  }
}
