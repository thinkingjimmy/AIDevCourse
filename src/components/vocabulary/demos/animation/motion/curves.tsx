'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowClockwiseIcon } from '@phosphor-icons/react/dist/ssr/ArrowClockwise';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DemoFrame, DemoTabs, Range } from '../../controls';

const curvePaths = {
  'ease-out': 'M 6 46 C 6 12, 26 6, 54 6',
  'ease-in': 'M 6 46 C 34 46, 54 38, 54 6',
  'ease-in-out': 'M 6 46 C 28 46, 32 6, 54 6',
  linear: 'M 6 46 L 54 6',
  spring: 'M 6 46 C 14 4, 24 0, 34 10 C 42 15, 48 4, 54 6',
  asymmetric: 'M 6 46 C 12 46, 18 6, 54 6',
} as const;

function CurveGraph({ kind, customPath }: { kind?: keyof typeof curvePaths; customPath?: string }) {
  return <svg className="motion-curve" viewBox="0 0 60 52" aria-hidden>
    <line x1="6" y1="46" x2="54" y2="6" className="motion-curve-ref" />
    <path d={customPath ?? curvePaths[kind ?? 'ease-out']} className="motion-curve-path" />
  </svg>;
}

export function EasingDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [curve, setCurve] = useState<'ease-out' | 'ease-in' | 'linear'>('ease-out');
  const [atEnd, setAtEnd] = useState(true);
  const timing = curve === 'ease-out' ? 'cubic-bezier(0, 0, 0.2, 1)' : curve === 'ease-in' ? 'cubic-bezier(0.4, 0, 1, 1)' : 'linear';
  return <DemoTabs label={t('easingCurve')} value={curve} onChange={setCurve}
    options={(['ease-out', 'ease-in', 'linear'] as const).map(value => ({ value, label: value }))}
    note={t('easingNote')}
    controls={<Button variant="brand-outline" onClick={() => setAtEnd(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-curve-row" data-curve={curve} data-end={atEnd}>
      <CurveGraph kind={curve} />
      <div className="motion-track">
        <span className="motion-dot" style={{ transform: atEnd ? 'translateX(104px)' : 'translateX(0px)', transitionTimingFunction: timing }} />
      </div>
    </div>
  </DemoTabs>;
}

export function EaseOutDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [entered, setEntered] = useState(true);
  return <DemoFrame note={t('easeOutNote')}
    controls={<Button variant="brand-outline" onClick={() => setEntered(value => !value)}>{t(entered ? 'reset' : 'enter')}</Button>}>
    <div className="motion-demo motion-curve-row" data-entered={entered}>
      <CurveGraph kind="ease-out" />
      <div className="motion-arrival-stage">
        <div className="motion-mini-card" style={{
          opacity: entered ? 1 : 0.15,
          transform: entered ? 'translateY(0)' : 'translateY(22px)',
          transitionTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
        }}>
          <strong>{t('arrivingCard')}</strong>
          <code>ease-out</code>
        </div>
      </div>
    </div>
  </DemoFrame>;
}

export function EaseInDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [role, setRole] = useState<'exit' | 'entrance'>('exit');
  const [played, setPlayed] = useState(false);
  return <DemoTabs label={t('motionContext')} value={role}
    onChange={value => { setRole(value); setPlayed(false); }}
    options={[{ value: 'exit', label: t('leaving') }, { value: 'entrance', label: t('entering') }]}
    note={t('easeInNote')}
    controls={<Button variant="brand-outline" onClick={() => setPlayed(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-curve-row" data-role={role} data-played={played}>
      <CurveGraph kind="ease-in" />
      <div className="motion-arrival-stage">
        <div className="motion-mini-card" style={{
          opacity: role === 'exit' ? (played ? 0.12 : 1) : (played ? 1 : 0.15),
          transform: role === 'exit'
            ? (played ? 'translateX(44px)' : 'translateX(0)')
            : (played ? 'translateX(0)' : 'translateX(-36px)'),
          transitionTimingFunction: 'cubic-bezier(0.4, 0, 1, 1)',
        }}>
          <strong>{t(role === 'exit' ? 'leavingCard' : 'reluctantCard')}</strong>
          <code>ease-in</code>
        </div>
      </div>
    </div>
  </DemoTabs>;
}

export function EaseInOutDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [on, setOn] = useState(false);
  return <DemoFrame note={t('easeInOutNote')}
    controls={<Button variant="brand-outline" aria-pressed={on} onClick={() => setOn(value => !value)}>{t('togglePosition')}</Button>}>
    <div className="motion-demo motion-curve-row" data-on={on}>
      <CurveGraph kind="ease-in-out" />
      <div className="motion-switch-track" data-on={on}>
        <span className="motion-switch-thumb" />
      </div>
    </div>
  </DemoFrame>;
}

export function LinearDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [atEnd, setAtEnd] = useState(true);
  return <DemoFrame note={t('linearNote')}
    controls={<Button variant="brand-outline" onClick={() => setAtEnd(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-curve-row">
      <CurveGraph kind="linear" />
      <div className="motion-track">
        <span className="motion-dot" style={{ transform: atEnd ? 'translateX(104px)' : 'translateX(0px)', transitionTimingFunction: 'linear' }} />
      </div>
    </div>
  </DemoFrame>;
}

export function CubicBezierDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [x1, setX1] = useState(0.2);
  const [moved, setMoved] = useState(true);
  const cx1 = Math.round(6 + x1 * 48);
  return <DemoFrame note={t('bezierNote')}
    controls={<>
      <Range label="x1" value={x1} min={0} max={1} step={0.1} onChange={setX1} />
      <Button variant="brand-outline" onClick={() => setMoved(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>
    </>}>
    <div className="motion-demo motion-stack">
      <div className="motion-curve-row">
        <CurveGraph customPath={`M 6 46 C ${cx1} 46, 18 6, 54 6`} />
        <div className="motion-track">
          <span className="motion-dot" style={{
            transform: moved ? 'translateX(104px)' : 'translateX(0)',
            transitionTimingFunction: `cubic-bezier(${x1}, 0, 0.2, 1)`,
          }} />
        </div>
      </div>
      <code className="motion-readout">cubic-bezier({x1}, 0, 0.2, 1)</code>
    </div>
  </DemoFrame>;
}

export function AsymmetricEasingDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'symmetric' | 'asymmetric'>('asymmetric');
  const [moved, setMoved] = useState(true);
  const timing = mode === 'asymmetric' ? 'cubic-bezier(0.16, 1, 0.3, 1)' : 'cubic-bezier(0.45, 0, 0.55, 1)';
  return <DemoTabs label={t('curveShape')} value={mode} onChange={setMode}
    options={[{ value: 'symmetric', label: t('symmetricCurve') }, { value: 'asymmetric', label: t('asymmetric') }]}
    note={t('asymEasingNote')}
    controls={<Button variant="brand-outline" onClick={() => setMoved(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-curve-row">
      <CurveGraph kind={mode === 'asymmetric' ? 'asymmetric' : 'ease-in-out'} />
      <div className="motion-track">
        <span className="motion-dot" style={{ transform: moved ? 'translateX(104px)' : 'translateX(0)', transitionTimingFunction: timing }} />
      </div>
    </div>
  </DemoTabs>;
}

export function SpringDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [model, setModel] = useState<'ease-out' | 'spring'>('spring');
  const [expanded, setExpanded] = useState(true);
  const timing = model === 'spring' ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' : 'cubic-bezier(0, 0, 0.2, 1)';
  return <DemoTabs label={t('motionModel')} value={model} onChange={setModel}
    options={[{ value: 'ease-out', label: 'ease-out' }, { value: 'spring', label: 'spring' }]}
    note={t('springNote')}
    controls={<Button variant="brand-outline" onClick={() => setExpanded(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-curve-row" data-model={model} data-expanded={expanded}>
      <CurveGraph kind={model} />
      <div className="motion-arrival-stage">
        <div className="motion-spring-badge" style={{
          transform: expanded ? 'scale(1)' : 'scale(0.68)',
          transitionTimingFunction: timing,
          transitionDuration: model === 'spring' ? '480ms' : '260ms',
        }}>{model}</div>
      </div>
    </div>
  </DemoTabs>;
}

export function StiffnessDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [stiffness, setStiffness] = useState(320);
  const [moved, setMoved] = useState(true);
  const duration = Math.round(720 - stiffness * 1.1);
  return <DemoFrame note={t('stiffnessNote')}
    controls={<>
      <Range label={t('stiffnessLabel')} value={stiffness} min={100} max={500} step={40} onChange={setStiffness} />
      <Button variant="brand-outline" onClick={() => setMoved(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>
    </>}>
    <div className="motion-demo motion-track motion-track-wide">
      <span className="motion-pill-mover" style={{
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.34, 1.38, 0.64, 1)',
        transform: moved ? 'translateX(104px)' : 'translateX(0)',
      }}>{stiffness}</span>
    </div>
  </DemoFrame>;
}

export function DampingDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [damping, setDamping] = useState<'low' | 'high'>('low');
  const [moved, setMoved] = useState(true);
  return <DemoTabs label={t('dampingLevel')} value={damping} onChange={setDamping}
    options={[{ value: 'low', label: t('lowDamping') }, { value: 'high', label: t('highDamping') }]}
    note={t('dampingNote')}
    controls={<Button variant="brand-outline" onClick={() => setMoved(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-track motion-track-wide">
      <span className="motion-pill-mover" style={{
        transitionDuration: damping === 'low' ? '560ms' : '320ms',
        transitionTimingFunction: damping === 'low' ? 'cubic-bezier(0.34, 1.65, 0.64, 1)' : 'cubic-bezier(0, 0, 0.2, 1)',
        transform: moved ? 'translateX(104px)' : 'translateX(0)',
      }}>{damping}</span>
    </div>
  </DemoTabs>;
}

export function MassDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mass, setMass] = useState<'light' | 'heavy'>('light');
  const [moved, setMoved] = useState(true);
  return <DemoTabs label={t('massLevel')} value={mass} onChange={setMass}
    options={[{ value: 'light', label: 'mass: 1' }, { value: 'heavy', label: 'mass: 3' }]}
    note={t('massNote')}
    controls={<Button variant="brand-outline" onClick={() => setMoved(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-track motion-track-wide">
      <span className="motion-pill-mover" style={{
        transitionDuration: mass === 'light' ? '260ms' : '740ms',
        transitionTimingFunction: 'cubic-bezier(0.25, 1.2, 0.5, 1)',
        transform: moved ? 'translateX(104px)' : 'translateX(0)',
      }}>{mass === 'light' ? '1 kg' : '3 kg'}</span>
    </div>
  </DemoTabs>;
}

export function BounceDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [bounce, setBounce] = useState(0.4);
  const [scaled, setScaled] = useState(true);
  const overshoot = (1 + bounce * 1.4).toFixed(2);
  return <DemoFrame note={t('bounceNote')}
    controls={<>
      <Range label={t('bounceLabel')} value={bounce} min={0} max={0.6} step={0.1} onChange={setBounce} />
      <Button variant="brand-outline" onClick={() => setScaled(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>
    </>}>
    <div className="motion-demo motion-xform-stage">
      <div className="motion-spring-badge" style={{
        transform: scaled ? 'scale(1)' : 'scale(0.65)',
        transitionDuration: '460ms',
        transitionTimingFunction: `cubic-bezier(0.34, ${overshoot}, 0.64, 1)`,
      }}>bounce {bounce}</div>
    </div>
  </DemoFrame>;
}

export function PerceptualDurationDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [played, setPlayed] = useState(true);
  return <DemoFrame note={t('perceptualNote')}
    controls={<Button variant="brand-outline" onClick={() => setPlayed(v => !v)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-stack">
      <div className="motion-track motion-track-wide">
        <span className="motion-dot" style={{
          transform: played ? 'translateX(136px)' : 'translateX(0)',
          transitionDuration: '850ms',
          transitionTimingFunction: 'cubic-bezier(0.08, 0.96, 0.2, 1)',
        }} />
      </div>
      <div className="motion-perceptual-bar" aria-hidden>
        <span className="motion-perc-fast">320ms · 98%</span>
        <span className="motion-perc-tail">+530ms · 2%</span>
      </div>
      <Badge variant="outline">{t('feelsDone')}</Badge>
    </div>
  </DemoFrame>;
}

export function MomentumDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [mode, setMode] = useState<'abrupt' | 'momentum'>('momentum');
  const [moved, setMoved] = useState(true);
  return <DemoTabs label={t('releaseMode')} value={mode} onChange={setMode}
    options={[{ value: 'abrupt', label: t('deadStop') }, { value: 'momentum', label: t('glides') }]}
    note={t('momentumNote')}
    controls={<Button variant="brand-outline" onClick={() => setMoved(value => !value)}>{t('flickAction')}</Button>}>
    <div className="motion-demo motion-track motion-track-wide">
      <span className="motion-dot" style={{
        transform: moved ? (mode === 'momentum' ? 'translateX(136px)' : 'translateX(84px)') : 'translateX(0)',
        transitionDuration: mode === 'momentum' ? '620ms' : '120ms',
        transitionTimingFunction: 'cubic-bezier(0.12, 0.9, 0.2, 1)',
      }} />
    </div>
  </DemoTabs>;
}

export function VelocityDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [speed, setSpeed] = useState<'slow' | 'fast'>('fast');
  const [moved, setMoved] = useState(true);
  return <DemoTabs label={t('initialSpeed')} value={speed} onChange={setSpeed}
    options={[{ value: 'slow', label: t('slowFlick') }, { value: 'fast', label: t('fastFlick') }]}
    note={t('velocityNote')}
    controls={<Button variant="brand-outline" onClick={() => setMoved(value => !value)}><ArrowClockwiseIcon size={16} aria-hidden />{t('playMotion')}</Button>}>
    <div className="motion-demo motion-track motion-track-wide">
      <span className="motion-pill-mover" style={{
        transitionDuration: speed === 'fast' ? '220ms' : '640ms',
        transform: moved ? 'translateX(104px)' : 'translateX(0)',
      }}>{speed === 'fast' ? '1200px/s' : '240px/s'}</span>
    </div>
  </DemoTabs>;
}

export function InterruptibleDemo() {
  const t = useTranslations('AnimationVocabulary.motionPreview');
  const [target, setTarget] = useState<'left' | 'right'>('right');
  return <DemoFrame note={t('interruptibleNote')}
    controls={<Button variant="brand-outline" onClick={() => setTarget(v => v === 'left' ? 'right' : 'left')}>{t('reverseMidFlight')}</Button>}>
    <div className="motion-demo motion-track motion-track-wide">
      <span className="motion-dot" style={{
        transform: target === 'right' ? 'translateX(136px)' : 'translateX(0)',
        transitionDuration: '700ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }} />
    </div>
  </DemoFrame>;
}
