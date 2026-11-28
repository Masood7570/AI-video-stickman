import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {RevealText} from '../components/AnimatedText';
import {Particles} from '../components/Effects';
import {bodyFont, titleFont} from '../fonts';

export const Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const ring = interpolate(frame, [0, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const fadeOut = interpolate(frame, [durationInFrames - 45, durationInFrames - 5], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #2a1d0c 0%, #0a0704 60%, #000 100%)'}}>
      <AbsoluteFill style={{opacity: fadeOut}}>
        <Particles count={70} color="rgba(255,215,140,0.9)" seed="fin" />
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div style={{width: 900, height: 900, borderRadius: '50%', border: '2px solid rgba(255,210,130,0.7)',
            scale: String(ring), rotate: `${frame * 0.3}deg`, boxShadow: '0 0 80px rgba(255,190,90,0.35), inset 0 0 80px rgba(255,190,90,0.2)'}} />
        </AbsoluteFill>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 26}}>
          <RevealText text="HORIZONS" delay={15} stagger={4}
            style={{fontFamily: titleFont, fontWeight: 700, fontSize: 150, letterSpacing: 26, color: '#ffe9c2', textShadow: '0 0 50px rgba(255,190,90,0.6)'}} />
          <div style={{width: interpolate(frame, [45, 90], [0, 700], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), height: 2,
            background: 'linear-gradient(90deg, transparent, #ffd28a, transparent)'}} />
          <div style={{fontFamily: bodyFont, fontWeight: 300, fontSize: 34, letterSpacing: 10, color: '#f3dcb5',
            opacity: interpolate(frame, [80, 110], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
            MADE IN THE CLOUD · DIRECTED FROM AN IPHONE
          </div>
          <div style={{fontFamily: bodyFont, fontWeight: 500, fontSize: 24, letterSpacing: 8, color: 'rgba(243,220,181,0.6)', marginTop: 20,
            opacity: interpolate(frame, [130, 160], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
            POWERED BY REMOTION
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
