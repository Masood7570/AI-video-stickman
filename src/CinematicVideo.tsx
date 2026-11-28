import React from 'react';
import {Audio} from '@remotion/media';
import {linearTiming, springTiming, TransitionSeries} from '@remotion/transitions';
import {clockWipe} from '@remotion/transitions/clock-wipe';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill, interpolate, Sequence, staticFile, useVideoConfig} from 'remotion';
import {FilmGrain, LightLeak, Letterbox, Vignette} from './components/Effects';
import {Subtitles} from './components/Subtitles';
import {City} from './scenes/City';
import {Dawn} from './scenes/Dawn';
import {Finale} from './scenes/Finale';
import {Motion} from './scenes/Motion';
import {Ocean} from './scenes/Ocean';
import {Opening} from './scenes/Opening';

type Props = {
  musicVolume: number;
  showSubtitles: boolean;
};

const T = 18; // transition length in frames

/**
 * 60 s @ 30 fps = 1800 frames.
 * Scenes: 270 + 300 + 300 + 330 + 300 + 390 = 1890, minus 5 transitions x 18 = 1800.
 */
export const CinematicVideo: React.FC<Props> = ({musicVolume, showSubtitles}) => {
  const {fps, durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <TransitionSeries name="Scenes">
        <TransitionSeries.Sequence name="Opening" durationInFrames={270}>
          <Opening />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
        <TransitionSeries.Sequence name="Dawn" durationInFrames={300}>
          <Dawn />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={linearTiming({durationInFrames: T})} />
        <TransitionSeries.Sequence name="Motion" durationInFrames={300}>
          <Motion />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={springTiming({config: {damping: 200}, durationInFrames: T})} />
        <TransitionSeries.Sequence name="City" durationInFrames={330}>
          <City />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
        <TransitionSeries.Sequence name="Ocean" durationInFrames={300}>
          <Ocean />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({width: 1920, height: 1080})} timing={linearTiming({durationInFrames: T})} />
        <TransitionSeries.Sequence name="Finale" durationInFrames={390}>
          <Finale />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Light leaks centred on each cut point */}
      <Sequence name="Leak 1" from={246} durationInFrames={30}><LightLeak hue={210} /></Sequence>
      <Sequence name="Leak 2" from={528} durationInFrames={30}><LightLeak hue={35} /></Sequence>
      <Sequence name="Leak 3" from={810} durationInFrames={30}><LightLeak hue={300} /></Sequence>
      <Sequence name="Leak 4" from={1122} durationInFrames={30}><LightLeak hue={195} /></Sequence>
      <Sequence name="Leak 5" from={1404} durationInFrames={30}><LightLeak hue={40} /></Sequence>

      {/* Professional finishing layers */}
      <Vignette />
      <FilmGrain />
      <Letterbox />
      {showSubtitles ? <Subtitles /> : null}

      <Audio
        name="Music"
        src={staticFile('music.mp3')}
        volume={(f) =>
          musicVolume *
          interpolate(f, [0, fps, durationInFrames - 2 * fps, durationInFrames], [0, 1, 1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />
    </AbsoluteFill>
  );
};
