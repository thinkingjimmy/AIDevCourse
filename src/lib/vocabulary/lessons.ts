import type { Catalog } from '@/lib/content/model';
import type { Locale } from '@/lib/i18n/config';
import type { AnimationTermId } from './animation';
import type { TermId } from './catalog';

export type VocabularyLessonLink = { href: string; title: string };

export const designTermLessons: Partial<Record<TermId, string>> = {
  leading: 'readable-body-text',
  'line-length': 'readable-body-text',
  tracking: 'readable-body-text',
  weight: 'readable-body-text',
  'font-smoothing': 'readable-body-text',
  hyphenation: 'readable-body-text',
  widow: 'readable-body-text',
  orphan: 'readable-body-text',

  'type-scale': 'type-size-and-hierarchy',
  clamp: 'type-size-and-hierarchy',
  'font-stack': 'type-size-and-hierarchy',
  'variable-font': 'type-size-and-hierarchy',
  hierarchy: 'type-size-and-hierarchy',
  scannability: 'type-size-and-hierarchy',

  kerning: 'heading-and-logo-letterforms',
  'optical-kerning': 'heading-and-logo-letterforms',
  'x-height': 'heading-and-logo-letterforms',
  'cap-height': 'heading-and-logo-letterforms',
  ligature: 'heading-and-logo-letterforms',
  superscript: 'heading-and-logo-letterforms',
  subscript: 'heading-and-logo-letterforms',

  'tabular-nums': 'numbers-and-tables',
  'numeric-formatting': 'numbers-and-tables',
  'data-table': 'numbers-and-tables',
  'text-overflow': 'numbers-and-tables',
  'truncation-strategy': 'numbers-and-tables',

  srgb: 'choosing-colors',
  p3: 'choosing-colors',
  oklch: 'choosing-colors',
  saturation: 'choosing-colors',
  chroma: 'choosing-colors',
  'tinted-neutral': 'choosing-colors',
  gradient: 'choosing-colors',
  blending: 'choosing-colors',
  alpha: 'choosing-colors',

  'dark-mode': 'dark-mode-and-contrast',
  'prefers-color-scheme': 'dark-mode-and-contrast',
  'contrast-ratio': 'dark-mode-and-contrast',
  wcag: 'dark-mode-and-contrast',
  apca: 'dark-mode-and-contrast',
  'color-only-state': 'dark-mode-and-contrast',

  'stroke-weight': 'consistent-icon-sets',
  'cap-style': 'consistent-icon-sets',
  'unified-weight': 'consistent-icon-sets',
  'icon-size-system': 'consistent-icon-sets',
  'icon-library': 'consistent-icon-sets',
  'pixel-hinting': 'consistent-icon-sets',
  'optical-centre': 'consistent-icon-sets',
  'filled-vs-outlined': 'consistent-icon-sets',

  'meaning-collision': 'clear-icon-meanings',
  'metaphor-accuracy': 'clear-icon-meanings',
  'contextual-swap': 'clear-icon-meanings',
  'breathing-room': 'clear-icon-meanings',
  labelling: 'clear-icon-meanings',

  gap: 'spacing-and-alignment',
  'negative-space': 'spacing-and-alignment',
  grid: 'spacing-and-alignment',
  'baseline-grid': 'spacing-and-alignment',
  asymmetry: 'spacing-and-alignment',

  flexbox: 'describing-layout-to-ai',
  'auto-layout': 'describing-layout-to-ai',
  'max-width': 'describing-layout-to-ai',
  'aspect-ratio': 'describing-layout-to-ai',
  overflow: 'describing-layout-to-ai',
  'z-index': 'describing-layout-to-ai',
  'sticky-positioning': 'describing-layout-to-ai',
  'layout-shift': 'describing-layout-to-ai',

  responsive: 'mobile-and-responsive-layout',
  breakpoint: 'mobile-and-responsive-layout',
  'viewport-units': 'mobile-and-responsive-layout',
  'safe-area': 'mobile-and-responsive-layout',
  'touch-target': 'mobile-and-responsive-layout',
  'hidpi-retina': 'mobile-and-responsive-layout',

  card: 'building-a-card',
  separator: 'building-a-card',
  'border-radius': 'building-a-card',
  badge: 'building-a-card',
  tag: 'building-a-card',
  avatar: 'building-a-card',

  button: 'button-states',
  affordance: 'button-states',
  'hover-state': 'button-states',
  'focus-state': 'button-states',
  'active-state': 'button-states',
  'disabled-state': 'button-states',
  cursor: 'button-states',
  'pointer-events': 'button-states',
  'opacity-vs-visibility': 'button-states',

  input: 'choosing-form-controls',
  textarea: 'choosing-form-controls',
  select: 'choosing-form-controls',
  combobox: 'choosing-form-controls',
  checkbox: 'choosing-form-controls',
  'radio-group': 'choosing-form-controls',
  switch: 'choosing-form-controls',
  slider: 'choosing-form-controls',

  placeholder: 'form-hints-and-errors',
  'label-association': 'form-hints-and-errors',
  'inline-error': 'form-hints-and-errors',
  'error-message': 'form-hints-and-errors',
  'contextual-help': 'form-hints-and-errors',
  debounce: 'form-hints-and-errors',

  'modal-dialog': 'modals-drawers-and-popovers',
  sheet: 'modals-drawers-and-popovers',
  drawer: 'modals-drawers-and-popovers',
  popover: 'modals-drawers-and-popovers',
  tooltip: 'modals-drawers-and-popovers',
  'confirmation-dialog': 'modals-drawers-and-popovers',
  'destructive-language': 'modals-drawers-and-popovers',
  'focus-trap': 'modals-drawers-and-popovers',

  skeleton: 'loading-empty-and-error-states',
  spinner: 'loading-empty-and-error-states',
  progress: 'loading-empty-and-error-states',
  'empty-state': 'loading-empty-and-error-states',
  'empty-state-component': 'loading-empty-and-error-states',
  'error-state': 'loading-empty-and-error-states',

  toast: 'feedback-after-actions',
  'success-message': 'feedback-after-actions',
  'optimistic-update': 'feedback-after-actions',
  'copy-to-clipboard': 'feedback-after-actions',

  navigation: 'navigation-and-wayfinding',
  'navigation-menu': 'navigation-and-wayfinding',
  sidebar: 'navigation-and-wayfinding',
  breadcrumb: 'navigation-and-wayfinding',
  tabs: 'navigation-and-wayfinding',
  wayfinding: 'navigation-and-wayfinding',
  signpost: 'navigation-and-wayfinding',
  depth: 'navigation-and-wayfinding',
  'search-as-escape-hatch': 'navigation-and-wayfinding',
  'command-menu': 'navigation-and-wayfinding',

  'progressive-disclosure': 'progressive-disclosure-and-steps',
  accordion: 'progressive-disclosure-and-steps',
  stepper: 'progressive-disclosure-and-steps',
  carousel: 'progressive-disclosure-and-steps',
  pagination: 'progressive-disclosure-and-steps',
  onboarding: 'progressive-disclosure-and-steps',

  'screen-reader': 'keyboard-and-screen-readers',
  'semantic-html': 'keyboard-and-screen-readers',
  'dom-order': 'keyboard-and-screen-readers',
  'tab-order': 'keyboard-and-screen-readers',
  'skip-link': 'keyboard-and-screen-readers',
  'aria-label': 'keyboard-and-screen-readers',

  microcopy: 'button-and-ui-copy',
  cta: 'button-and-ui-copy',
  'sentence-case': 'button-and-ui-copy',
  'front-loading': 'button-and-ui-copy',
  voice: 'button-and-ui-copy',
  tone: 'button-and-ui-copy',
};

