import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {WordPop} from '../components/AnimatedText';
import {bodyFont, titleFont} from '../fonts';

export const Motion: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #1a1033 0%, #07040f 75%)', overflow: 'hidden'}}>
      {/* rotating concentric rings */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        {new Array(9).fill(0).map((_, i) => {
          const appear = interpolate(frame, [i * 5, i * 5 + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});
          const size = 180 + i * 130;
          return (
            <div key={i} style={{
              position: 'absolute', width: size, height: size, borderRadius: '50%',
              border: `${i % 3 === 0 ? 3 : 1.5}px ${i % 2 ? 'dashed' : 'solid'} hsla(${260 + i * 12},90%,${60 + i * 2}%,${0.75 - i * 0.05})`,
              rotate: `${(i % 2 ? -1 : 1) * frame * (0.4 + i * 0.12)}deg`,
              scale: String(appear),
              boxShadow: i % 3 === 0 ? `0 0 30px hsla(${260 + i * 12},90%,60%,0.4)` : undefined,
            }} />
          );
        })}
      </AbsoluteFill>
      {/* orbiting dots */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        {new Array(14).fill(0).map((_, i) => {
          const a = (frame / 40) * (1 + (i % 3) * 0.3) + (i * Math.PI * 2) / 14;
          const r = 300 + (i % 4) * 110;
          return (
            <div key={i} style={{position: 'absolute', width: 14, height: 14, borderRadius: '50%',
              background: `hsl(${180 + i * 12},100%,70%)`, boxShadow: `0 0 20px hsl(${180 + i * 12},100%,60%)`,
              translate: `${Math.cos(a) * r}px ${Math.sin(a) * r * 0.55}px`}} />
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 20}}>
        <div style={{fontFamily: bodyFont, fontWeight: 300, fontSize: 28, letterSpacing: 14, color: '#c8b6ff',
          opacity: interpolate(frame, [10, 35, 250, 275], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          CHAPTER II
        </div>
        <WordPop text="SHAPE · RHYTHM · MOTION" delay={25} stagger={12} outAt={262}
          style={{fontFamily: titleFont, fontWeight: 700, fontSize: 110, color: '#fff', textShadow: '0 0 30px rgba(170,120,255,0.8)'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
