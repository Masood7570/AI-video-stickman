import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {bodyFont} from '../fonts';

export type Cue = {startMs: number; endMs: number; text: string};

/** Narration subtitles (also exported as out/cinematic-video.srt by scripts/make-srt.ts). */
export const SUBTITLES: Cue[] = [
  {startMs: 1500, endMs: 5200, text: 'Every story begins with a single frame.'},
  {startMs: 5400, endMs: 8000, text: 'And a spark of imagination.'},
  {startMs: 9200, endMs: 13000, text: 'At dawn, the world quietly wakes.'},
  {startMs: 13200, endMs: 17000, text: 'Light paints the mountains in gold.'},
  {startMs: 18400, endMs: 22200, text: 'Ideas begin to move…'},
  {startMs: 22400, endMs: 26600, text: '…turning into shape, rhythm and motion.'},
  {startMs: 28000, endMs: 32000, text: 'When night falls, the city dreams in neon.'},
  {startMs: 32200, endMs: 36600, text: 'A million lights. A million stories.'},
  {startMs: 38200, endMs: 42200, text: 'Like the ocean, creativity never stops.'},
  {startMs: 42400, endMs: 46400, text: 'Wave after wave, it carries us forward.'},
  {startMs: 47600, endMs: 52000, text: 'This film was written, rendered and delivered in the cloud.'},
  {startMs: 52300, endMs: 58000, text: 'Directed entirely from an iPhone.'},
];

export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const cue = SUBTITLES.find((c) => ms >= c.startMs && ms < c.endMs);
  if (!cue) return null;
  const opacity = interpolate(ms, [cue.startMs, cue.startMs + 250, cue.endMs - 250, cue.endMs], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 170,
        display: 'flex',
        justifyContent: 'center',
        opacity,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: bodyFont,
          fontWeight: 500,
          fontSize: 40,
          color: '#fff',
          padding: '10px 28px',
          borderRadius: 10,
          background: 'rgba(0,0,0,0.45)',
          textShadow: '0 2px 8px rgba(0,0,0,0.8)',
          letterSpacing: 0.5,
          maxWidth: 1500,
          textAlign: 'center',
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};