export const animationTermLessons: Record<AnimationTermId, string> = {
  'fade-in': 'entrances-and-exits',
  'fade-out': 'entrances-and-exits',
  'slide-in': 'entrances-and-exits',
  'scale-in': 'entrances-and-exits',
  'pop-in': 'entrances-and-exits',
  reveal: 'entrances-and-exits',
  'enter-exit': 'entrances-and-exits',
  'enter-vs-exit-asymmetry': 'entrances-and-exits',

  duration: 'duration-and-easing',
  delay: 'duration-and-easing',
  easing: 'duration-and-easing',
  'ease-out': 'duration-and-easing',
  'ease-in': 'duration-and-easing',
  'ease-in-out': 'duration-and-easing',
  linear: 'duration-and-easing',
  'cubic-bezier': 'duration-and-easing',
  'asymmetric-easing': 'duration-and-easing',

  translate: 'movement-scale-and-rotation',
  scale: 'movement-scale-and-rotation',
  rotate: 'movement-scale-and-rotation',
  skew: 'movement-scale-and-rotation',
  '3d-tilt-flip': 'movement-scale-and-rotation',
  perspective: 'movement-scale-and-rotation',
  'transform-origin': 'movement-scale-and-rotation',
  'origin-aware-animation': 'movement-scale-and-rotation',

  stagger: 'choreographing-groups',
  orchestration: 'choreographing-groups',
  choreography: 'choreographing-groups',
  keyframes: 'choreographing-groups',
  'interpolation-tween': 'choreographing-groups',
  'fill-mode': 'choreographing-groups',
  'stepped-animation': 'choreographing-groups',

  'hover-effect': 'click-and-hover-feedback',
  'press-tap-feedback': 'click-and-hover-feedback',
  ripple: 'click-and-hover-feedback',
  'shake-wiggle': 'click-and-hover-feedback',
  'hold-to-confirm': 'click-and-hover-feedback',
  'motion-as-feedback': 'click-and-hover-feedback',

  spring: 'spring-physics',
  'stiffness-tension': 'spring-physics',
  damping: 'spring-physics',
  mass: 'spring-physics',
  bounce: 'spring-physics',
  'perceptual-duration': 'spring-physics',

  drag: 'drag-and-swipe',
  'drag-to-reorder': 'drag-and-swipe',
  'swipe-to-dismiss': 'drag-and-swipe',
  'rubber-banding': 'drag-and-swipe',
  momentum: 'drag-and-swipe',
  velocity: 'drag-and-swipe',
  'interruptible-animation': 'drag-and-swipe',

  crossfade: 'content-transitions',
  morph: 'content-transitions',
  'layout-animation': 'content-transitions',
  'accordion-collapse': 'content-transitions',
  'continuity-transition': 'content-transitions',

  'page-transition': 'page-transitions',
  'view-transition': 'page-transitions',
  'shared-element-transition': 'page-transitions',
  'shared-axis-transition': 'page-transitions',
  'direction-aware-transition': 'page-transitions',
  'spatial-consistency': 'page-transitions',

  'scroll-reveal': 'scroll-animations',
  'scroll-driven-animation': 'scroll-animations',
  parallax: 'scroll-animations',

  loop: 'looping-and-ambient-motion',
  'alternate-yoyo': 'looping-and-ambient-motion',
  pulse: 'looping-and-ambient-motion',
  float: 'looping-and-ambient-motion',
  orbit: 'looping-and-ambient-motion',
  marquee: 'looping-and-ambient-motion',
  'idle-animation': 'looping-and-ambient-motion',
  'skeleton-shimmer': 'looping-and-ambient-motion',

  typewriter: 'text-and-number-motion',
  'text-morph': 'text-and-number-motion',
  'number-ticker': 'text-and-number-motion',
  'tabular-numbers': 'text-and-number-motion',

  blur: 'masks-blur-and-drawing',
  'clip-path': 'masks-blur-and-drawing',
  mask: 'masks-blur-and-drawing',
  'before-after-slider': 'masks-blur-and-drawing',
  'line-drawing': 'masks-blur-and-drawing',

  'frame-rate-fps': 'why-animations-stutter',
  jank: 'why-animations-stutter',
  'dropped-frame': 'why-animations-stutter',
  compositing: 'why-animations-stutter',
  'will-change': 'why-animations-stutter',
  'layout-thrashing': 'why-animations-stutter',
  'transition-property': 'why-animations-stutter',
  'gpu-compositing': 'why-animations-stutter',
  'hardware-acceleration': 'why-animations-stutter',

  'purposeful-animation': 'when-to-use-motion',
  'frequency-of-use': 'when-to-use-motion',
  'reduced-motion': 'when-to-use-motion',
  'perceived-performance': 'when-to-use-motion',
  anticipation: 'when-to-use-motion',
  'follow-through': 'when-to-use-motion',
  'squash-stretch': 'when-to-use-motion',
};

