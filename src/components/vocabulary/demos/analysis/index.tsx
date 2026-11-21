import type { AnalysisTermId } from '@/lib/vocabulary/catalog';
import { AbTestDemo, HeatmapDemo, SessionRecordingDemo, FunnelDemo, ScrollDepthDemo } from './behavior';
import { ConversionDemo, BounceRateDemo, RetentionDemo, ChurnDemo, NpsDemo } from './metrics';

export function AnalysisDemo({ id }: { id: AnalysisTermId }) {
  switch (id) {
    case 'a-b-test': return <AbTestDemo />;
    case 'heatmap': return <HeatmapDemo />;
    case 'session-recording': return <SessionRecordingDemo />;
    case 'funnel': return <FunnelDemo />;
    case 'conversion': return <ConversionDemo />;
    case 'bounce-rate': return <BounceRateDemo />;
    case 'retention': return <RetentionDemo />;
    case 'churn': return <ChurnDemo />;
    case 'nps': return <NpsDemo />;
    case 'scroll-depth': return <ScrollDepthDemo />;
  }
}
