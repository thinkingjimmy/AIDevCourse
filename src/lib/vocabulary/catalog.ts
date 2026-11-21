export const typographyTerms = [
  ['kerning', 'Kerning'], ['tracking', 'Tracking'], ['leading', 'Leading'],
  ['optical-kerning', 'Optical kerning'], ['tabular-nums', 'Tabular numerals'],
  ['type-scale', 'Type scale'], ['weight', 'Font weight'], ['x-height', 'X-height'],
  ['cap-height', 'Cap height'], ['ligature', 'Ligature'], ['font-smoothing', 'Font smoothing'],
  ['text-overflow', 'Text overflow'], ['hyphenation', 'Hyphenation'], ['clamp', 'Clamp'],
  ['widow', 'Widow'], ['orphan', 'Orphan'], ['font-stack', 'Font stack'],
  ['line-length', 'Line length'], ['variable-font', 'Variable font'],
  ['superscript', 'Superscript'], ['subscript', 'Subscript'],
] as const;

export const colorTerms = [
  ['srgb', 'sRGB'], ['p3', 'P3'], ['oklch', 'OKLCH'], ['alpha', 'Alpha'],
  ['semantic-token', 'Semantic token'], ['contrast-ratio', 'Contrast ratio'],
  ['tinted-neutral', 'Tinted neutral'], ['saturation', 'Saturation'],
  ['chroma', 'Chroma'], ['gradient', 'Gradient'],
  ['opacity-vs-visibility', 'Opacity vs visibility'], ['dark-mode', 'Dark mode'],
  ['blending', 'Blending'],
] as const;

export const iconographyTerms = [
  ['stroke-weight', 'Stroke weight'], ['optical-centre', 'Optical centre'],
  ['filled-vs-outlined', 'Filled vs outlined'], ['cap-style', 'Cap style'],
  ['pixel-hinting', 'Pixel hinting'], ['icon-library', 'Icon library'],
  ['icon-size-system', 'Icon size system'], ['meaning-collision', 'Meaning collision'],
  ['contextual-swap', 'Contextual swap'], ['breathing-room', 'Breathing room'],
  ['unified-weight', 'Unified weight'], ['metaphor-accuracy', 'Metaphor accuracy'],
] as const;

export const layoutTerms = [
  ['border-radius', 'Border radius'], ['gap', 'Gap'],
  ['negative-space', 'Negative space'], ['flexbox', 'Flexbox'],
  ['auto-layout', 'Auto layout'], ['layout-shift', 'Layout shift'],
  ['overflow', 'Overflow'], ['sticky-positioning', 'Sticky positioning'],
  ['aspect-ratio', 'Aspect ratio'], ['viewport-units', 'Viewport units'],
  ['safe-area', 'Safe area'], ['max-width', 'Max-width'],
  ['breakpoint', 'Breakpoint'], ['responsive', 'Responsive'],
  ['grid', 'Grid'], ['asymmetry', 'Asymmetry'],
  ['baseline-grid', 'Baseline grid'], ['z-index', 'Z-index'],
] as const;

export const interactionTerms = [
  ['affordance', 'Affordance'], ['hover-state', 'Hover state'],
  ['focus-state', 'Focus state'], ['active-state', 'Active state'],
  ['disabled-state', 'Disabled state'], ['cursor', 'Cursor'],
  ['pointer-events', 'Pointer events'], ['optimistic-update', 'Optimistic update'],
  ['debounce', 'Debounce'], ['touch-target', 'Touch target'],
  ['copy-to-clipboard', 'Copy to clipboard'], ['skip-link', 'Skip link'],
] as const;

export const accessibilityTerms = [
  ['wcag', 'WCAG'], ['apca', 'APCA'],
  ['screen-reader', 'Screen reader'], ['tab-order', 'Tab order'],
  ['prefers-color-scheme', 'Prefers color scheme'], ['aria-label', 'aria-label'],
  ['focus-trap', 'Focus trap'], ['dom-order', 'DOM order'],
  ['semantic-html', 'Semantic HTML'], ['label-association', 'Label association'],
  ['color-only-state', 'Color-only state'],
] as const;

export const informationArchitectureTerms = [
  ['progressive-disclosure', 'Progressive disclosure'], ['navigation', 'Navigation'],
  ['mental-model', 'Mental model'], ['hierarchy', 'Hierarchy'],
  ['empty-state', 'Empty state'], ['error-state', 'Error state'],
  ['onboarding', 'Onboarding'], ['confirmation-dialog', 'Confirmation dialog'],
  ['wayfinding', 'Wayfinding'], ['signpost', 'Signpost'],
  ['labelling', 'Labelling'], ['depth', 'Depth'],
  ['search-as-escape-hatch', 'Search as escape hatch'], ['content-inventory', 'Content inventory'],
  ['card-sorting', 'Card sorting'],
] as const;

export const copywritingTerms = [
  ['microcopy', 'Microcopy'], ['cta', 'CTA'],
  ['error-message', 'Error message'], ['placeholder', 'Placeholder'],
  ['sentence-case', 'Sentence case'], ['front-loading', 'Front-loading'],
  ['inline-error', 'Inline error'], ['voice', 'Voice'],
  ['tone', 'Tone'], ['success-message', 'Success message'],
  ['destructive-language', 'Destructive language'], ['scannability', 'Scannability'],
  ['truncation-strategy', 'Truncation strategy'], ['contextual-help', 'Contextual help'],
  ['numeric-formatting', 'Numeric formatting'],
] as const;

