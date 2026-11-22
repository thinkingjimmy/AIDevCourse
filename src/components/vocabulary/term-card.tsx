import { useId } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { VocabularyLessonLink } from '@/lib/vocabulary/lessons';
import {
  isAccessibilityTermId, isAnalysisTermId, isColorTermId, isComponentsTermId, isCopywritingTermId,
  isIconographyTermId, isInformationArchitectureTermId, isInteractionTermId, isLayoutTermId, isToolsTermId,
} from '@/lib/vocabulary/catalog';
import { isAnimationTermId, isMotionTermId } from '@/lib/vocabulary/animation';
import { isProgrammingTermId } from '@/lib/vocabulary/programming';
import { vocabularyCollections, type DictionaryTermId, type VocabularyKind } from '@/lib/vocabulary/collections';
import { TypographyDemo } from './demos/typography-demo';
import { ColorDemo } from './demos/color';
import { IconographyDemo } from './demos/iconography';
import { LayoutDemo } from './demos/page-layout';
import { InteractionDemo } from './demos/interaction';
import { AccessibilityDemo } from './demos/accessibility';
import { InformationArchitectureDemo } from './demos/ia';
import { CopywritingDemo } from './demos/copywriting';
import { ToolsDemo } from './demos/tools';
import { AnalysisDemo } from './demos/analysis';
import { ComponentsDemo } from './demos/components';
import { EntranceDemo } from './demos/animation/entrance-demo';
import { MotionDemo } from './demos/animation/motion';
import { StaticWebsiteDemo } from './demos/programming/static-website';

function renderDemo(id: DictionaryTermId) {
  if (isProgrammingTermId(id)) return <StaticWebsiteDemo />;
  if (isMotionTermId(id)) return <MotionDemo id={id} />;
  if (isAnimationTermId(id)) return <EntranceDemo id={id} />;
  if (isColorTermId(id)) return <ColorDemo id={id} />;
  if (isIconographyTermId(id)) return <IconographyDemo id={id} />;
  if (isLayoutTermId(id)) return <LayoutDemo id={id} />;
  if (isInteractionTermId(id)) return <InteractionDemo id={id} />;
  if (isAccessibilityTermId(id)) return <AccessibilityDemo id={id} />;
  if (isInformationArchitectureTermId(id)) return <InformationArchitectureDemo id={id} />;
  if (isCopywritingTermId(id)) return <CopywritingDemo id={id} />;
  if (isToolsTermId(id)) return <ToolsDemo id={id} />;
  if (isAnalysisTermId(id)) return <AnalysisDemo id={id} />;
  if (isComponentsTermId(id)) return <ComponentsDemo id={id} />;
  return <TypographyDemo id={id} />;
}

function termSubject(id: DictionaryTermId) {
  if (isProgrammingTermId(id)) return 'programming';
  if (isAnimationTermId(id)) return 'animation';
  if (isColorTermId(id)) return 'color';
  if (isIconographyTermId(id)) return 'iconography';
  if (isLayoutTermId(id)) return 'layout';
  if (isInteractionTermId(id)) return 'interaction';
  if (isAccessibilityTermId(id)) return 'accessibility';
  if (isInformationArchitectureTermId(id)) return 'information-architecture';
  if (isCopywritingTermId(id)) return 'copywriting';
  if (isToolsTermId(id)) return 'tools';
  if (isAnalysisTermId(id)) return 'analysis';
  if (isComponentsTermId(id)) return 'components';
  return 'typography';
}

export function TermCard({
  id, english, selected = false, collection, heading = 'h2', demoLoaded = true, embedded = false, lessonLink,
}: {
  id: DictionaryTermId; english: string; selected?: boolean; collection: VocabularyKind;
  heading?: 'h2' | 'h3'; demoLoaded?: boolean; embedded?: boolean; lessonLink?: VocabularyLessonLink;
}) {
  const t = useTranslations(vocabularyCollections[collection].namespace);
  const uniqueId = useId();
  const title = t(`terms.${id}.title`);
  const subject = termSubject(id);
  const titleId = embedded ? `${uniqueId}-${id}-title` : `${id}-title`;
  return <article id={embedded ? undefined : id} data-term={id} data-selected={embedded ? undefined : selected}
    data-demo-loaded={demoLoaded ? 'true' : 'false'}
    className={cn(`vocabulary-term vocabulary-${subject}`)} tabIndex={embedded ? undefined : -1} aria-labelledby={titleId}>
    <Card className="vocabulary-card @container/card h-full py-6">
      <CardHeader className="@max-2xs/card:px-4">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5">
          <CardTitle as={heading} id={titleId} className="m-0 text-lg leading-snug">{title}</CardTitle>
          {title !== english && <span lang="en" className="text-caption text-muted-foreground">{english}</span>}
        </div>
        <CardDescription className="vocabulary-definition m-0 leading-body text-reading">{t(`terms.${id}.description`)}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col py-0 @max-2xs/card:px-4">
        {demoLoaded ? renderDemo(id) : <div className="vocabulary-demo-placeholder" aria-hidden />}
      </CardContent>
      {!embedded && lessonLink && <footer className="vocabulary-lesson-footer @max-2xs/card:px-4">
        <Link href={lessonLink.href} prefetch={false} className="vocabulary-lesson-link" data-slot="vocabulary-lesson-link">
          <span>{t('mainLesson', { title: lessonLink.title })}</span>
          <ArrowRightIcon size={14} aria-hidden />
        </Link>
      </footer>}
    </Card>
  </article>;
}
