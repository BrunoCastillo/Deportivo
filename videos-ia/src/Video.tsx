import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Episode, FPS, SERIES, Scene, sceneSec } from './episodes';

const C = { bg: '#0B1020', bg2: '#141B34', ink: '#F4F6FB', dim: '#A9B3CE', accent: '#5EEAD4', accent2: '#A78BFA', warm: '#FBBF24' };
const FONT = 'Inter, "Noto Color Emoji", sans-serif';
// TikTok safe area: keep text away from top bar, right-side buttons and bottom caption.
const SAFE: React.CSSProperties = { position: 'absolute', top: 260, left: 80, right: 160, bottom: 460, display: 'flex', flexDirection: 'column', justifyContent: 'center' };

const useIn = (delay = 0) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping: 16, stiffness: 120 } });
};

const Rise: React.FC<{ delay?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ delay = 0, children, style }) => {
  const p = useIn(delay);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * 60}px)`, ...style }}>{children}</div>;
};

const Background: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 90) * 120, b = Math.cos(f / 110) * 140;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)` }}>
      <div style={{ position: 'absolute', width: 900, height: 900, borderRadius: '50%', left: -300 + a, top: 200 + b, background: C.accent, opacity: 0.13, filter: 'blur(160px)' }} />
      <div style={{ position: 'absolute', width: 900, height: 900, borderRadius: '50%', right: -320 - a, bottom: 100 - b, background: C.accent2, opacity: 0.16, filter: 'blur(170px)' }} />
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 2px, transparent 2px)', backgroundSize: '48px 48px', opacity: 0.6 }} />
    </AbsoluteFill>
  );
};

const H: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 84, color = C.ink }) => (
  <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5, color }}>{children}</div>
);

const Hook: React.FC<{ s: Extract<Scene, { type: 'hook' }> }> = ({ s }) => {
  const p = useIn(0);
  return (
    <div style={{ ...SAFE, alignItems: 'center', textAlign: 'center' }}>
      {s.emoji && <div style={{ fontSize: 220, transform: `scale(${0.4 + p * 0.6}) rotate(${(1 - p) * -25}deg)` }}>{s.emoji}</div>}
      <Rise delay={6} style={{ marginTop: 40 }}><H size={100}>{s.text}</H></Rise>
    </div>
  );
};

const Point: React.FC<{ s: Extract<Scene, { type: 'point' }> }> = ({ s }) => (
  <div style={SAFE}>
    <Rise><div style={{ fontSize: 170, marginBottom: 30 }}>{s.emoji}</div></Rise>
    <Rise delay={5}><H>{s.title}</H></Rise>
    <Rise delay={14} style={{ marginTop: 36 }}>
      <div style={{ fontSize: 54, lineHeight: 1.3, color: C.dim, fontWeight: 500, borderLeft: `8px solid ${C.accent}`, paddingLeft: 32 }}>{s.body}</div>
    </Rise>
  </div>
);

const Steps: React.FC<{ s: Extract<Scene, { type: 'steps' }> }> = ({ s }) => {
  const { fps } = useVideoConfig();
  const gap = Math.max(12, Math.floor(((sceneSec(s) - 2) * fps) / (s.items.length + 1)));
  return (
    <div style={SAFE}>
      <Rise><H size={88} color={C.accent}>{s.title}</H></Rise>
      <div style={{ marginTop: 50, display: 'flex', flexDirection: 'column', gap: 28 }}>
        {s.items.map((it, i) => (
          <Rise key={i} delay={10 + i * gap}>
            <div style={{ fontSize: 52, fontWeight: 650, color: C.ink, background: 'rgba(255,255,255,0.07)', border: '2px solid rgba(255,255,255,0.12)', borderRadius: 28, padding: '28px 34px', lineHeight: 1.25 }}>{it}</div>
          </Rise>
        ))}
      </div>
    </div>
  );
};

const Card: React.FC<{ head: string; body: string; color: string; delay: number }> = ({ head, body, color, delay }) => (
  <Rise delay={delay}>
    <div style={{ borderRadius: 32, padding: '36px 40px', background: 'rgba(255,255,255,0.06)', border: `3px solid ${color}` }}>
      <div style={{ fontSize: 56, fontWeight: 800, color }}>{head}</div>
      <div style={{ fontSize: 50, color: C.ink, marginTop: 16, lineHeight: 1.3, fontWeight: 500 }}>{body}</div>
    </div>
  </Rise>
);

const Compare: React.FC<{ s: Extract<Scene, { type: 'compare' }> }> = ({ s }) => (
  <div style={SAFE}>
    <Rise><H size={76}>{s.title}</H></Rise>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30, marginTop: 50 }}>
      <Card head={s.left[0]} body={s.left[1]} color={C.dim} delay={12} />
      <Rise delay={50}><div style={{ textAlign: 'center', fontSize: 60, color: C.warm, fontWeight: 800 }}>VS</div></Rise>
      <Card head={s.right[0]} body={s.right[1]} color={C.accent} delay={70} />
    </div>
  </div>
);

