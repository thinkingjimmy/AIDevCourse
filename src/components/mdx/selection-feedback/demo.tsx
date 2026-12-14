'use client';

import { useRef } from 'react';
import { CursorIcon } from '@phosphor-icons/react/dist/ssr/Cursor';
import { CursorTextIcon } from '@phosphor-icons/react/dist/ssr/CursorText';
import { SelectionAction, selectionMenuClass } from '@/components/course/feedback/selection-action';
import { DemoPlaybackOverlay, demoScreenClass } from '../demos/playback-overlay';
import { useTimelinePlayback } from '../demos/use-timeline-playback';
import styles from './demo.module.css';

const passage = '根据上下文';
const duration = 6600;
const captions = [
  { at: 0, text: '用鼠标拖选正文中的文字' },
  { at: 1800, text: '松开鼠标，菜单就会出现' },
  { at: 2700, text: '看不懂？点击「提问」' },
  { at: 4400, text: '发现错误？点击「纠错」' },
  { at: duration, text: <>用鼠标选中文字，<span className="inline-block">点击「提问」或「纠错」</span></> },
];

function progress(time: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function SelectionFeedbackDemo() {
  const frame = useRef<HTMLDivElement>(null);
  const playback = useTimelinePlayback(frame, { duration, posterTime: duration });
  const time = playback.ready ? playback.time : duration;
  const drag = progress(time, 450, 1650);
  const selected = Math.round(passage.length * drag);
  const open = progress(time, 1800, 2000);
  const question = progress(time, 2700, 3200);
  const correction = progress(time, 4400, 4850);
  const active = time >= 4750 && time < 6100 ? 'correction' : time >= 3100 && time < 4500 ? 'question' : undefined;
  const click = time < 4400 ? progress(time, 3650, 4000) : progress(time, 5350, 5700);
  const pressed = Math.sin(Math.PI * click);

  // Keep the drag relative to the selected text and the two targets relative to the menu center.
  const x = `calc(${(drag - question / 2) * 100}% + ${(2 * correction - question) * 1.75}rem)`;
  const y = `calc(${-question * 50}% - ${question * 1.15}rem)`;

  return <figure aria-label="划线提问和纠错演示" lang="zh-CN" data-selection-demo
    className="not-prose my-6 overflow-hidden rounded-sm border border-border bg-background text-foreground select-none">
    <div ref={frame} className={demoScreenClass} data-playing={playback.playing}>
      <div aria-hidden className={styles.scene}>
        模型会<span className="relative inline-block">
          <span data-selection-highlight className="bg-brand text-white">{passage.slice(0, selected)}</span>{passage.slice(selected)}
          {open > 0 && <span className={`${selectionMenuClass} ${styles.menu}`} data-active={active}
            style={{ opacity: open, transform: `translateY(${(1 - open) * 4}px) scale(${0.97 + open * 0.03})` }}>
            <SelectionAction kind="question" />
            <SelectionAction kind="correction" />
          </span>}
          {time < 6150 && <span className={styles.cursor} style={{
            transform: `translate(${x}, ${y})`,
            opacity: progress(time, 0, 200) - progress(time, 5900, 6150),
          }}>
            {time < 1800 ? <CursorTextIcon size={22} weight="bold" className="-translate-x-1/2" /> : <>
              <span className="absolute -left-3 size-6 rounded-full border-2 border-brand"
                style={{ opacity: 0.65 * pressed, transform: `scale(${0.6 + click})` }} />
              <CursorIcon size={23} weight="fill" className="absolute top-1/2 -left-1 -mt-1 origin-top-left" style={{ transform: `scale(${1 - 0.05 * pressed})` }} />
            </>}
          </span>}
        </span>作答。
      </div>
      <DemoPlaybackOverlay
        caption={captions.findLast(caption => time >= caption.at)!.text}
        controlsProps={{ hidden: !playback.ready || playback.reduced }}
        duration={duration}
        playback={playback}
      />
    </div>
  </figure>;
}
