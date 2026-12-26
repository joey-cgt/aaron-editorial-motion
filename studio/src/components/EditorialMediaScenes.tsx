import React from 'react';
import {
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useVideoConfig,
} from 'remotion';
import { ArrowDown, Sparkles } from 'lucide-react';
import {
  AaronPalette,
  CanvasThemeMode,
  MediaCollagePayload,
  MediaShowcasePayload,
  PortraitMode,
} from '../types/aaronPlan';
import { FONT_MONO, FONT_SANS, FONT_SERIF_ITALIC, FONT_SONG } from '../utils/fonts';

interface CommonProps {
  palette: AaronPalette;
  themeMode: CanvasThemeMode;
  portraitMode: PortraitMode;
  sceneFrame: number;
  sceneStartFrame: number;
  sceneDurationFrames: number;
  globalSec: number;
  fps: number;
}

const MediaStageBox: React.FC<{
  portraitMode: PortraitMode;
  children: React.ReactNode;
}> = ({ portraitMode, children }) => {
  const { height } = useVideoConfig();
  const is34 = height <= 1500;
  const isCompact = portraitMode === 'popout_card';
  return (
    <div
      style={{
        position: 'absolute',
        left: is34 ? 68 : 96,
        right: is34 ? 68 : 96,
        top: is34 ? (isCompact ? 104 : 142) : isCompact ? 222 : 276,
        bottom: is34 ? (isCompact ? 988 : 185) : isCompact ? 1190 : 548,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </div>
  );
};

const MediaHeading: React.FC<{
  eyebrow?: string;
  prefix?: string;
  italic?: string;
  palette: AaronPalette;
  isDark: boolean;
  compact?: boolean;
}> = ({ eyebrow, prefix, italic, palette, isDark, compact = false }) => {
  if (!eyebrow && !prefix && !italic) return null;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        marginBottom: compact ? 16 : 24,
        textAlign: 'center',
      }}
    >
      {eyebrow ? (
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: isDark ? palette.accentBright : palette.accent,
            fontWeight: 700,
          }}
        >
          {eyebrow}
        </div>
      ) : null}
      {prefix || italic ? (
        <div
          style={{
            fontSize: compact ? 50 : 60,
            lineHeight: 1.14,
            color: isDark ? palette.inkDark : palette.inkLight,
            letterSpacing: '-0.015em',
          }}
        >
          {prefix ? (
            <span style={{ fontFamily: FONT_SANS, fontWeight: 800 }}>
              {prefix}{' '}
            </span>
          ) : null}
          {italic ? (
            <span
              style={{
                fontFamily: `${FONT_SERIF_ITALIC}, ${FONT_SONG}`,
                fontStyle: 'italic',
                fontWeight: 700,
                color: isDark ? palette.accentBright : palette.accent,
              }}
            >
              {italic}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

/**
 * Aaron Editorial Media Showcase:
 * Frames real screen recordings (M1/M3/M5/M6) or proof screenshots (M2) inside
 * Aaron's tri-polarity browser/phone/editorial card chrome without ever violating
 * XHS 96px side borders or bottom 25% subtitle safe zone.
 */
export const MediaShowcaseScene: React.FC<
  CommonProps & { payload: MediaShowcasePayload }
> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  sceneStartFrame,
  sceneDurationFrames,
  globalSec,
  fps,
}) => {
  const { height } = useVideoConfig();
  const is34 = height <= 1500;
  const isDark = themeMode === 'dark';
  const isCompact = portraitMode === 'popout_card';

  const enter = spring({
    frame: sceneFrame,
    fps,
    config: { damping: 22, stiffness: 260, mass: 0.7 },
  });

  const startFromFrames = Math.max(0, Math.round((payload.startFromSec ?? 0) * fps));
  const rate = payload.playbackRate ?? 1.0;

  const isPhone = payload.frameStyle === 'phone';
  const isBrowser = payload.frameStyle === 'browser';

  const proofActive =
    payload.floatingProof &&
    (payload.floatingProof.revealAtSec === undefined ||
      globalSec >= payload.floatingProof.revealAtSec);
  const proofFrame = proofActive
    ? Math.max(0, Math.round((globalSec - (payload.floatingProof?.revealAtSec ?? 0)) * fps))
    : 0;
  const proofSpring = spring({
    frame: proofFrame,
    fps,
    config: { damping: 20, stiffness: 280 },
  });

  const calloutActive =
    payload.calloutPill &&
    (payload.calloutAtSec === undefined || globalSec >= payload.calloutAtSec);
  const calloutFrame = calloutActive
    ? Math.max(0, Math.round((globalSec - (payload.calloutAtSec ?? 0)) * fps))
    : 0;
  const calloutSpring = spring({
    frame: calloutFrame,
    fps,
    config: { damping: 20, stiffness: 320 },
  });

  const hasSideStack =
    isPhone && ((payload.statsPills && payload.statsPills.length > 0) || Boolean(payload.floatingProof));

  const renderMediaNode = (extraStyle?: React.CSSProperties) => {
    const commonStyle: React.CSSProperties = {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: payload.objectPosition ?? 'center center',
      display: 'block',
      ...extraStyle,
    };
    if (payload.mediaType === 'video') {
      return (
        <Sequence from={sceneStartFrame} durationInFrames={sceneDurationFrames} layout="none">
          <OffthreadVideo
            src={staticFile(payload.mediaSrc)}
            muted
            startFrom={startFromFrames}
            playbackRate={rate}
            style={commonStyle}
          />
        </Sequence>
      );
    }
    const kbScale = interpolate(sceneFrame, [0, 180], [1.0, 1.045], {
      extrapolateRight: 'clamp',
    });
    return (
      <Img
        src={staticFile(payload.mediaSrc)}
        style={{
          ...commonStyle,
          transform: `scale(${kbScale})`,
        }}
      />
    );
  };

  const frameBorder = isDark
    ? `2.5px solid ${palette.cardDarkBorder}`
    : `2.5px solid ${palette.cardLightBorder}`;

  return (
    <MediaStageBox portraitMode={portraitMode}>
      <MediaHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={isCompact}
      />

      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: hasSideStack ? 'row' : 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: hasSideStack ? 26 : 18,
          transform: `translateY(${interpolate(enter, [0, 1], [28, 0])}px) scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
          opacity: enter,
        }}
      >
        {/* Main Editorial Frame */}
        <div
          style={{
            position: 'relative',
            width: isPhone ? (isCompact ? 340 : hasSideStack ? 430 : 480) : '100%',
            height: isPhone
              ? isCompact
                ? 510
                : is34
                  ? 780
                  : 820
              : isCompact
                ? 460
                : is34
                  ? 580
                  : 560,
            borderRadius: isPhone ? 46 : 28,
            backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
            border: isPhone ? `7px solid ${isDark ? palette.cardDarkBg : palette.inkLight}` : frameBorder,
            boxShadow: isDark
              ? `0 26px 64px rgba(0,0,0,0.52), 0 0 0 2px ${palette.accentSoft}`
              : '0 24px 60px rgba(0,20,40,0.14)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
          }}
        >
          {/* Optional macOS Editorial Browser Top Bar */}
          {isBrowser ? (
            <div
              style={{
                height: 46,
                padding: '0 20px',
                backgroundColor: isDark ? palette.darkBg : palette.lightBg,
                borderBottom: `1.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: palette.accent }} />
                <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: isDark ? '#4B3A52' : '#D9CCD2' }} />
                <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: isDark ? '#4B3A52' : '#D9CCD2' }} />
              </div>
              {payload.windowTitle ? (
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 24,
                    fontWeight: 700,
                    color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                    maxWidth: 460,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {payload.windowTitle}
                </div>
              ) : null}
              <div style={{ width: 42 }} />
            </div>
          ) : null}

          {/* Optional Phone Notch Pill */}
          {isPhone ? (
            <div
              style={{
                position: 'absolute',
                top: 14,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 112,
                height: 24,
                borderRadius: 999,
                backgroundColor: '#120C10',
                zIndex: 4,
              }}
            />
          ) : null}

          {/* Video / Image Viewport */}
          <div style={{ position: 'relative', flex: 1, overflow: 'hidden', backgroundColor: '#120E14' }}>
            {renderMediaNode()}
          </div>

          {/* Optional Top-Right Floating Editorial Badge */}
          {payload.badgeTopRight ? (
            <div
              style={{
                position: 'absolute',
                top: isBrowser ? 60 : 22,
                right: 18,
                padding: '8px 18px',
                borderRadius: 999,
                backgroundColor: palette.accent,
                color: '#FFFFFF',
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 800,
                boxShadow: `0 8px 20px ${palette.accentSoft}`,
                zIndex: 5,
              }}
            >
              {payload.badgeTopRight}
            </div>
          ) : null}
        </div>

        {/* Side Editorial Stack (for Phone Showcase: Metrics + Floating Proof Card) */}
        {hasSideStack ? (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              alignItems: 'stretch',
            }}
          >
            {(payload.statsPills ?? []).map((st, idx) => {
              const active = st.revealAtSec === undefined || globalSec >= st.revealAtSec;
              if (!active) return null;
              const f = Math.max(0, Math.round((globalSec - (st.revealAtSec ?? 0)) * fps));
              const sp = spring({ frame: f, fps, config: { damping: 20, stiffness: 300 } });
              return (
                <div
                  key={idx}
                  style={{
                    padding: is34 ? '14px 20px' : '20px 22px',
                    borderRadius: 22,
                    backgroundColor: st.accent
                      ? palette.accent
                      : isDark
                        ? palette.cardDarkBg
                        : '#FFFFFF',
                    border: st.accent ? 'none' : frameBorder,
                    boxShadow: st.accent
                      ? `0 16px 34px ${palette.accentSoft}`
                      : '0 14px 30px rgba(20,10,20,0.10)',
                    transform: `translateX(${interpolate(sp, [0, 1], [34, 0])}px)`,
                    opacity: sp,
                  }}
                >
                  {st.label ? (
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 24,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        color: st.accent
                          ? 'rgba(255,255,255,0.85)'
                          : isDark
                            ? palette.inkDarkMuted
                            : palette.inkLightMuted,
                        marginBottom: 4,
                      }}
                    >
                      {st.label}
                    </div>
                  ) : null}
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 46,
                      fontWeight: 900,
                      color: st.accent ? '#FFFFFF' : isDark ? '#FFFFFF' : palette.inkLight,
                      lineHeight: 1.1,
                    }}
                  >
                    {st.value}
                  </div>
                </div>
              );
            })}

            {proofActive && payload.floatingProof ? (
              <div
                style={{
                  borderRadius: 24,
                  backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
                  border: `2.5px solid ${palette.accent}`,
                  overflow: 'hidden',
                  boxShadow: `0 18px 40px ${palette.accentSoft}`,
                  transform: `scale(${interpolate(proofSpring, [0, 1], [0.86, 1])})`,
                  opacity: proofSpring,
                }}
              >
                <div
                  style={{
                    padding: '10px 16px',
                    backgroundColor: palette.accent,
                    color: '#FFFFFF',
                    fontFamily: FONT_SANS,
                    fontSize: 26,
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                >
                  {payload.floatingProof.badge}
                </div>
                <div style={{ height: is34 ? 270 : 340, overflow: 'hidden', backgroundColor: '#F5F5F5' }}>
                  <Img
                    src={staticFile(payload.floatingProof.imageSrc)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: payload.floatingProof.objectPosition ?? 'center top',
                    }}
                  />
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Optional Bottom Callout Pill */}
      {calloutActive && payload.calloutPill ? (
        <div
          style={{
            marginTop: isCompact ? 14 : 24,
            padding: '14px 28px',
            borderRadius: 999,
            backgroundColor: isDark ? palette.darkPillBg : palette.inkLight,
            color: isDark ? palette.darkPillText : '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 12px 28px rgba(0,0,0,0.22)',
            transform: `translateY(${interpolate(calloutSpring, [0, 1], [16, 0])}px)`,
            opacity: calloutSpring,
          }}
        >
          <Sparkles size={22} color={isDark ? palette.darkPillText : palette.accentBright} />
          <span>{payload.calloutPill}</span>
        </div>
      ) : null}
    </MediaStageBox>
  );
};

