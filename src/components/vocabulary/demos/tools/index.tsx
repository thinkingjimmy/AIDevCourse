import type { ToolsTermId } from '@/lib/vocabulary/catalog';
import { DesignSystemDemo, SourceOfTruthDemo, VariablesDemo, TokensDemo } from './systems';
import { VisualLanguageDemo, ArtboardFrameDemo, PrototypeDemo, HandoffDemo } from './workflow';
import { RedlineAnnotationDemo, MoodboardDemo, HidpiRetinaDemo, OpenGraphDemo } from './delivery';

export function ToolsDemo({ id }: { id: ToolsTermId }) {
  switch (id) {
    case 'design-system': return <DesignSystemDemo />;
    case 'source-of-truth': return <SourceOfTruthDemo />;
    case 'variables': return <VariablesDemo />;
    case 'tokens': return <TokensDemo />;
    case 'visual-language': return <VisualLanguageDemo />;
    case 'artboard-frame': return <ArtboardFrameDemo />;
    case 'prototype': return <PrototypeDemo />;
    case 'handoff': return <HandoffDemo />;
    case 'redline-annotation': return <RedlineAnnotationDemo />;
    case 'moodboard': return <MoodboardDemo />;
    case 'hidpi-retina': return <HidpiRetinaDemo />;
    case 'open-graph': return <OpenGraphDemo />;
  }
}
