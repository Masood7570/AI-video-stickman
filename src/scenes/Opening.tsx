import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {RevealText} from '../components/AnimatedText';
import {Particles} from '../components/Effects';
import {bodyFont, titleFont} from '../fonts';

const Stars: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill>
      {new Array(220).fill(0).map((_, i) => {
        const x = random(`sx${i}`) * width;
        const y = random(`sy${i}`) * height;
        const s = random(`ss${i}`) * 2.5 + 0.5;
        const tw = 0.3 + 0.7 * Math.abs(Math.sin(frame / (12 + (i % 9) * 3) + i));
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: '#fff', opacity: tw}} />
        );
      })}
    </AbsoluteFill>
  );
};

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #1b2440 0%, #070912 60%, #000 100%)'}}>
      <AbsoluteFill style={{scale: String(interpolate(frame, [0, durationInFrames], [1, 1.15]))}}>
        <Stars />
        {/* glowing horizon flare */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 1600,
            height: 4,
            marginLeft: -800,
            background: 'linear-gradient(90deg, transparent, #9fd3ff, #fff, #9fd3ff, transparent)',
            filter: 'blur(2px)',
            boxShadow: '0 0 60px 20px rgba(120,180,255,0.35)',
            opacity: interpolate(frame, [10, 60, 200, 260], [0, 1, 0.7, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            scale: `${interpolate(frame, [10, 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} 1`,
          }}
        />
      </AbsoluteFill>
      <Particles count={40} color="rgba(160,200,255,0.9)" seed="open" />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 24}}>
        <div
          style={{
            fontFamily: bodyFont,
            fontWeight: 300,
            fontSize: 30,
            letterSpacing: 18,
            color: '#9fb8e8',
            opacity: interpolate(frame, [20, 50, 220, 245], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          AN AI VIDEO STUDIO FILM
        </div>
        <RevealText
          text="HORIZONS"
          delay={40}
          stagger={5}
          outAt={225}
          style={{
            fontFamily: titleFont,
            fontWeight: 700,
            fontSize: 220,
            color: '#fff',
            letterSpacing: interpolate(frame, [40, 240], [10, 40]),
            textShadow: '0 0 40px rgba(140,190,255,0.6)',
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
