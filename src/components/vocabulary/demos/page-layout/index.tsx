import type { LayoutTermId } from '@/lib/vocabulary/catalog';
import { BorderRadiusDemo, GapDemo, NegativeSpaceDemo, FlexboxDemo, AutoLayoutDemo } from './spacing';
import { LayoutShiftDemo, OverflowDemo, StickyPositioningDemo, AspectRatioDemo, ViewportUnitsDemo } from './behavior';
import { SafeAreaDemo, MaxWidthDemo, BreakpointDemo, ResponsiveDemo } from './responsive';
import { GridDemo, AsymmetryDemo, BaselineGridDemo, ZIndexDemo } from './structure';

export function LayoutDemo({ id }: { id: LayoutTermId }) {
  switch (id) {
    case 'border-radius': return <BorderRadiusDemo />;
    case 'gap': return <GapDemo />;
    case 'negative-space': return <NegativeSpaceDemo />;
    case 'flexbox': return <FlexboxDemo />;
    case 'auto-layout': return <AutoLayoutDemo />;
    case 'layout-shift': return <LayoutShiftDemo />;
    case 'overflow': return <OverflowDemo />;
    case 'sticky-positioning': return <StickyPositioningDemo />;
    case 'aspect-ratio': return <AspectRatioDemo />;
    case 'viewport-units': return <ViewportUnitsDemo />;
    case 'safe-area': return <SafeAreaDemo />;
    case 'max-width': return <MaxWidthDemo />;
    case 'breakpoint': return <BreakpointDemo />;
    case 'responsive': return <ResponsiveDemo />;
    case 'grid': return <GridDemo />;
    case 'asymmetry': return <AsymmetryDemo />;
    case 'baseline-grid': return <BaselineGridDemo />;
    case 'z-index': return <ZIndexDemo />;
  }
}
