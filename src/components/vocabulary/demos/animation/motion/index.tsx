import type { MotionTermId } from '@/lib/vocabulary/animation';
import {
  EasingDemo, EaseOutDemo, EaseInDemo, EaseInOutDemo, LinearDemo, CubicBezierDemo, AsymmetricEasingDemo,
  SpringDemo, StiffnessDemo, DampingDemo, MassDemo, BounceDemo, PerceptualDurationDemo, MomentumDemo, VelocityDemo, InterruptibleDemo,
} from './curves';
import {
  KeyframesDemo, InterpolationDemo, StaggerDemo, OrchestrationDemo, DelayDemo, DurationDemo, FillModeDemo, SteppedAnimationDemo, ChoreographyDemo,
} from './timing';
import {
  TranslateDemo, ScaleDemo, RotateDemo, SkewDemo, TiltFlipDemo, PerspectiveDemo, TransformOriginDemo, OriginAwareDemo,
} from './transforms';
import {
  CrossfadeDemo, ContinuityDemo, MorphDemo, SharedElementDemo, LayoutAnimationDemo, AccordionCollapseDemo,
  DirectionAwareDemo, EnterExitAsymmetryDemo, SharedAxisDemo, ScrollRevealDemo, ScrollDrivenDemo, ParallaxDemo, PageTransitionDemo, ViewTransitionDemo,
} from './transitions';
import {
  HoverEffectDemo, PressTapDemo, HoldToConfirmDemo, DragDemo, DragToReorderDemo, SwipeToDismissDemo,
  RubberBandingDemo, ShakeWiggleDemo, RippleDemo, MotionFeedbackDemo,
} from './feedback';
import {
  MarqueeDemo, LoopDemo, AlternateYoyoDemo, OrbitDemo, PulseDemo, FloatDemo, IdleAnimationDemo,
  BlurDemo, ClipPathDemo, MaskDemo, BeforeAfterDemo, LineDrawingDemo, TextMorphDemo, SkeletonShimmerDemo,
  NumberTickerDemo, TabularNumbersDemo, TypewriterDemo,
} from './effects';
import {
  FrameRateDemo, JankDemo, DroppedFrameDemo, CompositingDemo, WillChangeDemo, LayoutThrashingDemo,
  TransitionPropertyDemo, GpuCompositingDemo, PurposefulDemo, AnticipationDemo, FollowThroughDemo,
  SquashStretchDemo, PerceivedPerformanceDemo, FrequencyOfUseDemo, SpatialConsistencyDemo,
  HardwareAccelerationDemo, ReducedMotionDemo,
} from './principles';

