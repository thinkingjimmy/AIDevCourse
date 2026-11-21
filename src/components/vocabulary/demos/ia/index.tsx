import type { InformationArchitectureTermId } from '@/lib/vocabulary/catalog';
import { ProgressiveDisclosureDemo, NavigationDemo, MentalModelDemo, HierarchyDemo, DepthDemo } from './structure';
import { EmptyStateDemo, ErrorStateDemo, OnboardingDemo, ConfirmationDialogDemo, WayfindingDemo } from './states';
import { SignpostDemo, LabellingDemo, SearchEscapeDemo, ContentInventoryDemo, CardSortingDemo } from './research';

export function InformationArchitectureDemo({ id }: { id: InformationArchitectureTermId }) {
  switch (id) {
    case 'progressive-disclosure': return <ProgressiveDisclosureDemo />;
    case 'navigation': return <NavigationDemo />;
    case 'mental-model': return <MentalModelDemo />;
    case 'hierarchy': return <HierarchyDemo />;
    case 'empty-state': return <EmptyStateDemo />;
    case 'error-state': return <ErrorStateDemo />;
    case 'onboarding': return <OnboardingDemo />;
    case 'confirmation-dialog': return <ConfirmationDialogDemo />;
    case 'wayfinding': return <WayfindingDemo />;
    case 'signpost': return <SignpostDemo />;
    case 'labelling': return <LabellingDemo />;
    case 'depth': return <DepthDemo />;
    case 'search-as-escape-hatch': return <SearchEscapeDemo />;
    case 'content-inventory': return <ContentInventoryDemo />;
    case 'card-sorting': return <CardSortingDemo />;
  }
}
