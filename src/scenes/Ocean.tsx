import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {RevealText} from '../components/AnimatedText';
import {Particles} from '../components/Effects';
import {bodyFont, titleFont} from '../fonts';

const Wave: React.FC<{y: number; amp: number; len: number; speed: number; color: string; phase: number}> = ({y, amp, len, speed, color, phase}) => {
  const frame = useCurrentFrame();
  const pts: string[] = [];
  for (let x = 0; x <= 1920; x += 20) {
    const yy = y + Math.sin(x / len + frame * speed + phase) * amp + Math.sin(x / (len * 0.37) + frame * speed * 1.7) * amp * 0.3;
    pts.push(`${x},${yy.toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <polygon points={`0,1080 ${pts.join(' ')} 1920,1080`} fill={color} />
    </svg>
  );
};

export const Ocean: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0b1f3a 0%, #1f5d8c 45%, #86c5e8 62%, #0b3557 63%, #04121f 100%)', overflow: 'hidden'}}>
      <AbsoluteFill style={{scale: String(interpolate(frame, [0, durationInFrames], [1.0, 1.1])), transformOrigin: '50% 70%'}}>
        {/* sun glitter path */}
        <div style={{position: 'absolute', left: 860, top: 670, width: 200, height: 420, background: 'linear-gradient(180deg, rgba(255,240,200,0.7), transparent)', filter: 'blur(18px)'}} />
        <Wave y={700} amp={10} len={90} speed={0.05} color="rgba(30,90,140,0.8)" phase={0} />
        <Wave y={760} amp={18} len={130} speed={0.06} color="rgba(18,64,110,0.85)" phase={1} />
        <Wave y={840} amp={26} len={170} speed={0.07} color="rgba(10,44,82,0.9)" phase={2} />
        <Wave y={940} amp={34} len={210} speed={0.08} color="#061a33" phase={3} />
      </AbsoluteFill>
      <Particles count={30} color="rgba(220,245,255,0.9)" seed="ocean" />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 200, flexDirection: 'column', gap: 12}}>
        <div style={{fontFamily: bodyFont, fontWeight: 300, fontSize: 28, letterSpacing: 14, color: '#d6f0ff',
          opacity: interpolate(frame, [15, 40, 250, 275], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          CHAPTER IV
        </div>
        <RevealText text="ENDLESS" delay={20} stagger={5} outAt={258}
          style={{fontFamily: titleFont, fontWeight: 700, fontSize: 170, letterSpacing: 34, color: '#f2fbff', textShadow: '0 6px 40px rgba(80,170,255,0.7)'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
