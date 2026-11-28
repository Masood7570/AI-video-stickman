import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {RevealText} from '../components/AnimatedText';
import {bodyFont, titleFont} from '../fonts';

const Skyline: React.FC<{seed: string; base: number; color: string; count: number; maxH: number; shift: number; windows: boolean}> = ({
  seed, base, color, count, maxH, shift, windows,
}) => {
  const frame = useCurrentFrame();
  const w = 2400 / count;
  return (
    <div style={{position: 'absolute', left: -240, top: 0, width: 2400, height: 1080, translate: `${shift}px 0px`}}>
      {new Array(count).fill(0).map((_, i) => {
        const h = 150 + random(`${seed}h${i}`) * maxH;
        const bw = w * (0.7 + random(`${seed}w${i}`) * 0.3);
        const cols = Math.max(2, Math.floor(bw / 26));
        const rows = Math.floor(h / 34);
        return (
          <div key={i} style={{position: 'absolute', left: i * w, top: base - h, width: bw, height: h + 200, background: color}}>
            {windows &&
              new Array(rows * cols).fill(0).map((_, k) => {
                const on = random(`${seed}${i}-${k}`) > 0.55;
                if (!on) return null;
                const flicker = random(`${seed}f${i}-${k}-${Math.floor(frame / 20)}`) > 0.03 ? 1 : 0.2;
                const hue = random(`${seed}c${i}-${k}`) > 0.7 ? 190 : 42;
                return (
                  <div key={k} style={{position: 'absolute', left: 8 + (k % cols) * 26, top: 14 + Math.floor(k / cols) * 34, width: 12, height: 16,
                    background: `hsla(${hue},100%,70%,${0.85 * flicker})`, boxShadow: `0 0 8px hsla(${hue},100%,60%,0.7)`}} />
                );
              })}
          </div>
        );
      })}
    </div>
  );
};

export const City: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #050816 0%, #1a0b3a 55%, #5b1a66 85%, #ff4f9a 100%)', overflow: 'hidden'}}>
      <AbsoluteFill style={{scale: String(interpolate(frame, [0, durationInFrames], [1.05, 1.18]))}}>
        {/* moon */}
        <div style={{position: 'absolute', left: 1440, top: 140, width: 140, height: 140, borderRadius: '50%', background: '#fdf1ff', boxShadow: '0 0 120px 40px rgba(255,200,255,0.35)'}} />
        <Skyline seed="far" base={820} color="#1d1240" count={22} maxH={380} windows={false} shift={interpolate(frame, [0, 330], [0, -60])} />
        <Skyline seed="mid" base={900} color="#120a2a" count={16} maxH={460} windows shift={interpolate(frame, [0, 330], [0, -140])} />
        <Skyline seed="near" base={1000} color="#06030f" count={10} maxH={420} windows shift={interpolate(frame, [0, 330], [0, -240])} />
      </AbsoluteFill>
      {/* neon reflection haze */}
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(255,60,160,0.35), transparent 35%)', mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 220, flexDirection: 'column', gap: 12}}>
        <div style={{fontFamily: bodyFont, fontWeight: 300, fontSize: 28, letterSpacing: 14, color: '#ffb3e0',
          opacity: interpolate(frame, [15, 40, 280, 305], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          CHAPTER III
        </div>
        <RevealText text="DREAM IN NEON" delay={20} stagger={3} outAt={285}
          style={{fontFamily: titleFont, fontWeight: 700, fontSize: 130, letterSpacing: 16, color: '#fff',
            textShadow: '0 0 10px #ff5fc8, 0 0 40px #ff2fa8, 0 0 80px #b02bff'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
