'use client';

import type { ReactNode } from 'react';
import { ArrowCounterClockwiseIcon } from '@phosphor-icons/react/dist/ssr/ArrowCounterClockwise';
import { PauseIcon } from '@phosphor-icons/react/dist/ssr/Pause';
import { PlayIcon } from '@phosphor-icons/react/dist/ssr/Play';
import { Button } from '@/components/ui/button';
import styles from './playback-overlay.module.css';

interface DemoPlaybackOverlayProps {
  caption: ReactNode;
  captionProps?: Record<string, string | boolean | undefined>;
  controlsProps?: Record<string, string | boolean | undefined>;
  duration: number;
  playback: {
    ready: boolean;
    time: number;
    playing: boolean;
    reduced: boolean;
    toggle: () => void;
    replay: () => void;
  };
}

export function DemoPlaybackOverlay({
  caption,
  captionProps,
  controlsProps,
  duration,
  playback,
}: DemoPlaybackOverlayProps) {
  const finished = playback.time >= duration;
  const action = playback.reduced ? '查看修改结果' : playback.playing ? '暂停演示' : finished ? '重新播放' : playback.time > 0 ? '继续播放' : '播放演示';
  const replayAction = playback.reduced ? '查看初始状态' : '从头播放';
  const controlClass = 'size-9 rounded-sm text-muted-foreground hover:bg-surface hover:text-foreground';

  return <div className={styles.overlay}>
    <p role="status" aria-atomic="true" {...captionProps} className={`${styles.caption} text-sm font-medium leading-copy`}>
      {caption}
    </p>
    <div {...controlsProps} className={styles.controls}>
      <Button variant="plain" size="reset" aria-label={action} title={action} disabled={!playback.ready} onClick={playback.toggle} className={controlClass}>
        {playback.playing ? <PauseIcon aria-hidden size={15} /> : <PlayIcon aria-hidden size={15} />}
      </Button>
      <Button variant="plain" size="reset" aria-label={replayAction} title={replayAction} disabled={!playback.ready} onClick={playback.replay} className={controlClass}>
        <ArrowCounterClockwiseIcon aria-hidden size={15} />
      </Button>
    </div>
  </div>;
}

export const demoScreenClass = styles.screen;
