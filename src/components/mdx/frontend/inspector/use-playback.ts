'use client';

import type { RefObject } from 'react';
import { useTimelinePlayback } from '@/components/mdx/demos/use-timeline-playback';
import { duration, posterTime } from './model';

export function useInspectorPlayback(root: RefObject<HTMLDivElement | null>) {
  return useTimelinePlayback(root, { duration, posterTime });
}
