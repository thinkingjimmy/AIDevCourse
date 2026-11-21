'use client';

import { useId, useRef } from 'react';
import { DemoPlaybackOverlay, demoScreenClass } from '@/components/mdx/demos/playback-overlay';
import { duration, frameAt, posterTime } from './inspector/model';
import { InspectorScene } from './inspector/scene';
import { useInspectorPlayback } from './inspector/use-playback';

export function FrontendInspectorDemo() {
  const captionId = useId();
  const frame = useRef<HTMLDivElement>(null);
  const playback = useInspectorPlayback(frame);
  const current = frameAt(playback.time);
  const [beforeKey, afterKey] = current.caption.split('Enter');
  const caption = <span>{current.confirming ? <>{beforeKey}<kbd className="inline-flex min-h-7 items-center rounded-sm border border-white/60 bg-white/10 px-1.5 font-mono text-sm font-semibold">Enter</kbd>{afterKey}</> : current.caption}</span>;

  return <figure data-frontend-inspector aria-labelledby={captionId} lang="zh-CN" className="not-prose my-8 overflow-hidden rounded-sm border border-border bg-background text-foreground">
    <figcaption id={captionId} className="sr-only">浏览器检查与文字修改演示</figcaption>
    <div ref={frame} data-inspector-animation data-time={playback.time} data-playing={playback.playing} data-ready={playback.ready} data-reduced={playback.reduced}>
      <div data-inspector-screen className={`${demoScreenClass} [@media(scripting:none)]:hidden`}>
        <InspectorScene time={playback.time} playing={playback.playing} />
        <DemoPlaybackOverlay
          caption={caption}
          captionProps={{ 'data-inspector-caption': '', 'data-confirming': current.confirming }}
          controlsProps={{ 'data-inspector-controls': '' }}
          duration={duration}
          playback={playback}
        />
      </div>
      <noscript><InspectorScene time={posterTime} /><p className="sr-only">右键检查 → 点击元素选择器 → 悬停并点击标题 → Elements 双击文字 → 输入新标题 → Enter</p></noscript>
    </div>
  </figure>;
}