export function vocabularyLessonLinks(
  collection: 'design' | 'animation',
  locale: Locale,
  catalog: Catalog,
  termIds?: readonly string[],
): Record<string, VocabularyLessonLink> {
  const courseId = collection === 'design' ? 'design-101' : 'motion-101';
  const course = catalog.courses.find(item => item.locale === locale && item.id === courseId);
  if (!course) return {};
  const allowed = termIds ? new Set(termIds) : undefined;
  const byId = new Map(course.lessons.map(lesson => [lesson.id, lesson]));
  const mapping = collection === 'design' ? designTermLessons : animationTermLessons;
  const links: Record<string, VocabularyLessonLink> = {};
  for (const [termId, lessonId] of Object.entries(mapping)) {
    if (allowed && !allowed.has(termId)) continue;
    const lesson = lessonId ? byId.get(lessonId) : undefined;
    if (lesson) links[termId] = { href: lesson.url, title: lesson.title };
  }
  return links;
}

export function validateVocabularyLessons(catalog: Omit<Catalog, 'documents'> & { documents: Array<Catalog['documents'][number] & { body?: string }> }) {
  const configs = [
    { collection: 'design' as const, courseId: 'design-101', mapping: designTermLessons },
    { collection: 'animation' as const, courseId: 'motion-101', mapping: animationTermLessons },
  ];
  for (const { collection, courseId, mapping } of configs) {
    const course = catalog.courses.find(item => item.id === courseId && item.locale === item.sourceLocale);
    if (!course) throw new Error(`Vocabulary lesson mapping error: missing source course "${courseId}"`);
    const lessons = new Map(course.lessons.map(lesson => [lesson.id, lesson]));
    const bodies = new Map(
      catalog.documents
        .filter(doc => doc.locale === course.locale && doc.data.kind === 'lesson' && doc.data.courseId === courseId && doc.body)
        .map(doc => [doc.data.kind === 'lesson' ? doc.data.lessonId : '', doc.body!]),
    );
    for (const [termId, lessonId] of Object.entries(mapping)) {
      if (!lessonId || !lessons.has(lessonId)) {
        throw new Error(`Vocabulary lesson mapping error (${collection}:${termId}): unknown lesson "${lessonId ?? ''}" in ${courseId}`);
      }
      const body = bodies.get(lessonId);
      if (body) {
        const cardPattern = collection === 'design'
          ? new RegExp(`<VocabularyCard\\s+(?:collection="design"\\s+)?id="${termId}"\\s*/>`)
          : new RegExp(`<VocabularyCard\\s+(?:collection="animation"\\s+id="${termId}"|id="${termId}"\\s+collection="animation")\\s*/>`);
        if (!cardPattern.test(body)) {
          throw new Error(`Vocabulary lesson mapping error (${collection}:${termId}): main lesson "${courseId}/${lessonId}" does not embed <VocabularyCard> for "${termId}"`);
        }
      }
    }
  }
}