/**
 * Aaron Editorial Media Collage:
 * Displays 2–3 real source cards (e.g. Reference Layout + Client Copy + Event Photos)
 * flying in cleanly with numbered magenta badges and an optional convergence bar.
 */
export const MediaCollageScene: React.FC<
  CommonProps & { payload: MediaCollagePayload }
> = ({ payload, palette, themeMode, portraitMode, globalSec, fps }) => {
  const { height } = useVideoConfig();
  const is34 = height <= 1500;
  const isDark = themeMode === 'dark';
  const isCompact = portraitMode === 'popout_card';

  const targetActive =
    payload.targetPill &&
    (payload.targetAtSec === undefined || globalSec >= payload.targetAtSec);
  const targetFrame = targetActive
    ? Math.max(0, Math.round((globalSec - (payload.targetAtSec ?? 0)) * fps))
    : 0;
  const targetSpring = spring({
    frame: targetFrame,
    fps,
    config: { damping: 20, stiffness: 300 },
  });

  return (
    <MediaStageBox portraitMode={portraitMode}>
      <MediaHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={isCompact}
      />

      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          gap: 18,
          alignItems: 'stretch',
          justifyContent: 'center',
        }}
      >
        {payload.cards.map((card, idx) => {
          const active = card.revealAtSec === undefined || globalSec >= card.revealAtSec;
          const f = active ? Math.max(0, Math.round((globalSec - (card.revealAtSec ?? 0)) * fps)) : 0;
          const sp = active
            ? spring({ frame: f, fps, config: { damping: 20, stiffness: 280 } })
            : 0;
          const tilt = idx === 0 ? -1.8 : idx === 2 ? 1.8 : 0;
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                borderRadius: 24,
                backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
                border: `2.5px solid ${idx === 0 ? palette.accent : isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                boxShadow: isDark
                  ? '0 18px 40px rgba(0,0,0,0.45)'
                  : '0 18px 36px rgba(20,10,20,0.12)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transform: `translateY(${interpolate(sp, [0, 1], [42, 0])}px) rotate(${tilt}deg) scale(${interpolate(sp, [0, 1], [0.9, 1])})`,
                opacity: sp,
              }}
            >
              <div
                style={{
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: isDark ? palette.darkBg : palette.lightBg,
                  borderBottom: `1px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                }}
              >
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: 10,
                    backgroundColor: palette.accent,
                    color: '#FFFFFF',
                    fontFamily: FONT_MONO,
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  {card.num}
                </span>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 28,
                    fontWeight: 900,
                    color: isDark ? '#FFFFFF' : palette.inkLight,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {card.label}
                </span>
              </div>
              <div style={{ height: isCompact ? 300 : 440, overflow: 'hidden', backgroundColor: '#F3EFF1' }}>
                <Img
                  src={staticFile(card.imageSrc)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: card.objectPosition ?? 'center top',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {targetActive && payload.targetPill ? (
        <div
          style={{
            marginTop: 22,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            opacity: targetSpring,
            transform: `translateY(${interpolate(targetSpring, [0, 1], [18, 0])}px)`,
          }}
        >
          <ArrowDown size={30} color={palette.accent} strokeWidth={3} />
          <div
            style={{
              padding: '16px 36px',
              borderRadius: 999,
              backgroundColor: palette.accent,
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 36,
              fontWeight: 900,
              boxShadow: `0 14px 34px ${palette.accentSoft}`,
              letterSpacing: '0.02em',
            }}
          >
            {payload.targetPill}
          </div>
        </div>
      ) : null}
    </MediaStageBox>
  );
};
