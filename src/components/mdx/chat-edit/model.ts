export const originalPrompt = '帮我写一封请假邮件';
export const addedContext = '，明天因发烧请病假 1 天，发给直属领导，语气简短礼貌';
export const editedPrompt = `${originalPrompt}${addedContext}`;

export const offTrackReply = {
  subject: '主题：请假申请',
  body: '尊敬的各位领导：因本人近期有重要私人事务，特申请于下周一至周三休假三天，望批准……',
} as const;

export const improvedReply = {
  subject: '主题：明日病假申请',
  body: '王总您好，我今晚发烧，明天想请一天病假休息。手头紧急事项已同步给同事，手机保持畅通，谢谢！',
} as const;

const storyDuration = 9600;
const readingPauses = [
  { at: 1100, duration: 600 },
  { at: 1950, duration: 600 },
  { at: 5150, duration: 900 },
  { at: 6050, duration: 500 },
] as const;

function playbackTimeAt(storyTime: number) {
  return storyTime + readingPauses.reduce((total, pause) => total + (pause.at < storyTime ? pause.duration : 0), 0);
}

function storyTimeAt(elapsed: number) {
  let delay = 0;
  for (const pause of readingPauses) {
    const start = pause.at + delay;
    if (elapsed < start) return elapsed - delay;
    if (elapsed < start + pause.duration) return pause.at;
    delay += pause.duration;
  }
  return Math.min(storyDuration, elapsed - delay);
}

export const duration = playbackTimeAt(storyDuration);
export const posterTime = duration;

const captions = [
  { at: 0, text: 'AI 回答跑偏了，把鼠标移到上一条提问' },
  { at: 1350, text: '点击气泡下方的「编辑」按钮' },
  { at: 2350, text: '直接在原消息里补充背景和要求' },
  { at: 5250, text: '点击「保存并发送」' },
  { at: 6450, text: '旧回答被替换，从干净的起点重新生成' },
  { at: 7750, text: '直接得到更准确的回答' },
] as const;

export const cursorStops = [
  { time: 0, target: 'origin' },
  { time: 900, target: 'bubble' },
  { time: 1200, target: 'bubble' },
  { time: 1850, target: 'edit' },
  { time: 2350, target: 'edit' },
  { time: 2800, target: 'editor' },
  { time: 5150, target: 'editor' },
  { time: 5950, target: 'send' },
  { time: 6450, target: 'send' },
  { time: 7200, target: 'origin' },
  { time: storyDuration, target: 'origin' },
] as const;

export function frameAt(elapsed: number) {
  const time = storyTimeAt(elapsed);
  const editing = time >= 2350 && time < 6450;
  const submitted = time >= 6450;
  const regenerating = time >= 6450 && time < 7750;
  const regenerated = time >= 7750;
  const typing = time >= 2850 && time < 5050;
  const typedCount = typing
    ? Math.max(0, Math.ceil(addedContext.length * Math.min(1, (time - 2850) / (5050 - 2850))))
    : time >= 5050
      ? addedContext.length
      : 0;

  return {
    storyTime: time,
    caption: captions.findLast((caption) => time >= caption.at)!.text,
    bubbleHovered: time >= 800 && time < 2350,
    actionsVisible: (time >= 850 && time < 2350) || submitted,
    editHovered: time >= 1550 && time < 2350,
    editing,
    typing,
    editorText: `${originalPrompt}${addedContext.slice(0, typedCount)}`,
    sendHovered: time >= 5750 && time < 6450,
    submitted,
    regenerating,
    regenerated,
    replyState: regenerated ? 'improved' : regenerating ? 'regenerating' : 'off-track',
    click: [2100, 6200].some((at) => time >= at && time < at + 300),
    textCursor: time >= 2750 && time <= 5150,
  } as const;
}