export function MotionDemo({ id }: { id: MotionTermId }) {
  switch (id) {
    case 'keyframes': return <KeyframesDemo />;
    case 'interpolation-tween': return <InterpolationDemo />;
    case 'stagger': return <StaggerDemo />;
    case 'orchestration': return <OrchestrationDemo />;
    case 'delay': return <DelayDemo />;
    case 'duration': return <DurationDemo />;
    case 'fill-mode': return <FillModeDemo />;
    case 'stepped-animation': return <SteppedAnimationDemo />;
    case 'choreography': return <ChoreographyDemo />;
    case 'translate': return <TranslateDemo />;
    case 'scale': return <ScaleDemo />;
    case 'rotate': return <RotateDemo />;
    case 'skew': return <SkewDemo />;
    case '3d-tilt-flip': return <TiltFlipDemo />;
    case 'perspective': return <PerspectiveDemo />;
    case 'transform-origin': return <TransformOriginDemo />;
    case 'origin-aware-animation': return <OriginAwareDemo />;
    case 'crossfade': return <CrossfadeDemo />;
    case 'continuity-transition': return <ContinuityDemo />;
    case 'morph': return <MorphDemo />;
    case 'shared-element-transition': return <SharedElementDemo />;
    case 'layout-animation': return <LayoutAnimationDemo />;
    case 'accordion-collapse': return <AccordionCollapseDemo />;
    case 'direction-aware-transition': return <DirectionAwareDemo />;
    case 'enter-vs-exit-asymmetry': return <EnterExitAsymmetryDemo />;
    case 'shared-axis-transition': return <SharedAxisDemo />;
    case 'scroll-reveal': return <ScrollRevealDemo />;
    case 'scroll-driven-animation': return <ScrollDrivenDemo />;
    case 'parallax': return <ParallaxDemo />;
    case 'page-transition': return <PageTransitionDemo />;
    case 'view-transition': return <ViewTransitionDemo />;
    case 'hover-effect': return <HoverEffectDemo />;
    case 'press-tap-feedback': return <PressTapDemo />;
    case 'hold-to-confirm': return <HoldToConfirmDemo />;
    case 'drag': return <DragDemo />;
    case 'drag-to-reorder': return <DragToReorderDemo />;
    case 'swipe-to-dismiss': return <SwipeToDismissDemo />;
    case 'rubber-banding': return <RubberBandingDemo />;
    case 'shake-wiggle': return <ShakeWiggleDemo />;
    case 'ripple': return <RippleDemo />;
    case 'motion-as-feedback': return <MotionFeedbackDemo />;
    case 'easing': return <EasingDemo />;
    case 'ease-out': return <EaseOutDemo />;
    case 'ease-in': return <EaseInDemo />;
    case 'ease-in-out': return <EaseInOutDemo />;
    case 'linear': return <LinearDemo />;
    case 'cubic-bezier': return <CubicBezierDemo />;
    case 'asymmetric-easing': return <AsymmetricEasingDemo />;
    case 'spring': return <SpringDemo />;
    case 'stiffness-tension': return <StiffnessDemo />;
    case 'damping': return <DampingDemo />;
    case 'mass': return <MassDemo />;
    case 'bounce': return <BounceDemo />;
    case 'perceptual-duration': return <PerceptualDurationDemo />;
    case 'momentum': return <MomentumDemo />;
    case 'velocity': return <VelocityDemo />;
    case 'interruptible-animation': return <InterruptibleDemo />;
    case 'marquee': return <MarqueeDemo />;
    case 'loop': return <LoopDemo />;
    case 'alternate-yoyo': return <AlternateYoyoDemo />;
    case 'orbit': return <OrbitDemo />;
    case 'pulse': return <PulseDemo />;
    case 'float': return <FloatDemo />;
    case 'idle-animation': return <IdleAnimationDemo />;
    case 'blur': return <BlurDemo />;
    case 'clip-path': return <ClipPathDemo />;
    case 'mask': return <MaskDemo />;
    case 'before-after-slider': return <BeforeAfterDemo />;
    case 'line-drawing': return <LineDrawingDemo />;
    case 'text-morph': return <TextMorphDemo />;
    case 'skeleton-shimmer': return <SkeletonShimmerDemo />;
    case 'number-ticker': return <NumberTickerDemo />;
    case 'tabular-numbers': return <TabularNumbersDemo />;
    case 'typewriter': return <TypewriterDemo />;
    case 'frame-rate-fps': return <FrameRateDemo />;
    case 'jank': return <JankDemo />;
    case 'dropped-frame': return <DroppedFrameDemo />;
    case 'compositing': return <CompositingDemo />;
    case 'will-change': return <WillChangeDemo />;
    case 'layout-thrashing': return <LayoutThrashingDemo />;
    case 'transition-property': return <TransitionPropertyDemo />;
    case 'gpu-compositing': return <GpuCompositingDemo />;
    case 'purposeful-animation': return <PurposefulDemo />;
    case 'anticipation': return <AnticipationDemo />;
    case 'follow-through': return <FollowThroughDemo />;
    case 'squash-stretch': return <SquashStretchDemo />;
    case 'perceived-performance': return <PerceivedPerformanceDemo />;
    case 'frequency-of-use': return <FrequencyOfUseDemo />;
    case 'spatial-consistency': return <SpatialConsistencyDemo />;
    case 'hardware-acceleration': return <HardwareAccelerationDemo />;
    case 'reduced-motion': return <ReducedMotionDemo />;
  }
}
