import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useVideoConfig,
} from 'remotion';
import { AaronPalette, PortraitCropConfig } from '../types/aaronPlan';

interface Props {
  videoSrc: string;
  matteSrc?: string;
  palette: AaronPalette;
  visible: boolean;
  /** Local frames elapsed since current scene started */
  sceneFrame: number;
  /** Local frames remaining until current scene ends */
  sceneRemainingFrames: number;
  /** Keep continuous without slide-in/out when adjacent scene also uses popout_card */
  prevWasPopout: boolean;
  nextIsPopout: boolean;
  crop?: PortraitCropConfig;
}

/**
 * Clean Editorial Rounded-Rectangle Portrait Mask (Apple Keynote style):
 * - When matteSrc is omitted, renders a sleek 4-corner rounded rectangle portrait frame
 *   showing the speaker cleanly from hair crown through shoulders, chest, and mic
 *   with zero matting artifacts.
 * - Preserves legacy 3D pop-out matting automatically whenever matteSrc is provided.
 */
export const PopoutPortraitDock: React.FC<Props> = ({
  videoSrc,
  matteSrc,
  palette,
  visible,
  sceneFrame,
  sceneRemainingFrames,
  prevWasPopout,
  nextIsPopout,
  crop,
}) => {
  const { fps, height } = useVideoConfig();
  const is34 = height <= 1500;

  if (!visible) {
    return null;
  }

  const enterProgress = prevWasPopout
    ? 1
    : spring({
        frame: sceneFrame,
        fps,
        config: { damping: 24, stiffness: 280, mass: 0.7 },
      });

  const exitProgress =
    nextIsPopout || sceneRemainingFrames > 8
      ? 1
      : interpolate(sceneRemainingFrames, [0, 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  const slideVal = Math.min(enterProgress, exitProgress);
  const translateY = interpolate(slideVal, [0, 1], [460, 0]);

  // Clean Rounded-Rectangle Mask Mode (default when matteSrc is unset)
  if (!matteSrc) {
    const cardLeft = is34 ? 190 : 140;
    const cardWidth = is34 ? 700 : 800;
    const cardTop = is34 ? 548 : 836;
    const cardHeight = is34 ? 848 : 960;
    const scale = crop?.cardScale ?? 1.0;

    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          transform: `translateY(${translateY}px)`,
          zIndex: 25,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: cardLeft,
            top: cardTop,
            width: cardWidth,
            height: cardHeight,
            borderRadius: 42,
            overflow: 'hidden',
            boxShadow: '0 24px 64px rgba(15, 23, 42, 0.16), 0 4px 16px rgba(15, 23, 42, 0.08)',
            border: `3px solid ${palette.cardLightBorder}`,
            backgroundColor: '#1A1A1D',
          }}
        >
          <OffthreadVideo
            src={staticFile(videoSrc)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 42%',
              transform: scale !== 1 ? `scale(${scale})` : undefined,
              transformOrigin: '50% 42%',
            }}
          />
        </div>
      </div>
    );
  }

  // Legacy 3D Pop-Out Cutout Mode (when matteSrc is provided)
  const cardScale = crop?.cardScale ?? 1.0;
  const videoW = Math.round((is34 ? 620 : 740) * cardScale);
  const videoH = Math.round(videoW * (16 / 9));
  const videoLeft = Math.round((1080 - videoW) / 2);
  const videoTop = Math.round((is34 ? 340 : 605) + (crop?.cardObjectPosY ?? 0));

  const cardLeft = is34 ? 235 : 175;
  const cardWidth = is34 ? 610 : 730;
  const cardTop = is34 ? 1000 : 1340;
  const cardHeight = is34 ? 440 : 580;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        transform: `translateY(${translateY}px)`,
        zIndex: 25,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: cardLeft,
          top: cardTop,
          width: cardWidth,
          height: cardHeight,
          borderTopLeftRadius: 42,
          borderTopRightRadius: 42,
          overflow: 'hidden',
          boxShadow: '0 -10px 36px rgba(20, 10, 20, 0.16)',
          border: `2px solid ${palette.cardLightBorder}`,
          borderBottom: 'none',
          backgroundColor: '#1E1614',
        }}
      >
        <OffthreadVideo
          src={staticFile(videoSrc)}
          muted
          style={{
            position: 'absolute',
            left: videoLeft - cardLeft,
            top: videoTop - cardTop,
            width: videoW,
            height: videoH,
            objectFit: 'cover',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          left: cardLeft,
          top: 0,
          width: cardWidth,
          height,
          overflow: 'hidden',
        }}
      >
        <OffthreadVideo
          src={staticFile(matteSrc)}
          muted
          transparent
          style={{
            position: 'absolute',
            left: videoLeft - cardLeft,
            top: videoTop,
            width: videoW,
            height: videoH,
            objectFit: 'cover',
          }}
        />
      </div>
    </div>
  );
};
