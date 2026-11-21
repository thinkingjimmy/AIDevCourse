'use client';

import { useLayoutEffect, useRef } from 'react';
import { CaretLeftIcon } from '@phosphor-icons/react/dist/ssr/CaretLeft';
import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr/CaretRight';
import { CopyIcon } from '@phosphor-icons/react/dist/ssr/Copy';
import { CursorIcon } from '@phosphor-icons/react/dist/ssr/Cursor';
import { CursorTextIcon } from '@phosphor-icons/react/dist/ssr/CursorText';
import { PencilSimpleIcon } from '@phosphor-icons/react/dist/ssr/PencilSimple';
import { RobotIcon } from '@phosphor-icons/react/dist/ssr/Robot';
import { UserIcon } from '@phosphor-icons/react/dist/ssr/User';
import { cursorStops, editedPrompt, frameAt, improvedReply, offTrackReply, originalPrompt } from './model';
import styles from './scene.module.css';

export function ChatEditScene({ time, playing = false }: { time: number; playing?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const lastPoints = useRef<Record<string, { x: number; y: number }>>({});
  const frame = frameAt(time);
  const { storyTime } = frame;

  useLayoutEffect(() => {
    const stage = root.current;
    if (!stage || !cursor.current) return;

    const point = (target: string) => {
      const bounds = stage.getBoundingClientRect();
      const node = stage.querySelector<HTMLElement>(`[data-chat-edit-target="${target}"]`);
      if (!node) {
        if (lastPoints.current[target]) return lastPoints.current[target];
        const fallback = stage.querySelector<HTMLElement>('[data-chat-edit-target="origin"]')!.getBoundingClientRect();
        return { x: fallback.left - bounds.left + fallback.width / 2, y: fallback.top - bounds.top + fallback.height / 2 };
      }
      const box = node.getBoundingClientRect();
      const coords = target === 'editor'
        ? { x: box.left - bounds.left + Math.min(box.width * 0.65, 160), y: box.top - bounds.top + Math.min(box.height * 0.65, 24) }
        : { x: box.left - bounds.left + box.width / 2, y: box.top - bounds.top + box.height / 2 };
      lastPoints.current[target] = coords;
      return coords;
    };

    const position = () => {
      const after = cursorStops.findIndex((stop) => stop.time > storyTime);
      const next = after < 0 ? cursorStops.at(-1)! : cursorStops[after];
      const previous = cursorStops[Math.max(0, (after < 0 ? cursorStops.length - 1 : after) - 1)];
      const from = point(previous.target);
      const to = point(next.target);
      const progress = next.time === previous.time ? 1 : Math.max(0, Math.min(1, (storyTime - previous.time) / (next.time - previous.time)));
      const eased = progress * progress * (3 - 2 * progress);
      cursor.current!.style.transform = `translate3d(${from.x + (to.x - from.x) * eased}px, ${from.y + (to.y - from.y) * eased}px, 0)`;
    };

    position();
    const observer = new ResizeObserver(position);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [storyTime, frame.editing]);

  return <div ref={root} data-chat-edit-scene data-scene-time={time} data-reply-state={frame.replyState} className={styles.scene} aria-hidden>
    <div className={styles.thread}>
      <div className={styles.userRow}>
        <div className={styles.userColumn} data-editing={frame.editing}>
          {frame.editing ? (
            <div data-chat-edit-editor className={styles.editorCard}>
              <div data-chat-edit-target="editor" className={styles.editorText}>
                <span>{frame.editorText}</span>
                {frame.typing && <span className={styles.caret} />}
              </div>
              <div className={styles.editorFooter}>
                <span className={styles.cancelBtn}>取消</span>
                <span data-chat-edit-target="send" data-active={frame.sendHovered} className={styles.sendBtn}>保存并发送</span>
              </div>
            </div>
          ) : (
            <>
              <div data-chat-edit-prompt data-chat-edit-target="bubble" data-hovered={frame.bubbleHovered} className={styles.userBubble}>
                {frame.submitted ? editedPrompt : originalPrompt}
              </div>
              <div data-chat-edit-actions data-visible={frame.actionsVisible} className={styles.actions}>
                {frame.submitted && (
                  <span data-chat-edit-branch className={styles.branchCounter}>
                    <CaretLeftIcon size={11} />
                    <span>2 / 2</span>
                    <CaretRightIcon size={11} />
                  </span>
                )}
                <span className={styles.actionBtn}>
                  <CopyIcon size={14} />
                </span>
                <span data-chat-edit-button data-chat-edit-target="edit" data-active={frame.editHovered} className={styles.actionBtn}>
                  <PencilSimpleIcon size={14} />
                  <span className={styles.tooltip} data-visible={frame.editHovered}>编辑</span>
                </span>
              </div>
            </>
          )}
        </div>
        <span className={styles.avatar}>
          <UserIcon size={16} />
        </span>
      </div>

      <div className={styles.assistantRow}>
        <span className={styles.avatar}>
          <RobotIcon size={16} />
        </span>
        <div className={styles.assistantSlot}>
          <div data-chat-edit-offtrack data-dimmed={frame.editing} data-hidden={frame.submitted} className={styles.assistantBubble}>
            <span className={`${styles.replyTag} ${styles.replyTagOffTrack}`}>跑偏回答</span>
            <span className={styles.replySubject}>{offTrackReply.subject}</span>
            <span className={styles.replyBody}>{offTrackReply.body}</span>
          </div>

          <div data-chat-edit-regenerating data-visible={frame.regenerating} className={styles.regenerating}>
            <span className={styles.pulseDot} />
            <span>正在基于修改后的提问重新生成…</span>
          </div>

          <div data-chat-edit-improved data-hidden={!frame.regenerated} className={styles.assistantBubble}>
            <span className={`${styles.replyTag} ${styles.replyTagImproved}`}>重新生成</span>
            <span className={styles.replySubject}>{improvedReply.subject}</span>
            <span className={styles.replyBody}>{improvedReply.body}</span>
          </div>
        </div>
      </div>
    </div>

    <span data-chat-edit-target="origin" className={styles.origin} />
    <div ref={cursor} className={styles.cursor} data-playing={playing}>
      <span className={styles.clickRing} data-visible={frame.click} />
      {frame.textCursor ? <CursorTextIcon size={22} weight="bold" /> : <CursorIcon size={24} weight="fill" />}
    </div>
  </div>;
}
