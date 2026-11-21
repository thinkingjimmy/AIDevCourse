import type { CopywritingTermId } from '@/lib/vocabulary/catalog';
import { MicrocopyDemo, CtaDemo, ErrorMessageDemo, SuccessMessageDemo, DestructiveLanguageDemo } from './actions';
import { PlaceholderDemo, SentenceCaseDemo, FrontLoadingDemo, InlineErrorDemo, ScannabilityDemo } from './clarity';
import { VoiceDemo, ToneDemo, TruncationStrategyDemo, ContextualHelpDemo, NumericFormattingDemo } from './voice';

export function CopywritingDemo({ id }: { id: CopywritingTermId }) {
  switch (id) {
    case 'microcopy': return <MicrocopyDemo />;
    case 'cta': return <CtaDemo />;
    case 'error-message': return <ErrorMessageDemo />;
    case 'placeholder': return <PlaceholderDemo />;
    case 'sentence-case': return <SentenceCaseDemo />;
    case 'front-loading': return <FrontLoadingDemo />;
    case 'inline-error': return <InlineErrorDemo />;
    case 'voice': return <VoiceDemo />;
    case 'tone': return <ToneDemo />;
    case 'success-message': return <SuccessMessageDemo />;
    case 'destructive-language': return <DestructiveLanguageDemo />;
    case 'scannability': return <ScannabilityDemo />;
    case 'truncation-strategy': return <TruncationStrategyDemo />;
    case 'contextual-help': return <ContextualHelpDemo />;
    case 'numeric-formatting': return <NumericFormattingDemo />;
  }
}
