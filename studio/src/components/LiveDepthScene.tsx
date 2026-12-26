import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useVideoConfig,
} from 'remotion';
import {
  AaronPalette,
  LiveDepthPayload,
  PortraitCropConfig,
} from '../types/aaronPlan';
import { FONT_MONO, FONT_SANS, FONT_SERIF_ITALIC } from '../utils/fonts';

interface Props {
  videoSrc: string;
  matteSrc?: string;
  palette: AaronPalette;
  sceneFrame: number;
  globalSec: number;
  payload?: LiveDepthPayload;
  crop?: PortraitCropConfig;
  isCleanClose?: boolean;
}

/**
 * Full-screen live talking-head scene:
 * - When matteSrc is provided: classic behind-the-head depth typography sandwiched behind speaker.
 * - When matteSrc is omitted: ultra-clean foreground Apple-glass hero badge cleanly positioned
 *   above the speaker's head so headline figures (e.g. "+¥300") are 100% legible with zero occlusion.
 */
export const LiveDepthScene: React.FC<Props> = ({
  videoSrc,
  matteSrc,
  palette,
  sceneFrame,
  globalSec,
  payload,
  crop,
  isCleanClose = false,
}) => {
  const { fps, height } = useVideoConfig();
  const is34 = height <= 1500;

  const conceal = crop?.concealSourceSubtitles !== false;
  const scale = crop?.liveFullScale ?? (conceal ? 1.24 : 1.0);
  const shiftY = crop?.liveFullShiftY ?? (conceal ? 155 : 0);

  const videoStyle: React.CSSProperties = {
    position: 'absolute',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    // On 3:4 full-screen live, shift framing slightly higher (34%) so there is clean headroom for top hero card
    objectPosition: is34 ? '50% 34%' : '50% 46%',
    transform: `translateY(${shiftY}px) scale(${scale})`,
    transformOrigin: '50% 28%',
  };

  const pop = spring({
    frame: sceneFrame,
    fps,
    config: { damping: 20, stiffness: 260 },
  });

  // Clean Foreground Hero Badge Mode (no alpha matte -> 100% crisp & readable!)
  if (!isCleanClose && payload && !matteSrc) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#120C10', overflow: 'hidden' }}>
        <OffthreadVideo src={staticFile(videoSrc)} muted style={videoStyle} />

        {/* Subtle editorial top & bottom vignette for high contrast */}
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(15,20,28,0.52) 0%, rgba(15,20,28,0.12) 26%, rgba(15,20,28,0) 56%, rgba(15,20,28,0.68) 88%, rgba(15,20,28,0.84) 100%)',
          }}
        />

        {/* Foreground Apple Glass Hero Card cleanly above speaker head (100% unobstructed!) */}
        <div
          style={{
            position: 'absolute',
            top: is34 ? 44 : 210,
            left: is34 ? 68 : 96,
            right: is34 ? 68 : 96,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
            opacity: pop,
            transform: `translateY(${interpolate(pop, [0, 1], [-22, 0])}px) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 24,
              padding: is34 ? '18px 34px' : '24px 42px',
              borderRadius: 30,
              backgroundColor: 'rgba(29, 29, 31, 0.84)',
              border: `2.5px solid ${palette.accentBright}`,
              boxShadow: `0 20px 50px rgba(0, 0, 0, 0.42), 0 0 28px ${palette.accentSoft}`,
            }}
          >
            {payload.topCapsule ? (
              <div
                style={{
                  padding: '10px 22px',
                  borderRadius: 999,
                  backgroundColor: palette.accent,
                  color: '#FFFFFF',
                  fontFamily: FONT_SANS,
                  fontSize: is34 ? 28 : 32,
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  whiteSpace: 'nowrap',
                }}
              >
                {payload.topCapsule}
              </div>
            ) : null}

            {payload.giantBackdropText ? (
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: is34 ? 68 : 82,
                  fontWeight: 900,
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  color: '#FFFFFF',
                  textShadow: `0 4px 20px ${palette.accentSoft}`,
                  whiteSpace: 'nowrap',
                }}
              >
                {payload.giantBackdropText}
              </div>
            ) : null}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Legacy Behind-the-Head Depth Mode (when matteSrc is provided) or Clean Close
  return (
    <AbsoluteFill style={{ backgroundColor: '#120C10', overflow: 'hidden' }}>
      <OffthreadVideo src={staticFile(videoSrc)} muted style={videoStyle} />

      <AbsoluteFill
        style={{
          background: conceal
            ? 'linear-gradient(180deg, rgba(16,9,18,0.28) 0%, rgba(16,9,18,0) 22%, rgba(16,9,18,0) 58%, rgba(14,8,16,0.92) 73%, rgba(12,7,14,1.0) 79%, rgba(12,7,14,1.0) 100%)'
            : 'linear-gradient(180deg, rgba(16,9,18,0.28) 0%, rgba(16,9,18,0) 22%, rgba(16,9,18,0) 64%, rgba(14,8,16,0.62) 86%, rgba(12,7,14,0.78) 100%)',
        }}
      />

      {!isCleanClose && payload ? (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            WebkitMaskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 76%)',
            maskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 76%)',
          }}
        >
          {payload.showPinkArch ? (
            <div
              style={{
                position: 'absolute',
                left: 110,
                right: 110,
                top: is34 ? 175 : 300,
                bottom: is34 ? 90 : 240,
                borderTopLeftRadius: 430,
                borderTopRightRadius: 430,
                border: `8px solid ${palette.accentBright}`,
                boxShadow: `0 0 42px ${palette.accent}, inset 0 0 36px ${palette.accentSoft}`,
                opacity: interpolate(pop, [0, 1], [0, 0.92]),
                transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
              }}
            />
          ) : null}

          {payload.giantBackdropText ? (
            <div
              style={{
                position: 'absolute',
                top: is34 ? 132 : 268,
                left: 0,
                right: 0,
                textAlign: 'center',
                fontFamily: FONT_SANS,
                fontSize: payload.giantBackdropText.length > 3 ? (is34 ? 164 : 176) : 280,
                fontWeight: 900,
                lineHeight: 0.94,
                letterSpacing: '-0.04em',
                background: `linear-gradient(180deg, #FFFFFF 15%, ${palette.accentBright} 95%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: `drop-shadow(0 18px 42px ${palette.accentSoft})`,
                opacity: interpolate(pop, [0, 1], [0, 0.96]),
                transform: `scale(${interpolate(pop, [0, 1], [0.82, 1])})`,
              }}
            >
              {payload.giantBackdropText}
            </div>
          ) : null}

          {(payload.floatingTags ?? []).map((tag, idx) => {
            const active = tag.atSec === undefined || globalSec >= tag.atSec;
            if (!active) return null;
            const localF = Math.max(0, Math.round((globalSec - (tag.atSec ?? 0)) * fps));
            const tp = spring({
              frame: localF,
              fps,
              config: { damping: 22, stiffness: 300 },
            });
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: `${tag.xPct}%`,
                  top: `${tag.yPct}%`,
                  transform: `translate(-50%, -50%) rotate(${tag.rotateDeg ?? 0}deg) scale(${interpolate(tp, [0, 1], [0.75, 1])})`,
                  opacity: tp,
                  fontFamily: FONT_SERIF_ITALIC,
                  fontSize: 44,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  textShadow: `0 4px 18px rgba(0,0,0,0.65), 0 0 18px ${palette.accentSoft}`,
                  whiteSpace: 'nowrap',
                }}
              >
                {tag.text}
              </div>
            );
          })}
        </AbsoluteFill>
      ) : null}

      {!isCleanClose && matteSrc ? (
        <OffthreadVideo
          src={staticFile(matteSrc)}
          muted
          transparent
          style={videoStyle}
        />
      ) : null}

      {!isCleanClose && payload?.topCapsule ? (
        <div
          style={{
            position: 'absolute',
            top: is34 ? 52 : 172,
            left: is34 ? 68 : 96,
            right: is34 ? 68 : 96,
            display: 'flex',
            justifyContent: 'center',
            opacity: pop,
            transform: `translateY(${interpolate(pop, [0, 1], [-18, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: '16px 34px',
              borderRadius: 24,
              backgroundColor: 'rgba(252, 250, 250, 0.94)',
              border: `3px solid ${palette.accent}`,
              boxShadow: `0 12px 32px rgba(0,0,0,0.32)`,
              fontFamily: FONT_SANS,
              fontSize: 36,
              fontWeight: 800,
              color: palette.inkLight,
              letterSpacing: '0.02em',
            }}
          >
            {payload.topCapsule}
          </div>
        </div>
      ) : null}

      {isCleanClose ? (
        <div
          style={{
            position: 'absolute',
            bottom: 430,
            left: 96,
            right: 96,
            textAlign: 'center',
            fontFamily: FONT_MONO,
            fontSize: 24,
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.45)',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
