import React from 'react';
import { Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { SfxCue } from '../types/aaronPlan';

interface Props {
  cues: SfxCue[];
}

export const SfxTrack: React.FC<Props> = ({ cues }) => {
  const { fps } = useVideoConfig();

  return (
    <>
      {cues.map((cue) => {
        const startSec = Math.max(0, cue.atSec - (cue.alignPeakOffsetSec ?? 0));
        const fromFrame = Math.round(startSec * fps);
        return (
          <Sequence key={cue.id} from={fromFrame} durationInFrames={Math.round(fps * 2.5)}>
            <Audio
              src={staticFile(`sfx/${cue.sfxFile}`)}
              volume={cue.volume ?? 0.28}
            />
          </Sequence>
        );
      })}
    </>
  );
};
