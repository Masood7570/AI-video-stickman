import {Composition} from 'remotion';
import {CinematicVideo} from './CinematicVideo';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="CinematicVideo"
        component={CinematicVideo}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          musicVolume: 0.9,
          showSubtitles: true,
        }}
      />
    </>
  );
};
