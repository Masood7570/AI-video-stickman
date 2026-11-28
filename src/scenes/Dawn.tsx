import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {RevealText} from '../components/AnimatedText';
import {Particles} from '../components/Effects';
import {bodyFont, titleFont} from '../fonts';

const Mountain: React.FC<{color: string; points: string; shift: number}> = ({color, points, shift}) => (
  <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, translate: `${shift}px 0px`}} preserveAspectRatio="none">
    <polygon points={points} fill={color} />
  </svg>
);

export const Dawn: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = frame / durationInFrames;
  const sunY = interpolate(t, [0, 1], [760, 330]);
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, hsl(${interpolate(t, [0, 1], [235, 210])},55%,${interpolate(t, [0, 1], [12, 30])}%) 0%, hsl(${interpolate(t, [0, 1], [290, 25])},70%,${interpolate(t, [0, 1], [30, 60])}%) 60%, hsl(35,95%,${interpolate(t, [0, 1], [45, 70])}%) 100%)`,
      }}
    >
      {/* sun */}
      <div
        style={{
          position: 'absolute',
          left: 960 - 160,
          top: sunY - 160,
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #fff7d6 0%, #ffd27a 45%, rgba(255,160,60,0) 72%)',
          boxShadow: '0 0 220px 90px rgba(255,180,80,0.45)',
        }}
      />
      {/* parallax layers: farther layers move less */}
      <Mountain color="rgba(70,50,110,0.75)" shift={interpolate(frame, [0, 300], [0, -40])}
        points="0,760 180,600 360,690 560,520 760,650 980,480 1180,640 1400,540 1640,660 1920,560 1920,1080 0,1080" />
      <Mountain color="rgba(40,28,70,0.9)" shift={interpolate(frame, [0, 300], [0, -100])}
        points="-100,860 140,700 380,800 620,660 860,790 1120,640 1380,800 1620,700 1900,820 2100,720 2100,1080 -100,1080" />
      <Mountain color="#140c26" shift={interpolate(frame, [0, 300], [0, -200])}
        points="-200,960 120,820 420,930 700,800 1000,940 1300,820 1600,950 1900,840 2200,960 2200,1080 -200,1080" />
      <Particles count={35} color="rgba(255,220,160,0.9)" seed="dawn" />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 230, flexDirection: 'column', gap: 10}}>
        <div style={{fontFamily: bodyFont, fontWeight: 300, fontSize: 28, letterSpacing: 14, color: 'rgba(255,240,220,0.9)',
          opacity: interpolate(frame, [15, 40, 250, 275], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          CHAPTER I
        </div>
        <RevealText text="DAWN" delay={20} stagger={6} outAt={255}
          style={{fontFamily: titleFont, fontSize: 160, fontWeight: 700, color: '#fff8ea', letterSpacing: 30, textShadow: '0 4px 40px rgba(255,170,90,0.7)'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
