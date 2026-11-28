import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';

type Props = {
  text: string;
  delay?: number;
  stagger?: number;
  style?: React.CSSProperties;
  /** frame at which text starts fading out (relative to the parent sequence) */
  outAt?: number;
};

/** Letter-by-letter cinematic reveal: blur → sharp, rise up, letter spacing settles. */
export const RevealText: React.FC<Props> = ({text, delay = 0, stagger = 2, style, outAt}) => {
  const frame = useCurrentFrame();
  const out =
    outAt === undefined
      ? 1
      : interpolate(frame, [outAt, outAt + 20], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', opacity: out, ...style}}>
      {text.split('').map((ch, i) => {
        const f = frame - delay - i * stagger;
        const p = interpolate(f, [0, 24], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              whiteSpace: 'pre',
              opacity: p,
              translate: `0px ${(1 - p) * 40}px`,
              filter: `blur(${(1 - p) * 12}px)`,
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

/** Word-by-word kinetic typography with spring-like scale pop. */
export const WordPop: React.FC<Props> = ({text, delay = 0, stagger = 6, style, outAt}) => {
  const frame = useCurrentFrame();
  const out =
    outAt === undefined
      ? 1
      : interpolate(frame, [outAt, outAt + 15], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0 0.3em', opacity: out, ...style}}>
      {text.split(' ').map((w, i) => {
        const f = frame - delay - i * stagger;
        const p = interpolate(f, [0, 18], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({damping: 12}),
        });
        return (
          <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 2), scale: String(0.6 + 0.4 * p)}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};
