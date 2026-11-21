'use client';
import { useId, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowClockwiseIcon } from '@phosphor-icons/react/dist/ssr/ArrowClockwise';
import { ArrowDownIcon } from '@phosphor-icons/react/dist/ssr/ArrowDown';
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr/ArrowLeft';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { ArrowUpIcon } from '@phosphor-icons/react/dist/ssr/ArrowUp';
import { CaretDownIcon } from '@phosphor-icons/react/dist/ssr/CaretDown';
import { GaugeIcon } from '@phosphor-icons/react/dist/ssr/Gauge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger,
} from '@/components/ui/overlays/dropdown-menu';
import type { EntranceTermId } from '@/lib/vocabulary/animation';
import { DemoFrame } from '../controls';
import { AnimatedScene } from './animated-scene';
import { directions, useEntrance, type Direction } from './use-entrance';

const subscribeToHydration = () => () => {};
// Each arrow shows the travel direction: content that enters from the left moves right.
const directionIcons = { left: ArrowRightIcon, right: ArrowLeftIcon, top: ArrowDownIcon, bottom: ArrowUpIcon } as const;

function DirectionIcon({ direction }: { direction: Direction }) {
  const Icon = directionIcons[direction];
  return <Icon size={16} weight="bold" aria-hidden />;
}

export function EntranceDemo({ id }: { id: EntranceTermId }) {
  const t = useTranslations('AnimationVocabulary');
  const controlId = useId();
  const ready = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const { playback, phase, reduced, slow, setSlow, direction, setDirection, toggles, play, complete } = useEntrance(id);
  const action = id === 'enter-exit' ? (playback.visible ? 'remove' : 'add') : 'replay';
  return <div className="entrance-demo" data-animation={id} data-phase={phase} data-ready={ready}>
    <DemoFrame note={t(`terms.${id}.note`)} controls={<>
      <div className="entrance-controls">
        {id === 'slide-in' && <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="min-h-11 gap-1 px-3" aria-label={t('demo.direction')} title={t(`demo.${direction}`)}>
              <DirectionIcon direction={direction} />
              <CaretDownIcon size={12} aria-hidden />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuRadioGroup value={direction} onValueChange={value => setDirection(value as Direction)}>
              {directions.map(dir => <DropdownMenuRadioItem key={dir} value={dir}>
                <span className="flex items-center gap-2"><DirectionIcon direction={dir} />{t(`demo.${dir}`)}</span>
              </DropdownMenuRadioItem>)}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>}
        <Button variant="brand-outline" className="min-h-11" aria-controls={controlId}
          onClick={() => play(id === 'enter-exit' ? !playback.visible : id !== 'fade-out')}>
          {!toggles && <ArrowClockwiseIcon size={16} aria-hidden />}{t(`demo.${action}`)}
        </Button>
        <Button variant="outline" className="entrance-speed min-h-11" aria-pressed={slow} onClick={() => setSlow(value => !value)}>
          <GaugeIcon size={16} aria-hidden />{t('demo.slow')}
        </Button>
      </div>
      <span className="sr-only" role="status">{t(`demo.${phase}`)}</span>
      <span className="entrance-reduced-note">{t('demo.reducedMotion')}</span>
    </>}>
      <div className="entrance-stage" id={controlId} aria-hidden="true">
        <AnimatedScene id={id} playback={playback} reduced={reduced} slow={slow} onComplete={complete} />
      </div>
    </DemoFrame>
  </div>;
}
