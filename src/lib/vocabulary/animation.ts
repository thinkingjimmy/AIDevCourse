export const entranceTerms = [
  ['fade-in', 'Fade in'], ['fade-out', 'Fade out'], ['slide-in', 'Slide in'],
  ['scale-in', 'Scale in'], ['pop-in', 'Pop in'],
  ['reveal', 'Reveal'], ['enter-exit', 'Enter / Exit'],
] as const;

export const sequencingTerms = [
  ['keyframes', 'Keyframes'], ['interpolation-tween', 'Interpolation / Tween'],
  ['stagger', 'Stagger'], ['orchestration', 'Orchestration'],
  ['delay', 'Delay'], ['duration', 'Duration'],
  ['fill-mode', 'Fill mode'], ['stepped-animation', 'Stepped animation'],
  ['choreography', 'Choreography'],
] as const;

export const transformTerms = [
  ['translate', 'Translate'], ['scale', 'Scale'],
  ['rotate', 'Rotate'], ['skew', 'Skew'],
  ['3d-tilt-flip', '3D tilt / Flip'], ['perspective', 'Perspective'],
  ['transform-origin', 'Transform origin'], ['origin-aware-animation', 'Origin-aware animation'],
] as const;

export const stateTransitionTerms = [
  ['crossfade', 'Crossfade'], ['continuity-transition', 'Continuity transition'],
  ['morph', 'Morph'], ['shared-element-transition', 'Shared element transition'],
  ['layout-animation', 'Layout animation'], ['accordion-collapse', 'Accordion / Collapse'],
  ['direction-aware-transition', 'Direction-aware transition'],
  ['enter-vs-exit-asymmetry', 'Enter vs exit asymmetry'],
  ['shared-axis-transition', 'Shared axis transition'],
] as const;

export const scrollTerms = [
  ['scroll-reveal', 'Scroll reveal'], ['scroll-driven-animation', 'Scroll-driven animation'],
  ['parallax', 'Parallax'], ['page-transition', 'Page transition'],
  ['view-transition', 'View transition'],
] as const;

export const feedbackMotionTerms = [
  ['hover-effect', 'Hover effect'], ['press-tap-feedback', 'Press / Tap feedback'],
  ['hold-to-confirm', 'Hold to confirm'], ['drag', 'Drag'],
  ['drag-to-reorder', 'Drag to reorder'], ['swipe-to-dismiss', 'Swipe to dismiss'],
  ['rubber-banding', 'Rubber-banding'], ['shake-wiggle', 'Shake / Wiggle'],
  ['ripple', 'Ripple'], ['motion-as-feedback', 'Motion as feedback'],
] as const;

export const easingTerms = [
  ['easing', 'Easing'], ['ease-out', 'Ease-out'],
  ['ease-in', 'Ease-in'], ['ease-in-out', 'Ease-in-out'],
  ['linear', 'Linear'], ['cubic-bezier', 'Cubic-bezier'],
  ['asymmetric-easing', 'Asymmetric easing'],
] as const;

export const springTerms = [
  ['spring', 'Spring'], ['stiffness-tension', 'Stiffness / Tension'],
  ['damping', 'Damping'], ['mass', 'Mass'],
  ['bounce', 'Bounce'], ['perceptual-duration', 'Perceptual duration'],
  ['momentum', 'Momentum'], ['velocity', 'Velocity'],
  ['interruptible-animation', 'Interruptible animation'],
] as const;

export const ambientTerms = [
  ['marquee', 'Marquee'], ['loop', 'Loop'],
  ['alternate-yoyo', 'Alternate (yoyo)'], ['orbit', 'Orbit'],
  ['pulse', 'Pulse'], ['float', 'Float'],
  ['idle-animation', 'Idle animation'],
] as const;

export const polishTerms = [
  ['blur', 'Blur'], ['clip-path', 'Clip-path'],
  ['mask', 'Mask'], ['before-after-slider', 'Before / after slider'],
  ['line-drawing', 'Line drawing'], ['text-morph', 'Text morph'],
  ['skeleton-shimmer', 'Skeleton / Shimmer'], ['number-ticker', 'Number ticker'],
  ['tabular-numbers', 'Tabular numbers'], ['typewriter', 'Typewriter'],
] as const;

export const performanceTerms = [
  ['frame-rate-fps', 'Frame rate (FPS)'], ['jank', 'Jank'],
  ['dropped-frame', 'Dropped frame'], ['compositing', 'Compositing'],
  ['will-change', 'will-change'], ['layout-thrashing', 'Layout thrashing'],
  ['transition-property', 'Transition property'], ['gpu-compositing', 'GPU compositing'],
] as const;

export const principleTerms = [
  ['purposeful-animation', 'Purposeful animation'], ['anticipation', 'Anticipation'],
  ['follow-through', 'Follow-through'], ['squash-stretch', 'Squash & stretch'],
  ['perceived-performance', 'Perceived performance'], ['frequency-of-use', 'Frequency of use'],
  ['spatial-consistency', 'Spatial consistency'], ['hardware-acceleration', 'Hardware acceleration'],
  ['reduced-motion', 'Reduced motion'],
] as const;

export const motionTerms = [
  ...sequencingTerms, ...transformTerms, ...stateTransitionTerms, ...scrollTerms,
  ...feedbackMotionTerms, ...easingTerms, ...springTerms, ...ambientTerms,
  ...polishTerms, ...performanceTerms, ...principleTerms,
] as const;

export type EntranceTermId = typeof entranceTerms[number][0];
export type MotionTermId = typeof motionTerms[number][0];
export type AnimationTermId = EntranceTermId | MotionTermId;

export const animationCategories = [
  { id: 'entrances-and-exits', terms: entranceTerms },
  { id: 'sequencing-and-timing', terms: sequencingTerms },
  { id: 'movement-and-transforms', terms: transformTerms },
  { id: 'transitions-between-states', terms: stateTransitionTerms },
  { id: 'scroll', terms: scrollTerms },
  { id: 'feedback-and-interaction', terms: feedbackMotionTerms },
  { id: 'easing', terms: easingTerms },
  { id: 'spring-animations', terms: springTerms },
  { id: 'looping-and-ambient-motion', terms: ambientTerms },
  { id: 'polish-and-effects', terms: polishTerms },
  { id: 'performance', terms: performanceTerms },
  { id: 'principles-to-know', terms: principleTerms },
] as const;

export function animationCategory(id: string) {
  return animationCategories.find(category => category.id === id);
}

export function isMotionTermId(value: string): value is MotionTermId {
  return motionTerms.some(([id]) => id === value);
}

export function isAnimationTermId(value: string): value is AnimationTermId {
  return animationCategories.some(category => category.terms.some(([id]) => id === value));
}
