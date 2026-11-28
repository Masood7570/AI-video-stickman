import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';

/** Animated film grain (SVG turbulence, new seed each frame). */
export const FilmGrain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 50} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.75}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,${strength}) 100%)`,
      pointerEvents: 'none',
    }}
  />
);

/** 2.39:1 cinematic letterbox bars that slide in at the start and out at the end. */
export const Letterbox: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, height, width} = useVideoConfig();
  const target = (height - width / 2.39) / 2; // ~138px at 1080p
  const bar = interpolate(
    frame,
    [0, 45, durationInFrames - 60, durationInFrames - 15],
    [0, target, target, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: bar, background: '#000'}} />
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: bar, background: '#000'}} />
    </AbsoluteFill>
  );
};

/** Warm anamorphic light leak that sweeps across the frame. Used on scene cuts. */
export const LightLeak: React.FC<{hue?: number}> = ({hue = 30}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const p = frame / Math.max(1, durationInFrames - 1);
  const opacity = interpolate(p, [0, 0.45, 1], [0, 0.85, 0]);
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', opacity, pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          width: 1400,
          height: 1400,
          left: interpolate(p, [0, 1], [-900, 1500]),
          top: -200,
          borderRadius: '50%',
          background: `radial-gradient(circle, hsla(${hue},100%,70%,0.95) 0%, hsla(${hue + 20},100%,55%,0.5) 35%, rgba(0,0,0,0) 70%)`,
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '48%',
          height: 6,
          background: `linear-gradient(90deg, transparent, hsla(${hue},100%,85%,1), transparent)`,
          filter: 'blur(3px)',
          opacity: 0.8,
        }}
      />
    </AbsoluteFill>
  );
};

/** Slowly drifting glowing dust particles. */
export const Particles: React.FC<{count?: number; color?: string; seed?: string}> = ({
  count = 60,
  color = 'rgba(255,240,220,0.9)',
  seed = 'p',
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(count).fill(0).map((_, i) => {
        const x0 = random(`${seed}x${i}`) * width;
        const y0 = random(`${seed}y${i}`) * height;
        const speed = 0.2 + random(`${seed}s${i}`) * 0.8;
        const size = 2 + random(`${seed}r${i}`) * 5;
        const x = (x0 + frame * speed * 0.6 + Math.sin(frame / 40 + i) * 20) % width;
        const y = (y0 - frame * speed + height * 10) % height;
        const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(frame / 25 + i * 1.7));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              background: color,
              opacity: twinkle,
              boxShadow: `0 0 ${size * 3}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