export const toolsTerms = [
  ['design-system', 'Design system'], ['source-of-truth', 'Source of truth'],
  ['variables', 'Variables'], ['tokens', 'Tokens'],
  ['visual-language', 'Visual language'], ['artboard-frame', 'Artboard / Frame'],
  ['prototype', 'Prototype'], ['handoff', 'Handoff'],
  ['redline-annotation', 'Redline / annotation'], ['moodboard', 'Moodboard'],
  ['hidpi-retina', 'HiDPI / Retina'], ['open-graph', 'Open Graph'],
] as const;

export const analysisTerms = [
  ['a-b-test', 'A/B test'], ['heatmap', 'Heatmap'],
  ['session-recording', 'Session recording'], ['funnel', 'Funnel'],
  ['conversion', 'Conversion'], ['bounce-rate', 'Bounce rate'],
  ['retention', 'Retention'], ['churn', 'Churn'],
  ['nps', 'NPS'], ['scroll-depth', 'Scroll depth'],
] as const;

export const componentsTerms = [
  ['button', 'Button'], ['input', 'Input'], ['textarea', 'Textarea'],
  ['select', 'Select'], ['checkbox', 'Checkbox'], ['radio-group', 'Radio group'],
  ['switch', 'Switch'], ['slider', 'Slider'], ['modal-dialog', 'Modal / Dialog'],
  ['sheet', 'Sheet'], ['drawer', 'Drawer'], ['popover', 'Popover'],
  ['tooltip', 'Tooltip'], ['toast', 'Toast'], ['badge', 'Badge'],
  ['tag', 'Tag'], ['accordion', 'Accordion'], ['tabs', 'Tabs'],
  ['stepper', 'Stepper'], ['carousel', 'Carousel'], ['navigation-menu', 'Navigation menu'],
  ['sidebar', 'Sidebar'], ['breadcrumb', 'Breadcrumb'], ['pagination', 'Pagination'],
  ['skeleton', 'Skeleton'], ['spinner', 'Spinner'], ['avatar', 'Avatar'],
  ['card', 'Card'], ['data-table', 'Data table'], ['combobox', 'Combobox'],
  ['command-menu', 'Command menu'], ['progress', 'Progress'], ['separator', 'Separator'],
  ['empty-state-component', 'Empty state'],
] as const;

export type TypographyTermId = typeof typographyTerms[number][0];
export type ColorTermId = typeof colorTerms[number][0];
export type IconographyTermId = typeof iconographyTerms[number][0];
export type LayoutTermId = typeof layoutTerms[number][0];
export type InteractionTermId = typeof interactionTerms[number][0];
export type AccessibilityTermId = typeof accessibilityTerms[number][0];
export type InformationArchitectureTermId = typeof informationArchitectureTerms[number][0];
export type CopywritingTermId = typeof copywritingTerms[number][0];
export type ToolsTermId = typeof toolsTerms[number][0];
export type AnalysisTermId = typeof analysisTerms[number][0];
export type ComponentsTermId = typeof componentsTerms[number][0];
export type TermId = TypographyTermId | ColorTermId | IconographyTermId | LayoutTermId
  | InteractionTermId | AccessibilityTermId | InformationArchitectureTermId
  | CopywritingTermId | ToolsTermId | AnalysisTermId | ComponentsTermId;
export const vocabularyCategories = [
  { id: 'typography', terms: typographyTerms },
  { id: 'color', terms: colorTerms },
  { id: 'iconography', terms: iconographyTerms },
  { id: 'layout', terms: layoutTerms },
  { id: 'interaction', terms: interactionTerms },
  { id: 'accessibility', terms: accessibilityTerms },
  { id: 'information-architecture', terms: informationArchitectureTerms },
  { id: 'copywriting', terms: copywritingTerms },
  { id: 'tools', terms: toolsTerms },
  { id: 'analysis', terms: analysisTerms },
  { id: 'components', terms: componentsTerms },
] as const;

export function vocabularyCategory(id: string) {
  return vocabularyCategories.find(category => category.id === id);
}

export function isColorTermId(value: string): value is ColorTermId {
  return colorTerms.some(([id]) => id === value);
}

export function isIconographyTermId(value: string): value is IconographyTermId {
  return iconographyTerms.some(([id]) => id === value);
}

export function isLayoutTermId(value: string): value is LayoutTermId {
  return layoutTerms.some(([id]) => id === value);
}

export function isInteractionTermId(value: string): value is InteractionTermId {
  return interactionTerms.some(([id]) => id === value);
}

export function isAccessibilityTermId(value: string): value is AccessibilityTermId {
  return accessibilityTerms.some(([id]) => id === value);
}

export function isInformationArchitectureTermId(value: string): value is InformationArchitectureTermId {
  return informationArchitectureTerms.some(([id]) => id === value);
}

export function isCopywritingTermId(value: string): value is CopywritingTermId {
  return copywritingTerms.some(([id]) => id === value);
}

export function isToolsTermId(value: string): value is ToolsTermId {
  return toolsTerms.some(([id]) => id === value);
}

export function isAnalysisTermId(value: string): value is AnalysisTermId {
  return analysisTerms.some(([id]) => id === value);
}

export function isComponentsTermId(value: string): value is ComponentsTermId {
  return componentsTerms.some(([id]) => id === value);
}