const Network: React.FC<{ s: Extract<Scene, { type: 'network' }> }> = ({ s }) => {
  const f = useCurrentFrame();
  const layers = [3, 5, 5, 2];
  const W = 840, Hh = 760;
  const pos = layers.map((n, li) => Array.from({ length: n }, (_, i) => ({ x: 80 + (li * (W - 160)) / (layers.length - 1), y: Hh / 2 + (i - (n - 1) / 2) * 140 })));
  const wave = (li: number) => interpolate(f, [20 + li * 30, 45 + li * 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labels = ['Entrada', 'Capas ocultas', '', 'Salida'];
  return (
    <div style={SAFE}>
      <Rise><H size={84}>{s.title}</H></Rise>
      <svg width={W} height={Hh} style={{ marginTop: 20 }}>
        {pos.slice(0, -1).map((layer, li) => layer.map((a, ai) => pos[li + 1].map((b, bi) => (
          <line key={`${li}-${ai}-${bi}`} x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * wave(li)} y2={a.y + (b.y - a.y) * wave(li)} stroke={C.accent} strokeOpacity={0.35} strokeWidth={3} />
        ))))}
        {pos.map((layer, li) => layer.map((p, i) => {
          const on = wave(li - 1 < 0 ? 0 : li - 1);
          const pulse = 1 + 0.12 * Math.sin((f - li * 10) / 6) * on;
          return <circle key={`${li}-${i}`} cx={p.x} cy={p.y} r={34 * pulse} fill={li === layers.length - 1 && i === 0 ? C.warm : C.accent2} fillOpacity={0.25 + 0.75 * on} stroke={C.ink} strokeWidth={3} />;
        }))}
        {labels.map((l, li) => l && <text key={l} x={li === 1 ? (pos[1][0].x + pos[2][0].x) / 2 : pos[li][0].x} y={Hh - 10} fill={C.dim} fontSize={34} fontWeight={600} textAnchor="middle" fontFamily="Inter">{l}</text>)}
      </svg>
      <Rise delay={130}><div style={{ fontSize: 50, fontWeight: 700, color: C.warm, textAlign: 'center' }}>{s.caption}</div></Rise>
    </div>
  );
};

const Quote: React.FC<{ s: Extract<Scene, { type: 'quote' }> }> = ({ s }) => {
  const p = useIn(0);
  return (
    <div style={{ ...SAFE, alignItems: 'center', textAlign: 'center' }}>
      <div style={{ fontSize: 40, fontWeight: 700, color: C.accent, letterSpacing: 6, marginBottom: 30, opacity: p }}>EN RESUMEN</div>
      <div style={{ transform: `scale(${0.85 + 0.15 * p})`, opacity: p, padding: '50px 40px', borderRadius: 40, background: `linear-gradient(135deg, ${C.accent}22, ${C.accent2}33)`, border: `3px solid ${C.accent}` }}>
        <H size={88}>{s.text}</H>
      </div>
    </div>
  );
};

const Cta: React.FC<{ s: Extract<Scene, { type: 'cta' }>; part: number }> = ({ s, part }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ ...SAFE, alignItems: 'center', textAlign: 'center' }}>
      <Rise><div style={{ fontSize: 46, color: C.dim, fontWeight: 600 }}>En la parte {part + 1}:</div></Rise>
      <Rise delay={6} style={{ marginTop: 20 }}><H size={96} color={C.accent}>{s.next}</H></Rise>
      <Rise delay={22} style={{ marginTop: 70 }}>
        <div style={{ fontSize: 56, fontWeight: 800, color: C.bg, background: C.warm, borderRadius: 999, padding: '28px 56px', transform: `scale(${1 + 0.04 * Math.sin(f / 5)})` }}>Sígueme para no perdértela 👆</div>
      </Rise>
    </div>
  );
};

const SceneView: React.FC<{ s: Scene; part: number }> = ({ s, part }) => {
  switch (s.type) {
    case 'hook': return <Hook s={s} />;
    case 'point': return <Point s={s} />;
    case 'steps': return <Steps s={s} />;
    case 'compare': return <Compare s={s} />;
    case 'network': return <Network s={s} />;
    case 'quote': return <Quote s={s} />;
    case 'cta': return <Cta s={s} part={part} />;
  }
};

const Fade: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 6, dur - 6, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const EpisodeVideo: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  let start = 0;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.ink }}>
      <Background />
      <div style={{ position: 'absolute', top: 150, left: 80, display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ fontSize: 34, fontWeight: 800, color: C.bg, background: C.accent, borderRadius: 14, padding: '8px 18px' }}>{SERIES}</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: C.dim }}>Parte {ep.part}</div>
      </div>
      {ep.scenes.map((s, i) => {
        const dur = Math.round(sceneSec(s) * FPS);
        const from = start; start += dur;
        return <Sequence key={i} from={from} durationInFrames={dur}><Fade dur={dur}><SceneView s={s} part={ep.part} /></Fade></Sequence>;
      })}
      <div style={{ position: 'absolute', left: 80, right: 160, bottom: 420, height: 8, borderRadius: 8, background: 'rgba(255,255,255,0.12)' }}>
        <div style={{ width: `${(f / durationInFrames) * 100}%`, height: '100%', borderRadius: 8, background: C.accent }} />
      </div>
      <Audio src={staticFile('music.mp3')} volume={(fr) => interpolate(fr, [0, 15, durationInFrames - 30, durationInFrames], [0, 0.35, 0.35, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
    </AbsoluteFill>
  );
};
