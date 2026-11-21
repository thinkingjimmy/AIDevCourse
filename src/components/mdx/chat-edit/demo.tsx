'use client';

import { useId, useRef } from 'react';
import { DemoPlaybackOverlay, demoScreenClass } from '@/components/mdx/demos/playback-overlay';
import { useTimelinePlayback } from '@/components/mdx/demos/use-timeline-playback';
import { duration, frameAt, posterTime } from './model';
import { ChatEditScene } from './scene';

export function ChatEditMessageDemo() {
  const captionId = useId();
  const frame = useRef<HTMLDivElement>(null);
  const playback = useTimelinePlayback(frame, { duration, posterTime });
  const current = frameAt(playback.time);

  return <figure data-chat-edit-demo aria-labelledby={captionId} lang="zh-CN" className="not-prose my-6 overflow-hidden rounded-sm border border-border bg-background text-foreground">
    <figcaption id={captionId} className="sr-only">编辑上一条提问并重新生成回答的动画演示</figcaption>
    <div ref={frame} data-chat-edit-animation data-time={playback.time} data-playing={playback.playing} data-ready={playback.ready} data-reduced={playback.reduced}>
      <div data-chat-edit-screen className={`${demoScreenClass} [@media(scripting:none)]:hidden`}>
        <ChatEditScene time={playback.time} playing={playback.playing} />
        <DemoPlaybackOverlay
          caption={current.caption}
          captionProps={{ 'data-chat-edit-caption': '' }}
          controlsProps={{ 'data-chat-edit-controls': '' }}
          duration={duration}
          playback={playback}
        />
      </div>
      <noscript>
        <ChatEditScene time={posterTime} />
        <p className="sr-only">悬停上一条提问气泡 → 点击下方编辑按钮 → 补充背景和要求 → 点击保存并发送 → 从干净上下文重新生成更准确的回答</p>
      </noscript>
    </div>
  </figure>;
}
