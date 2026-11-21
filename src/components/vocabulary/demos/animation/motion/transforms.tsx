'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowClockwiseIcon } from '@phosphor-icons/react/dist/ssr/ArrowClockwise';
import { Button } from '@/components/ui/button';
import { DemoFrame, DemoTabs, Range } from '../../controls';

export function TranslateDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [x, setX] = useState(32);
  return <DemoFrame note={t('translateNote')}
    controls={<Range label="translateX" value={x} min={-48} max={48} step={4} unit="px" onChange={setX} />}>
    <div className="motion-demo motion-xform-stage">
      <div className="motion-xform-ghost" aria-hidden />
      <div className="motion-xform-box" style={{ transform: `translateX(${x}px)` }}>{x}px</div>
    </div>
  </DemoFrame>;
}

export function ScaleDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [scale, setScale] = useState(1.15);
  return <DemoFrame note={t('scaleNote')}
    controls={<Range label="scale" value={scale} min={0.6} max={1.4} step={0.05} unit="×" onChange={setScale} />}>
    <div className="motion-demo motion-xform-stage">
      <div className="motion-xform-box" style={{ transform: `scale(${scale})` }}>{scale}×</div>
    </div>
  </DemoFrame>;
}

export function RotateDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [deg, setDeg] = useState(45);
  return <DemoFrame note={t('rotateNote')}
    controls={<Range label="rotate" value={deg} min={-180} max={180} step={15} unit="°" onChange={setDeg} />}>
    <div className="motion-demo motion-xform-stage">
      <div className="motion-xform-box" style={{ transform: `rotate(${deg}deg)` }}>{deg}°</div>
    </div>
  </DemoFrame>;
}

export function SkewDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [deg, setDeg] = useState(14);
  return <DemoFrame note={t('skewNote')}
    controls={<Range label="skewX" value={deg} min={-24} max={24} step={2} unit="°" onChange={setDeg} />}>
    <div className="motion-demo motion-xform-stage">
      <div className="motion-xform-box" style={{ transform: `skewX(${deg}deg)` }}>{deg}°</div>
    </div>
  </DemoFrame>;
}

export function TiltFlipDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [flipped, setFlipped] = useState(false);
  return <DemoFrame note={t('tiltFlipNote')}
    controls={<Button variant="brand-outline" onClick={() => setFlipped(value => !value)}>{t('flipCard')}</Button>}>
    <div className="motion-demo motion-xform-stage" style={{ perspective: '420px' }}>
      <div className="motion-3d-card" style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(16deg) rotateX(8deg)' }}>
        <span className="motion-3d-front">{t('frontFace')}</span>
        <span className="motion-3d-back">{t('backFace')}</span>
      </div>
    </div>
  </DemoFrame>;
}

export function PerspectiveDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [dist, setDist] = useState(220);
  return <DemoFrame note={t('perspectiveNote')}
    controls={<Range label="perspective" value={dist} min={120} max={800} step={20} unit="px" onChange={setDist} />}>
    <div className="motion-demo motion-xform-stage" style={{ perspective: `${dist}px` }}>
      <div className="motion-xform-box motion-xform-wide" style={{ transform: 'rotateY(38deg)' }}>{dist}px</div>
    </div>
  </DemoFrame>;
}

export function TransformOriginDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [origin, setOrigin] = useState<'center' | 'top-left'>('top-left');
  const [scaled, setScaled] = useState(false);
  const cssOrigin = origin === 'top-left' ? 'top left' : 'center';
  return <DemoTabs label={t('originAnchor')} value={origin} onChange={setOrigin}
    options={[{ value: 'center', label: 'center' }, { value: 'top-left', label: 'top left' }]}
    note={t('originNote')}
    controls={<Button variant="brand-outline" onClick={() => setScaled(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-xform-stage">
      <div className="motion-xform-box" style={{ transformOrigin: cssOrigin, transform: scaled ? 'scale(0.65) rotate(18deg)' : 'scale(1)' }}>
        <span className="motion-origin-dot" data-origin={origin} aria-hidden />
        <code>{cssOrigin}</code>
      </div>
    </div>
  </DemoTabs>;
}

export function OriginAwareDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'center' | 'trigger'>('trigger');
  const [open, setOpen] = useState(true);
  return <DemoTabs label={t('popoverOrigin')} value={mode} onChange={setMode}
    options={[{ value: 'center', label: t('fromCenter') }, { value: 'trigger', label: t('fromTrigger') }]}
    note={t('originAwareNote')}
    controls={<Button variant="brand-outline" onClick={() => setOpen(value => !value)}>{t(open ? 'hidePanel' : 'openPanel')}</Button>}>
    <div className="motion-demo motion-origin-aware">
      <span className="motion-trigger-chip">{t('triggerBtn')}</span>
      <div className="motion-origin-pop" style={{
        transformOrigin: mode === 'trigger' ? 'top left' : 'center',
        opacity: open ? 1 : 0.15,
        transform: open ? 'scale(1)' : 'scale(0.65)',
      }}>{mode === 'trigger' ? 'origin: top left' : 'origin: center'}</div>
    </div>
  </DemoTabs>;
}
