import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {
  ArrowRight,
  Bookmark,
  Building2,
  Check,
  GitBranch,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  AaronPalette,
  AdvisoryRoundtablePayload,
  CanvasThemeMode,
  CautionBarChartPayload,
  CheckpointGatesPayload,
  DarkPolarityBarsPayload,
  DualGaugesPayload,
  DualSphereFlowPayload,
  EssayRedlineDiffPayload,
  GrowthCurveChartPayload,
  InequalitySplitPayload,
  InteractivePollCtaPayload,
  IsometricLayerStackPayload,
  MagentaInterstitialPayload,
  ParallelProgressBoardPayload,
  PortraitMode,
  PowerLadderRankPayload,
  PuzzleWhatWhyPayload,
  RoadmapGridPayload,
  RouterBranchPayload,
  ScenePayload,
  SpotlightTreePayload,
  StatusTimelineBarsPayload,
  SummaryCtaPayload,
  TimelineTubePayload,
  VerdictScorecardPayload,
  WinningBarRacePayload,
} from '../types/aaronPlan';
import { FONT_MONO, FONT_SANS, FONT_SERIF_ITALIC, FONT_SONG } from '../utils/fonts';
import { MediaCollageScene, MediaShowcaseScene } from './EditorialMediaScenes';
import {
  AnnotatedPromptCardScene,
  AuditSwitchMatrixScene,
  DocumentStripExtractScene,
  FannedCardDeckScene,
  FunnelTubeConvergenceScene,
  KeywordCommentDrawerScene,
  LedScoreboardBannerScene,
  LiveSortingLeaderboardScene,
  MetricSparklineHeroScene,
  RadarScanTargetsScene,
  StackedJarMeterScene,
} from './ExtendedMotionScenes';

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

const NotEqualIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 44,
  color = '#FFFFFF',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <line x1="9" y1="18" x2="39" y2="18" stroke={color} strokeWidth="5.2" strokeLinecap="round" />
    <line x1="9" y1="30" x2="39" y2="30" stroke={color} strokeWidth="5.2" strokeLinecap="round" />
    <line x1="32" y1="8" x2="16" y2="40" stroke={color} strokeWidth="5.2" strokeLinecap="round" />
  </svg>
);

const StageBox: React.FC<{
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
        top: is34 ? (isCompact ? 104 : 140) : isCompact ? 222 : 275,
        bottom: is34 ? (isCompact ? 988 : 185) : isCompact ? 1190 : 535,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {isCompact ? (
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: is34 ? 'scale(0.75)' : 'scale(0.92)',
            transformOrigin: 'center center',
          }}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
};

const EditorialHeading: React.FC<{
  eyebrow?: string;
  prefix: string;
  italic: string;
  palette: AaronPalette;
  isDark: boolean;
  compact?: boolean;
}> = ({ eyebrow, prefix, italic, palette, isDark, compact = false }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
      marginBottom: compact ? 22 : 34,
      textAlign: 'center',
    }}
  >
    {eyebrow ? (
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 24,
          letterSpacing: '0.20em',
          textTransform: 'uppercase',
          color: isDark ? palette.accentBright : palette.accent,
          fontWeight: 700,
        }}
      >
        {eyebrow}
      </div>
    ) : null}
    <div
      style={{
        fontSize: compact ? 52 : 62,
        lineHeight: 1.15,
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: FONT_SANS,
          fontWeight: 800,
          color: isDark ? palette.inkDark : palette.inkLight,
        }}
      >
        {prefix}
      </span>
      <span
        style={{
          fontFamily: FONT_SERIF_ITALIC,
          fontStyle: 'italic',
          fontWeight: 700,
          color: isDark ? palette.accentBright : palette.accent,
        }}
      >
        {italic}
      </span>
    </div>
  </div>
);

/* 1. DUAL SPHERE FLOW (Opening Hook & Reversal, inspired by Aaron's AI <-> 我们 spheres) */
const DualSphereFlow: React.FC<CommonProps & { payload: DualSphereFlowPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 22, stiffness: 260 } });
  const isStruck =
    payload.strikeAtSec !== undefined && globalSec >= payload.strikeAtSec;
  const strikeProg = isStruck
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.strikeAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 20, stiffness: 300 },
      })
    : 0;
  const showVerdict =
    payload.verdictPill &&
    (payload.verdictAtSec === undefined || globalSec >= payload.verdictAtSec);
  const verdictProg = showVerdict
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.verdictAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 18, stiffness: 320 },
      })
    : 0;

  const sphereStyle = (accentGlow: boolean): React.CSSProperties => ({
    width: 230,
    height: 230,
    borderRadius: 999,
    background: isDark
      ? `radial-gradient(circle at 35% 28%, ${palette.cardDarkBg} 0%, ${palette.darkBg} 82%)`
      : `radial-gradient(circle at 35% 26%, #FFFFFF 0%, ${palette.cardLightBg} 68%, ${palette.lightBg} 100%)`,
    border: `3px solid ${accentGlow ? palette.accent : isDark ? palette.cardDarkBorder : '#FFFFFF'}`,
    boxShadow: accentGlow
      ? `0 18px 42px ${palette.accentSoft}, inset 0 -10px 24px ${palette.accentSoft}`
      : `0 18px 40px rgba(0, 20, 40, 0.10), inset 0 -8px 20px ${palette.accentSoft}`,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    transform: `scale(${interpolate(enter, [0, 1], [0.84, 1])})`,
    opacity: enter,
  });

  const beadCount = 5;
  const pulse = (sceneFrame % 45) / 45;

  return (
    <StageBox portraitMode={portraitMode}>
      {payload.topEyebrow ? (
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            letterSpacing: '0.2em',
            color: palette.accent,
            fontWeight: 700,
            marginBottom: 14,
          }}
        >
          {payload.topEyebrow}
        </div>
      ) : null}

      {/* Top status / strikethrough pill */}
      <div
        style={{
          position: 'relative',
          marginBottom: 28,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            position: 'relative',
            padding: '12px 30px',
            borderRadius: 999,
            backgroundColor: isStruck
              ? isDark
                ? 'rgba(255,255,255,0.08)'
                : 'rgba(20,16,19,0.06)'
              : palette.accent,
            color: isStruck
              ? isDark
                ? palette.inkDarkMuted
                : palette.inkLightMuted
              : '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 700,
            boxShadow: isStruck ? 'none' : `0 10px 24px ${palette.accentSoft}`,
          }}
        >
          {payload.topPill}
          {isStruck ? (
            <div
              style={{
                position: 'absolute',
                left: -10,
                right: -10,
                top: '50%',
                height: 6,
                borderRadius: 4,
                backgroundColor: palette.accent,
                transform: `translateY(-50%) rotate(-4deg) scaleX(${strikeProg})`,
                transformOrigin: 'left center',
              }}
            />
          ) : null}
        </div>

        {showVerdict ? (
          <div
            style={{
              padding: '12px 32px',
              borderRadius: 999,
              backgroundColor: palette.inkLight,
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 30,
              fontWeight: 800,
              transform: `scale(${interpolate(verdictProg, [0, 1], [0.76, 1])})`,
              opacity: verdictProg,
              boxShadow: '0 12px 28px rgba(20, 16, 19, 0.25)',
            }}
          >
            {payload.verdictPill}
          </div>
        ) : null}
      </div>

      {/* Left Sphere <-> Animated Accent Beads <-> Right Sphere */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          gap: 16,
        }}
      >
        <div style={sphereStyle(!isStruck)}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 48,
              fontWeight: 900,
              color: palette.accent,
            }}
          >
            {payload.leftTitle}
          </div>
          {payload.leftSub ? (
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 700,
                color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
              }}
            >
              {payload.leftSub}
            </div>
          ) : null}
        </div>

        {/* Center bead stream */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              padding: '12px 18px',
              borderRadius: 999,
              backgroundColor: isDark
                ? 'rgba(255,255,255,0.06)'
                : 'rgba(255,255,255,0.75)',
              border: `2px solid ${palette.accentSoft}`,
            }}
          >
            {Array.from({ length: beadCount }).map((_, idx) => {
              const dist = Math.abs(idx / (beadCount - 1) - pulse);
              const s = 1 + Math.max(0, 0.28 - dist) * 0.8;
              return (
                <div
                  key={idx}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 999,
                    background: `radial-gradient(circle at 30% 30%, #FFFFFF 0%, ${palette.accentBright} 45%, ${palette.accent} 100%)`,
                    transform: `scale(${s})`,
                    boxShadow: `0 4px 12px ${palette.accentSoft}`,
                  }}
                />
              );
            })}
          </div>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 999,
              backgroundColor: isStruck ? palette.inkLight : palette.accent,
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 8px 20px ${palette.accentSoft}`,
            }}
          >
            {isStruck ? <ArrowRight size={30} strokeWidth={3} /> : <Sparkles size={26} strokeWidth={2.5} />}
          </div>
        </div>

        <div style={sphereStyle(false)}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 48,
              fontWeight: 900,
              color: isDark ? '#FFFFFF' : palette.inkLight,
            }}
          >
            {payload.rightTitle}
          </div>
          {payload.rightSub ? (
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 700,
                color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
              }}
            >
              {payload.rightSub}
            </div>
          ) : null}
        </div>
      </div>
    </StageBox>
  );
};

/* 2. ROADMAP GRID (01/02/03/04 Spatial Overview Cards) */
const RoadmapGrid: React.FC<CommonProps & { payload: RoadmapGridPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const isCompact = portraitMode === 'popout_card';
  const isMinimal = !payload.cards.some(
    (c) => Boolean(c.sub && c.sub.trim()) || Boolean(c.badge && c.badge.trim())
  );
  const highlightBorderColor = isDark ? palette.accentBright : palette.accent;

  return (
    <StageBox portraitMode={portraitMode}>
      <EditorialHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={isCompact}
      />
      <div
        style={{
          width: isMinimal ? 'auto' : '100%',
          minWidth: isMinimal ? (isCompact ? 540 : 660) : undefined,
          maxWidth: '100%',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: isMinimal ? (isCompact ? 20 : 28) : 20,
        }}
      >
        {payload.cards.map((c, idx) => {
          const rAt = c.revealAtSec;
          const localF =
            rAt !== undefined
              ? Math.round((globalSec - rAt) * fps)
              : sceneFrame - idx * 5;
          const p = spring({
            frame: Math.max(0, localF),
            fps,
            config: { damping: 22, stiffness: 280 },
          });
          const vis = localF >= 0;
          return (
            <div
              key={c.num}
              style={{
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                gap: isMinimal ? (isCompact ? 24 : 32) : 24,
                padding: isMinimal
                  ? isCompact
                    ? '24px 40px'
                    : '34px 52px'
                  : '24px 30px',
                borderRadius: isMinimal ? (isCompact ? 28 : 34) : 28,
                backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
                border: c.highlight
                  ? `3px solid ${highlightBorderColor}`
                  : `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                boxShadow: c.highlight
                  ? `0 16px 38px ${palette.accentSoft}`
                  : '0 10px 26px rgba(25, 12, 22, 0.06)',
                opacity: vis ? p : 0,
                transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SERIF_ITALIC,
                  fontStyle: 'italic',
                  fontSize: isMinimal ? (isCompact ? 62 : 80) : 54,
                  fontWeight: 700,
                  color: isDark ? palette.accentBright : palette.accent,
                  minWidth: isMinimal ? (isCompact ? 78 : 100) : 74,
                  lineHeight: 1,
                }}
              >
                {c.num}
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: isMinimal
                      ? isCompact
                        ? 50
                        : 60
                      : c.sub
                        ? 34
                        : 40,
                    fontWeight: isMinimal ? 900 : 800,
                    letterSpacing: isMinimal ? '0.015em' : 'normal',
                    lineHeight: 1.18,
                    color: isDark ? palette.inkDark : palette.inkLight,
                  }}
                >
                  {c.title}
                </div>
                {c.sub ? (
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 26,
                      fontWeight: 500,
                      color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                    }}
                  >
                    {c.sub}
                  </div>
                ) : null}
              </div>
              {c.badge ? (
                <div
                  style={{
                    padding: '8px 18px',
                    borderRadius: 999,
                    backgroundColor: c.highlight ? palette.accent : palette.accentSoft,
                    color: c.highlight ? '#FFFFFF' : isDark ? palette.accentBright : palette.accent,
                    fontFamily: FONT_SANS,
                    fontSize: 26,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {c.badge}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </StageBox>
  );
};

/* 3. CHECKPOINT GATES (Aaron's iconic 3D Perspective Arch + Diagonal Striped Security Barrier) */
const CheckpointGates: React.FC<CommonProps & { payload: CheckpointGatesPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 24, stiffness: 240 } });

  const actionActive =
    payload.actionAtSec !== undefined && globalSec >= payload.actionAtSec;
  const actionFrame = actionActive
    ? Math.max(0, Math.round((globalSec - (payload.actionAtSec ?? 0)) * fps))
    : 0;

  let barrierRotateDeg = 0;
  let barrierShakeX = 0;
  if (actionActive) {
    if (payload.gateState === 'lift') {
      const liftP = spring({
        frame: actionFrame,
        fps,
        config: { damping: 20, stiffness: 180 },
      });
      barrierRotateDeg = interpolate(liftP, [0, 1], [0, -82]);
    } else {
      // Locked rejection vibration
      barrierShakeX =
        actionFrame < 14 ? Math.sin(actionFrame * 1.9) * (14 - actionFrame) * 1.1 : 0;
    }
  }

  const showVerdict =
    payload.verdictBadge &&
    (payload.verdictAtSec === undefined || globalSec >= payload.verdictAtSec);
  const verdictP = showVerdict
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.verdictAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 18, stiffness: 320 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      {/* Outer 3D Arch Frame */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          maxHeight: 960,
          borderTopLeftRadius: 340,
          borderTopRightRadius: 340,
          borderBottomLeftRadius: 36,
          borderBottomRightRadius: 36,
          border: `5px solid ${palette.accent}`,
          background: isDark
            ? 'linear-gradient(180deg, rgba(46, 20, 52, 0.88) 0%, rgba(22, 9, 25, 0.94) 100%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(247, 237, 243, 0.82) 100%)',
          boxShadow: `0 0 60px ${palette.accentSoft}, inset 0 0 40px ${palette.accentSoft}`,
          padding: '72px 44px 42px 44px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          overflow: 'hidden',
          transform: `scale(${interpolate(enter, [0, 1], [0.88, 1])})`,
          opacity: enter,
        }}
      >
        {/* Perspective floor grid SVG */}
        <svg
          width="888"
          height="240"
          viewBox="0 0 888 240"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            opacity: isDark ? 0.22 : 0.25,
            pointerEvents: 'none',
          }}
        >
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <line
              key={`h${r}`}
              x1="0"
              y1={r * 44}
              x2="888"
              y2={r * 44}
              stroke={palette.accent}
              strokeWidth="1.5"
            />
          ))}
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((c) => (
            <line
              key={`v${c}`}
              x1={444 + c * 42}
              y1="0"
              x2={444 + c * 150}
              y2="240"
              stroke={palette.accent}
              strokeWidth="1.5"
            />
          ))}
        </svg>

        {/* Top Arch Sign */}
        <div
          style={{
            padding: '16px 38px',
            borderRadius: 24,
            backgroundColor: actionActive && payload.gateState === 'locked'
              ? palette.inkLight
              : palette.accent,
            color: '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 36,
            fontWeight: 800,
            boxShadow: `0 12px 30px ${palette.accentSoft}`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            zIndex: 2,
          }}
        >
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.22)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_MONO,
              fontSize: 26,
            }}
          >
            {payload.gateNumber}
          </span>
          <span>{payload.gateLabel}</span>
        </div>

        {/* Center Cards inside Gate */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            zIndex: 2,
          }}
        >
          {payload.items.map((it, i) => {
            const visible =
              it.revealAtSec === undefined || globalSec >= it.revealAtSec;
            const lf = visible
              ? Math.max(0, Math.round((globalSec - (it.revealAtSec ?? 0)) * fps))
              : 0;
            const p = visible
              ? spring({ frame: lf, fps, config: { damping: 20, stiffness: 300 } })
              : 0;
            const isReject = it.status === 'reject';
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '24px 28px',
                  borderRadius: 24,
                  backgroundColor: isDark ? '#2A1630' : '#FFFFFF',
                  border: `2.5px solid ${
                    isReject ? palette.accent : palette.success
                  }`,
                  boxShadow: '0 10px 26px rgba(0,0,0,0.16)',
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 24,
                      color: palette.accentBright,
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                    }}
                  >
                    {it.badge}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 32,
                      fontWeight: 800,
                      color: isDark ? '#FFFFFF' : palette.inkLight,
                    }}
                  >
                    {it.title}
                  </span>
                </div>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 999,
                    backgroundColor: isReject ? palette.danger : palette.accent,
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: `0 6px 18px ${palette.accentSoft}`,
                  }}
                >
                  {isReject ? <X size={30} strokeWidth={3.2} /> : <Check size={30} strokeWidth={3.2} />}
                </div>
              </div>
            );
          })}
        </div>

        {/* Verdict Stamp */}
        {showVerdict ? (
          <div
            style={{
              padding: '14px 32px',
              borderRadius: 16,
              backgroundColor: '#FFFFFF',
              border: `3.5px solid ${palette.accent}`,
              color: palette.accent,
              fontFamily: FONT_SANS,
              fontSize: 32,
              fontWeight: 900,
              transform: `rotate(-3deg) scale(${interpolate(verdictP, [0, 1], [1.35, 1])})`,
              opacity: verdictP,
              boxShadow: '0 14px 36px rgba(0,0,0,0.28)',
              zIndex: 4,
            }}
          >
            {payload.verdictBadge}
          </div>
        ) : (
          <div style={{ height: 24 }} />
        )}

        {/* Signature Diagonal Pink-White Striped Barrier Arm */}
        <div
          style={{
            width: '104%',
            height: 36,
            borderRadius: 18,
            backgroundImage: `repeating-linear-gradient(-55deg, ${palette.accent} 0px, ${palette.accent} 22px, #FFFFFF 22px, #FFFFFF 44px)`,
            border: `2.5px solid ${palette.accent}`,
            boxShadow: `0 10px 26px rgba(0,0,0,0.25)`,
            transformOrigin: '24px 50%',
            transform: `translateX(${barrierShakeX}px) rotate(${barrierRotateDeg}deg)`,
            zIndex: 3,
          }}
        />

        {/* Bottom Task Pill */}
        <div
          style={{
            padding: '14px 28px',
            borderRadius: 20,
            backgroundColor: isDark ? '#1B0E20' : '#FFFFFF',
            border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: palette.accent,
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Building2 size={24} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 800,
                color: isDark ? '#FFFFFF' : palette.inkLight,
              }}
            >
              {payload.taskCardTitle}
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 24,
                color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
              }}
            >
              {payload.taskCardSub}
            </span>
          </div>
        </div>
      </div>
    </StageBox>
  );
};

/* 4. INEQUALITY SPLIT (Giant ≠ + Dual Glass-Tube Pearl Reward Engines) */
const InequalitySplit: React.FC<CommonProps & { payload: InequalitySplitPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 22, stiffness: 260 } });

  const leftActive =
    payload.leftCard.revealAtSec === undefined ||
    globalSec >= payload.leftCard.revealAtSec;
  const rightActive =
    payload.rightCard.revealAtSec === undefined ||
    globalSec >= payload.rightCard.revealAtSec;

  const leftP = leftActive
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.leftCard.revealAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 20, stiffness: 280 },
      })
    : 0.25;
  const rightP = rightActive
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.rightCard.revealAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 20, stiffness: 280 },
      })
    : 0.25;

  const showBanner =
    payload.bottomBanner &&
    (payload.bottomBannerAtSec === undefined || globalSec >= payload.bottomBannerAtSec);
  const bannerP = showBanner
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.bottomBannerAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 18, stiffness: 320 },
      })
    : 0;

  const renderCard = (
    card: InequalitySplitPayload['leftCard'],
    prog: number,
    active: boolean,
    iconNode: React.ReactNode
  ) => (
    <div
      style={{
        flex: 1,
        boxSizing: 'border-box',
        padding: '32px 24px',
        borderRadius: 32,
        backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
        border: active
          ? `3px solid ${isDark ? palette.accentBright : palette.accent}`
          : `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
        boxShadow: active
          ? `0 18px 42px ${palette.accentSoft}`
          : '0 8px 22px rgba(0,0,0,0.06)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 18,
        opacity: interpolate(prog, [0, 1], [0.35, 1]),
        transform: `translateY(${interpolate(prog, [0, 1], [22, 0])}px)`,
      }}
    >
      <div
        style={{
          width: 82,
          height: 82,
          borderRadius: 24,
          backgroundColor: active ? palette.accentSoft : 'rgba(120,100,115,0.10)',
          color: isDark ? palette.accentBright : palette.accent,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {iconNode}
      </div>
      {card.tag ? (
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: '0.12em',
            color: isDark ? palette.accentBright : palette.accent,
          }}
        >
          {card.tag}
        </div>
      ) : null}
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: card.sub ? 38 : 46,
          fontWeight: 900,
          color: isDark ? '#FFFFFF' : palette.inkLight,
          lineHeight: 1.22,
        }}
      >
        {card.title}
      </div>
      {card.sub ? (
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 26,
            color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
            lineHeight: 1.35,
          }}
        >
          {card.sub}
        </div>
      ) : null}

      {/* Frosted glass tube + glossy pearl leading into reward pill */}
      <div
        style={{
          position: 'relative',
          width: 16,
          height: 68,
          borderRadius: 999,
          backgroundColor: isDark ? 'rgba(255,255,255,0.12)' : palette.accentSoft,
          overflow: 'visible',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: `${Math.round(prog * 100)}%`,
            borderRadius: 999,
            backgroundColor: palette.accent,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -7,
            top: Math.round(prog * 52) - 4,
            width: 30,
            height: 30,
            borderRadius: 999,
            background: `radial-gradient(circle at 30% 30%, #FFFFFF 0%, ${palette.accentBright} 45%, ${palette.accent} 100%)`,
            boxShadow: `0 6px 14px ${palette.accentSoft}`,
          }}
        />
      </div>

      {card.rewardPill ? (
        <div
          style={{
            padding: '14px 26px',
            borderRadius: 999,
            backgroundColor: active ? palette.accent : 'rgba(140,120,135,0.18)',
            color: '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            whiteSpace: 'nowrap',
          }}
        >
          <span>{card.rewardPill}</span>
        </div>
      ) : null}
    </div>
  );

  return (
    <StageBox portraitMode={portraitMode}>
      <EditorialHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />

      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          position: 'relative',
        }}
      >
        {renderCard(payload.leftCard, leftP, leftActive, <Trophy size={40} />)}

        {/* Center giant crisp vector ≠ badge */}
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 999,
            backgroundColor: palette.accent,
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 900,
            flexShrink: 0,
            boxShadow: `0 12px 32px ${palette.accentSoft}`,
            transform: `scale(${interpolate(enter, [0, 1], [0.5, 1])})`,
          }}
        >
          {payload.symbol === '≠' ? <NotEqualIcon size={46} color="#FFFFFF" /> : payload.symbol}
        </div>

        {renderCard(payload.rightCard, rightP, rightActive, <ShieldCheck size={40} />)}
      </div>

      {showBanner ? (
        <div
          style={{
            marginTop: 32,
            padding: '16px 38px',
            borderRadius: 999,
            backgroundColor: isDark ? palette.darkPillBg : palette.inkLight,
            color: isDark ? palette.darkPillText : '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 36,
            fontWeight: 900,
            transform: `scale(${interpolate(bannerP, [0, 1], [0.85, 1])})`,
            opacity: bannerP,
            boxShadow: '0 14px 34px rgba(0,0,0,0.22)',
          }}
        >
          {payload.bottomBanner}
        </div>
      ) : null}
    </StageBox>
  );
};

/* 5. DARK POLARITY BARS (Deep Plum #160919 Contrast Bars) */
const DarkPolarityBars: React.FC<CommonProps & { payload: DarkPolarityBarsPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const showVerdict =
    payload.verdictAtSec === undefined || globalSec >= payload.verdictAtSec;
  const vp = showVerdict
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.verdictAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 18, stiffness: 300 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      <EditorialHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />
      <div
        style={{
          width: '100%',
          padding: '38px 34px',
          borderRadius: 34,
          backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
          border: `2.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
          boxShadow: `0 22px 54px rgba(0,0,0,0.28)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
        }}
      >
        {payload.rows.map((r, i) => {
          const lf =
            r.revealAtSec !== undefined
              ? Math.max(0, Math.round((globalSec - r.revealAtSec) * fps))
              : Math.max(0, sceneFrame - i * 8);
          const p = spring({ frame: lf, fps, config: { damping: 24, stiffness: 190 } });
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 32,
                    fontWeight: 800,
                    color: isDark ? '#FFFFFF' : palette.inkLight,
                  }}
                >
                  {r.label}
                </span>
                <span
                  style={{
                    padding: '6px 18px',
                    borderRadius: 999,
                    backgroundColor: r.accentFill
                      ? palette.accent
                      : 'rgba(255,255,255,0.12)',
                    color: '#FFFFFF',
                    fontFamily: FONT_SANS,
                    fontSize: 26,
                    fontWeight: 700,
                  }}
                >
                  {r.tag}
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: isDark
                    ? 'rgba(255,255,255,0.08)'
                    : 'rgba(20,16,19,0.08)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${Math.round(r.fillPct * p)}%`,
                    height: '100%',
                    borderRadius: 18,
                    background: r.accentFill
                      ? `linear-gradient(90deg, ${palette.accent} 0%, ${palette.accentBright} 100%)`
                      : 'linear-gradient(90deg, #57445C 0%, #836A8A 100%)',
                    boxShadow: r.accentFill ? `0 0 24px ${palette.accent}` : 'none',
                  }}
                />
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 26,
                  color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                }}
              >
                {r.note}
              </div>
            </div>
          );
        })}
      </div>

      {showVerdict ? (
        <div
          style={{
            marginTop: 34,
            padding: '18px 42px',
            borderRadius: 999,
            backgroundColor: palette.accent,
            color: '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 34,
            fontWeight: 900,
            boxShadow: `0 14px 36px ${palette.accentSoft}`,
            opacity: vp,
            transform: `scale(${interpolate(vp, [0, 1], [0.8, 1])})`,
          }}
        >
          {payload.verdictPill}
        </div>
      ) : null}
    </StageBox>
  );
};

/* 6. MAGENTA INTERSTITIAL (Aaron's iconic 1.2s-2.0s Full-Screen Hot Magenta Climax Flash + Optional Circular Iris Wipe) */
const MagentaInterstitial: React.FC<
  CommonProps & { payload: MagentaInterstitialPayload }
> = ({ payload, sceneFrame, sceneDurationFrames, fps }) => {
  const slam = spring({
    frame: sceneFrame,
    fps,
    config: { damping: 18, stiffness: 360, mass: 0.6 },
  });
  const circleScale = interpolate(slam, [0, 1], [1.45, 1]);
  const textP = spring({
    frame: Math.max(0, sceneFrame - 4),
    fps,
    config: { damping: 20, stiffness: 320 },
  });

  // Optional 9-frame circular iris wipe out at the end of interstitial
  const rem = sceneDurationFrames - sceneFrame;
  const irisScale =
    payload.irisWipeOut && rem <= 9
      ? interpolate(9 - rem, [0, 9], [1, 16], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 96px',
        gap: 34,
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 24,
          letterSpacing: '0.28em',
          color: 'rgba(255,255,255,0.88)',
          fontWeight: 700,
          textTransform: 'uppercase',
          opacity: slam,
        }}
      >
        {payload.eyebrow}
      </div>

      {payload.toggleSwitch ? (
        <div
          style={{
            width: 310,
            height: 150,
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            padding: 16,
            display: 'flex',
            alignItems: 'center',
            boxShadow: '0 18px 46px rgba(0,0,0,0.22)',
            transform: `scale(${slam})`,
          }}
        >
          <div
            style={{
              width: 118,
              height: 118,
              borderRadius: 999,
              background: 'radial-gradient(circle at 32% 30%, #FF8AD6 0%, #D02A95 75%)',
              transform: `translateX(${Math.round(interpolate(textP, [0, 1], [0, 160]))}px)`,
              boxShadow: '0 8px 24px rgba(208,42,149,0.45)',
            }}
          />
        </div>
      ) : null}

      {payload.glowPillLabel ? (
        <div
          style={{
            padding: '28px 66px',
            borderRadius: 999,
            border: '5px solid rgba(255,255,255,0.92)',
            backgroundColor: 'rgba(255,255,255,0.12)',
            boxShadow: '0 0 54px rgba(255,255,255,0.34), inset 0 0 28px rgba(255,255,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${circleScale})`,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              backgroundColor: '#FFFFFF',
              boxShadow: '0 0 24px #FFFFFF',
            }}
          />
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 80,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.06em',
            }}
          >
            {payload.glowPillLabel}
          </span>
        </div>
      ) : null}

      {payload.circleLabel ? (
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: 999,
            border: '12px solid #FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_SANS,
            fontSize: 120,
            fontWeight: 900,
            color: '#FFFFFF',
            transform: `scale(${circleScale})`,
            boxShadow: '0 18px 48px rgba(0,0,0,0.18)',
          }}
        >
          {payload.circleLabel}
        </div>
      ) : null}

      <div
        style={{
          fontFamily: FONT_SONG,
          fontSize: 102,
          fontWeight: 900,
          color: '#FFFFFF',
          textAlign: 'center',
          lineHeight: 1.12,
          letterSpacing: '0.03em',
          transform: `scale(${interpolate(textP, [0, 1], [1.22, 1])})`,
          opacity: textP,
          textShadow: '0 10px 30px rgba(0,0,0,0.18)',
        }}
      >
        {payload.headline}
      </div>

      {payload.subItalic ? (
        <div
          style={{
            fontFamily: FONT_SERIF_ITALIC,
            fontStyle: 'italic',
            fontSize: 54,
            color: 'rgba(255,255,255,0.92)',
            opacity: textP,
          }}
        >
          {payload.subItalic}
        </div>
      ) : null}

      {/* Radiating 3D satellite spheres (like Aaron's Orchestrator flash) */}
      {payload.orbitOrbs ? (
        <div
          style={{
            position: 'relative',
            width: 260,
            height: 150,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 8,
          }}
        >
          <div
            style={{
              width: 92,
              height: 92,
              borderRadius: 999,
              background: 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F1DCEB 100%)',
              boxShadow: '0 14px 32px rgba(0,0,0,0.22)',
              transform: `scale(${slam})`,
            }}
          />
          {[
            [-105, -24, 34],
            [-82, 42, 26],
            [105, -20, 32],
            [86, 40, 26],
            [0, -68, 24],
          ].map(([ox, oy, sz], idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                width: sz,
                height: sz,
                borderRadius: 999,
                background: 'radial-gradient(circle at 30% 30%, #FFFFFF 0%, #EBCBE2 100%)',
                boxShadow: '0 8px 18px rgba(0,0,0,0.18)',
                transform: `translate(${ox * textP}px, ${oy * textP}px) scale(${textP})`,
              }}
            />
          ))}
        </div>
      ) : null}

      {/* 9-frame Circular Iris Wipe */}
      {irisScale > 0 ? (
        <div
          style={{
            position: 'absolute',
            width: 180,
            height: 180,
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            transform: `scale(${irisScale})`,
            zIndex: 60,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/* 7. ROUTER BRANCH (Aaron's Router Agent Switcher -> Decision Split) */
const RouterBranch: React.FC<CommonProps & { payload: RouterBranchPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const leftActive =
    payload.leftBranch.activeAtSec === undefined ||
    globalSec >= payload.leftBranch.activeAtSec;
  const rightActive =
    payload.rightBranch.activeAtSec !== undefined &&
    globalSec >= payload.rightBranch.activeAtSec;

  const leverTarget = rightActive ? 28 : leftActive ? -28 : 0;
  const leverFrame = rightActive
    ? Math.max(0, Math.round((globalSec - (payload.rightBranch.activeAtSec ?? 0)) * fps))
    : Math.max(0, Math.round((globalSec - (payload.leftBranch.activeAtSec ?? 0)) * fps));
  const leverP = spring({
    frame: leverFrame,
    fps,
    config: { damping: 18, stiffness: 260 },
  });
  const leverDeg = rightActive
    ? interpolate(leverP, [0, 1], [-28, 28])
    : interpolate(leverP, [0, 1], [0, leverTarget]);

  const showBottom =
    payload.bottomVerdict &&
    (payload.bottomVerdictAtSec === undefined ||
      globalSec >= payload.bottomVerdictAtSec);
  const bp = showBottom
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.bottomVerdictAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 18, stiffness: 300 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      <EditorialHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />

      {/* Top Input Message Pill */}
      <div
        style={{
          padding: '20px 36px',
          borderRadius: 24,
          backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
          border: `2.5px solid ${palette.accent}`,
          boxShadow: `0 12px 32px ${palette.accentSoft}`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          marginBottom: 14,
        }}
      >
        <GitBranch size={30} color={palette.accent} />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 30,
            fontWeight: 800,
            color: isDark ? '#FFFFFF' : palette.inkLight,
          }}
        >
          {payload.sourcePrompt}
        </span>
      </div>

      {/* Animated Switching Valve + Bifurcated Glass Tubes */}
      <svg width="740" height="170" viewBox="0 0 740 170" style={{ overflow: 'visible' }}>
        <path
          d="M 370 10 C 370 85, 175 65, 175 162"
          fill="none"
          stroke={leftActive && !rightActive ? palette.accent : isDark ? 'rgba(255,255,255,0.16)' : '#DDD2D8'}
          strokeWidth={leftActive && !rightActive ? '16' : '12'}
          strokeLinecap="round"
        />
        <path
          d="M 370 10 C 370 85, 565 65, 565 162"
          fill="none"
          stroke={rightActive ? palette.accent : isDark ? 'rgba(255,255,255,0.16)' : '#DDD2D8'}
          strokeWidth={rightActive ? '16' : '12'}
          strokeLinecap="round"
        />
        {/* Pivot lever */}
        <g transform={`translate(370, 22) rotate(${leverDeg})`}>
          <rect
            x="-9"
            y="0"
            width="18"
            height="68"
            rx="9"
            fill={palette.accent}
          />
          <circle cx="0" cy="0" r="15" fill="#FFFFFF" stroke={palette.accent} strokeWidth="6" />
        </g>
      </svg>

      {/* Two Destination Slot Cards */}
      <div style={{ width: '100%', display: 'flex', gap: 22 }}>
        {[
          { b: payload.leftBranch, active: leftActive && !rightActive },
          { b: payload.rightBranch, active: rightActive },
        ].map(({ b, active }, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              padding: '28px 24px',
              borderRadius: 28,
              backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
              border: active
                ? `3.5px solid ${palette.accent}`
                : `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
              boxShadow: active
                ? `0 18px 42px ${palette.accentSoft}`
                : '0 8px 20px rgba(0,0,0,0.06)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              opacity: active ? 1 : 0.62,
              transform: `scale(${active ? 1.02 : 0.97})`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 24,
                  fontWeight: 700,
                  color: palette.accent,
                }}
              >
                {b.countLabel ?? `PATH 0${idx + 1}`}
              </span>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  backgroundColor: active ? palette.accent : palette.accentSoft,
                  color: active ? '#FFFFFF' : palette.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ArrowRight size={20} />
              </div>
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 800,
                color: isDark ? '#FFFFFF' : palette.inkLight,
                lineHeight: 1.25,
              }}
            >
              {b.condition}
            </div>
            <div
              style={{
                padding: '12px 18px',
                borderRadius: 16,
                backgroundColor: active ? palette.accent : palette.accentSoft,
                color: active ? '#FFFFFF' : palette.accent,
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              {b.outcome}
            </div>
          </div>
        ))}
      </div>

      {showBottom ? (
        <div
          style={{
            marginTop: 28,
            padding: '16px 38px',
            borderRadius: 999,
            backgroundColor: isDark ? palette.darkPillBg : palette.inkLight,
            color: isDark ? palette.darkPillText : '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 900,
            opacity: bp,
            transform: `scale(${interpolate(bp, [0, 1], [0.86, 1])})`,
          }}
        >
          {payload.bottomVerdict}
        </div>
      ) : null}
    </StageBox>
  );
};

/* 8. TIMELINE TUBE (Glass Tube Sequential Pathway, e.g. 1年港硕 -> 自由职业) */
const TimelineTube: React.FC<CommonProps & { payload: TimelineTubePayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const isMinimal = !payload.steps.some(
    (st) => Boolean(st.sub && st.sub.trim()) || Boolean(st.badge && st.badge.trim())
  );
  const showCross =
    payload.crossNote &&
    (payload.crossNote.atSec === undefined || globalSec >= payload.crossNote.atSec);
  const crossP = showCross
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.crossNote?.atSec ?? 0)) * fps)),
        fps,
        config: { damping: 20, stiffness: 300 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      <EditorialHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />

      <div
        style={{
          width: isMinimal ? 'auto' : '100%',
          minWidth: isMinimal ? 640 : undefined,
          maxWidth: '100%',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        {payload.steps.map((st, idx) => {
          const lf =
            st.revealAtSec !== undefined
              ? Math.round((globalSec - st.revealAtSec) * fps)
              : sceneFrame - idx * 6;
          const visible = lf >= 0;
          const p = spring({
            frame: Math.max(0, lf),
            fps,
            config: { damping: 20, stiffness: 280 },
          });
          const isCrossed = st.status === 'crossed';
          return (
            <React.Fragment key={st.num}>
              <div
                style={{
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  gap: isMinimal ? 28 : 22,
                  padding: isMinimal ? '30px 44px' : '24px 28px',
                  borderRadius: 30,
                  backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
                  border: isCrossed
                    ? `2px dashed ${isDark ? 'rgba(255,255,255,0.22)' : '#C8BCC2'}`
                    : `3px solid ${isDark ? palette.accentBright : palette.accent}`,
                  opacity: visible ? (isCrossed ? 0.68 * p : p) : 0,
                  transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                  boxShadow: isCrossed ? 'none' : `0 14px 34px ${palette.accentSoft}`,
                }}
              >
                <div
                  style={{
                    width: isMinimal ? 72 : 64,
                    height: isMinimal ? 72 : 64,
                    borderRadius: 20,
                    backgroundColor: isCrossed ? 'rgba(140,120,130,0.18)' : palette.accent,
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_MONO,
                    fontSize: 30,
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  {isCrossed ? <X size={34} strokeWidth={3} /> : <GraduationCap size={34} />}
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: isMinimal ? 52 : st.sub ? 36 : 42,
                      fontWeight: 900,
                      color: isDark ? '#FFFFFF' : palette.inkLight,
                      textDecoration: isCrossed ? 'line-through' : 'none',
                    }}
                  >
                    {st.title}
                  </div>
                  {st.sub ? (
                    <div
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: 26,
                        color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                      }}
                    >
                      {st.sub}
                    </div>
                  ) : null}
                </div>
                {st.badge ? (
                  <div
                    style={{
                      padding: '8px 20px',
                      borderRadius: 999,
                      backgroundColor: isCrossed ? palette.danger : palette.accentSoft,
                      color: isCrossed ? '#FFFFFF' : isDark ? palette.accentBright : palette.accent,
                      fontFamily: FONT_SANS,
                      fontSize: 26,
                      fontWeight: 800,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {st.badge}
                  </div>
                ) : null}
              </div>

              {idx < payload.steps.length - 1 ? (
                <div
                  style={{
                    alignSelf: 'center',
                    width: 12,
                    height: 36,
                    borderRadius: 999,
                    background: `linear-gradient(180deg, ${palette.accent} 0%, ${palette.accentSoft} 100%)`,
                    opacity: visible ? 1 : 0,
                  }}
                />
              ) : null}
            </React.Fragment>
          );
        })}

        {showCross && payload.crossNote ? (
          <div
            style={{
              alignSelf: 'center',
              marginTop: 8,
              padding: '14px 32px',
              borderRadius: 999,
              backgroundColor: palette.accent,
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 32,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              opacity: crossP,
              transform: `scale(${interpolate(crossP, [0, 1], [0.82, 1])})`,
              boxShadow: `0 12px 30px ${palette.accentSoft}`,
            }}
          >
            <Sparkles size={24} />
            <span>{payload.crossNote.text}</span>
          </div>
        ) : null}
      </div>
    </StageBox>
  );
};

/* 9. SUMMARY CTA CARD (Aaron's Bookmark Save Checklist above Pop-Out Portrait) */
const SummaryCta: React.FC<CommonProps & { payload: SummaryCtaPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 22, stiffness: 260 } });
  const saved =
    payload.bookmarkAtSec !== undefined && globalSec >= payload.bookmarkAtSec;
  const savePop = saved
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.bookmarkAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 14, stiffness: 360 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      <div
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '32px 36px',
          borderRadius: 34,
          backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
          border: `2.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
          boxShadow: '0 20px 50px rgba(24, 12, 22, 0.10)',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
          opacity: enter,
        }}
      >
        {/* Header with interactive bookmark icon */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 14,
            borderBottom: `2px solid ${isDark ? 'rgba(255,255,255,0.10)' : '#EFE6EB'}`,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {payload.eyebrow ? (
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 24,
                  letterSpacing: '0.18em',
                  color: isDark ? palette.accentBright : palette.accent,
                  fontWeight: 700,
                }}
              >
                {payload.eyebrow}
              </span>
            ) : null}
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 42,
                fontWeight: 900,
                color: isDark ? '#FFFFFF' : palette.inkLight,
              }}
            >
              {payload.cardTitle}
            </span>
          </div>
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 18,
              backgroundColor: saved ? palette.accent : palette.accentSoft,
              color: saved ? '#FFFFFF' : isDark ? palette.accentBright : palette.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${saved ? interpolate(savePop, [0, 0.5, 1], [0.85, 1.18, 1]) : 1})`,
              boxShadow: saved ? `0 8px 22px ${palette.accentSoft}` : 'none',
            }}
          >
            <Bookmark size={32} fill={saved ? '#FFFFFF' : 'none'} />
          </div>
        </div>

        {/* Checklist rows */}
        {payload.items.map((it, idx) => {
          const lf =
            it.revealAtSec !== undefined
              ? Math.max(0, Math.round((globalSec - it.revealAtSec) * fps))
              : Math.max(0, sceneFrame - idx * 4);
          const p = spring({ frame: lf, fps, config: { damping: 22, stiffness: 300 } });
          return (
            <div
              key={it.num}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                opacity: p,
                transform: `translateX(${interpolate(p, [0, 1], [-18, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: palette.accent,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT_MONO,
                  fontSize: 26,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                {it.num}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: it.sub ? 34 : 42,
                    fontWeight: 900,
                    color: isDark ? '#FFFFFF' : palette.inkLight,
                  }}
                >
                  {it.title}
                </div>
                {it.sub ? (
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 26,
                      color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                    }}
                  >
                    {it.sub}
                  </div>
                ) : null}
              </div>
              <Check size={30} color={isDark ? palette.accentBright : palette.accent} strokeWidth={3} />
            </div>
          );
        })}

        {payload.footerLabel ? (
          <div
            style={{
              marginTop: 4,
              paddingTop: 14,
              borderTop: `2px dashed ${isDark ? 'rgba(255,255,255,0.12)' : '#E5DADF'}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 700,
                color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
              }}
            >
              {payload.footerLabel}
            </span>
            <div style={{ display: 'flex', gap: 10 }}>
              {[0, 1, 2].map((dot) => (
                <div
                  key={dot}
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    backgroundColor: saved || sceneFrame > dot * 12 ? palette.accent : palette.accentSoft,
                  }}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </StageBox>
  );
};

/* 10. DUAL GAUGES (Inspired by #10 05-08s "值不值得？你的钱 / 你的时间") */
const DualGauges: React.FC<CommonProps & { payload: DualGaugesPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  return (
    <StageBox portraitMode={portraitMode}>
      <EditorialHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />
      <div style={{ width: '100%', display: 'flex', gap: 24 }}>
        {payload.gauges.map((g, idx) => {
          const lf =
            g.animateAtSec !== undefined
              ? Math.max(0, Math.round((globalSec - g.animateAtSec) * fps))
              : Math.max(0, sceneFrame - idx * 6);
          const p = spring({ frame: lf, fps, config: { damping: 16, stiffness: 180 } });
          const angleDeg = interpolate(p * (g.targetPct / 100), [0, 1], [-82, 82]);
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                padding: '32px 22px 26px',
                borderRadius: 30,
                backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
                border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                boxShadow: '0 14px 36px rgba(20,10,18,0.08)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <svg width="260" height="150" viewBox="0 0 260 150">
                <defs>
                  <linearGradient id={`gArc${idx}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={isDark ? '#4B3A50' : '#DFD5DA'} />
                    <stop offset="55%" stopColor={palette.accentSoft} />
                    <stop offset="100%" stopColor={palette.accent} />
                  </linearGradient>
                </defs>
                <path
                  d="M 28 130 A 102 102 0 0 1 232 130"
                  fill="none"
                  stroke={`url(#gArc${idx})`}
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                <g transform={`translate(130, 130) rotate(${angleDeg})`}>
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="-86"
                    stroke={isDark ? '#FFFFFF' : palette.inkLight}
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <circle cx="0" cy="0" r="11" fill={palette.accent} />
                </g>
              </svg>
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0 12px',
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: isDark ? palette.inkDarkMuted : palette.inkLightMuted }}>
                  {g.leftLabel}
                </span>
                <span style={{ color: palette.accent }}>{g.rightLabel}</span>
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 30,
                  fontWeight: 900,
                  color: isDark ? '#FFFFFF' : palette.inkLight,
                }}
              >
                {g.title}
              </div>
            </div>
          );
        })}
      </div>
    </StageBox>
  );
};

/* 11. CAUTION BAR CHART (Inspired by #10 71-76s Bar Comparison + Angled Caution Tape Slam) */
const CautionBarChart: React.FC<CommonProps & { payload: CautionBarChartPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const showTape =
    payload.cautionTapeText &&
    (payload.cautionTapeAtSec === undefined || globalSec >= payload.cautionTapeAtSec);
  const tapeP = showTape
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.cautionTapeAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 16, stiffness: 320 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      {payload.eyebrow ? (
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            letterSpacing: '0.18em',
            color: palette.accent,
            fontWeight: 700,
            marginBottom: 14,
          }}
        >
          {payload.eyebrow}
        </div>
      ) : null}
      {payload.quoteLine ? (
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 800,
            color: isDark ? '#FFFFFF' : palette.inkLight,
            textAlign: 'center',
            marginBottom: 38,
            lineHeight: 1.4,
          }}
        >
          {payload.quoteLine}
          {payload.quoteHighlight ? (
            <span
              style={{
                backgroundColor: palette.accentSoft,
                color: palette.accent,
                padding: '4px 12px',
                borderRadius: 10,
                marginLeft: 8,
              }}
            >
              {payload.quoteHighlight}
            </span>
          ) : null}
        </div>
      ) : null}

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 540,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 64,
          borderBottom: `3px solid ${isDark ? 'rgba(255,255,255,0.22)' : palette.inkLight}`,
          paddingBottom: 0,
        }}
      >
        {payload.bars.map((b, idx) => {
          const bp = spring({
            frame: Math.max(0, sceneFrame - idx * 6),
            fps,
            config: { damping: 20, stiffness: 200 },
          });
          const hPx = Math.round((b.heightPct / 100) * 440 * bp);
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                width: 260,
              }}
            >
              {b.topBadge ? (
                <div
                  style={{
                    padding: '6px 18px',
                    borderRadius: 999,
                    backgroundColor: palette.accent,
                    color: '#FFFFFF',
                    fontFamily: FONT_SANS,
                    fontSize: 26,
                    fontWeight: 800,
                    opacity: bp,
                  }}
                >
                  {b.topBadge}
                </div>
              ) : null}
              <div
                style={{
                  width: '100%',
                  height: hPx,
                  borderTopLeftRadius: 24,
                  borderTopRightRadius: 24,
                  background: b.accent
                    ? `linear-gradient(180deg, ${palette.accentBright} 0%, ${palette.accent} 100%)`
                    : isDark
                    ? 'rgba(255,255,255,0.08)'
                    : 'rgba(255,255,255,0.72)',
                  border: b.accent
                    ? `3px solid ${palette.accent}`
                    : `2.5px dashed ${isDark ? 'rgba(255,255,255,0.24)' : '#BFAFB7'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {b.accent ? (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '28%',
                      backgroundImage:
                        'repeating-linear-gradient(-45deg, rgba(255,255,255,0.24) 0px, rgba(255,255,255,0.24) 10px, transparent 10px, transparent 22px)',
                      borderBottom: '2.5px solid rgba(255,255,255,0.55)',
                    }}
                  />
                ) : null}
                {b.placeholderText ? (
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 84,
                      fontWeight: 800,
                      color: isDark ? 'rgba(255,255,255,0.3)' : '#9C8D96',
                    }}
                  >
                    {b.placeholderText}
                  </span>
                ) : null}
              </div>
            </div>
          );
        })}

        {/* Angled Caution Tape Banner Slam */}
        {showTape && payload.cautionTapeText ? (
          <div
            style={{
              position: 'absolute',
              left: -120,
              right: -120,
              top: '44%',
              padding: '16px 0',
              backgroundColor: '#120C14',
              borderTop: `4px solid ${palette.accentBright}`,
              borderBottom: `4px solid ${palette.accentBright}`,
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: '0.12em',
              textAlign: 'center',
              whiteSpace: 'nowrap',
              transform: `rotate(-8deg) scale(${interpolate(tapeP, [0, 1], [1.35, 1])})`,
              opacity: tapeP,
              boxShadow: '0 16px 40px rgba(0,0,0,0.38)',
            }}
          >
            {`⚠ ${payload.cautionTapeText}   ⚠ ${payload.cautionTapeText}   ⚠ ${payload.cautionTapeText}`}
          </div>
        ) : null}
      </div>

      {/* X-axis Labels */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          gap: 64,
          marginTop: 18,
        }}
      >
        {payload.bars.map((b, idx) => (
          <div
            key={idx}
            style={{
              width: 260,
              textAlign: 'center',
              fontFamily: FONT_SANS,
              fontSize: 28,
              fontWeight: 800,
              color: isDark ? '#FFFFFF' : palette.inkLight,
            }}
          >
            {b.label}
          </div>
        ))}
      </div>
    </StageBox>
  );
};

/* 12. VERDICT SCORECARD (Inspired by #10 80-86s Dark Checklist + Alternating Decision Buttons) */
const VerdictScorecard: React.FC<CommonProps & { payload: VerdictScorecardPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const rightOn =
    payload.rightOption.activeAtSec !== undefined &&
    globalSec >= payload.rightOption.activeAtSec;
  const leftOn =
    !rightOn &&
    (payload.leftOption.activeAtSec === undefined ||
      globalSec >= payload.leftOption.activeAtSec);

  return (
    <StageBox portraitMode={portraitMode}>
      <EditorialHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />

      <div
        style={{
          width: '100%',
          padding: '30px 32px',
          borderRadius: 30,
          backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
          border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          marginBottom: 28,
        }}
      >
        {payload.checks.map((c, idx) => {
          const lf =
            c.revealAtSec !== undefined
              ? Math.round((globalSec - c.revealAtSec) * fps)
              : sceneFrame - idx * 6;
          const visible = lf >= 0;
          const p = spring({ frame: Math.max(0, lf), fps, config: { damping: 20, stiffness: 280 } });
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                opacity: visible ? p : 0.2,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: c.checked !== false && visible ? palette.accent : 'rgba(255,255,255,0.1)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {c.checked !== false ? <Check size={22} strokeWidth={3} /> : <span style={{ fontWeight: 800 }}>?</span>}
                </div>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 28,
                    fontWeight: 700,
                    color: isDark ? '#FFFFFF' : palette.inkLight,
                  }}
                >
                  {c.label}
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 26,
                  fontWeight: 800,
                  color: palette.accentBright,
                }}
              >
                {c.value}
              </span>
            </div>
          );
        })}
      </div>

      {/* Alternating Verdict Buttons */}
      <div style={{ width: '100%', display: 'flex', gap: 22 }}>
        {[
          { opt: payload.leftOption, active: leftOn, primary: true },
          { opt: payload.rightOption, active: rightOn, primary: false },
        ].map(({ opt, active, primary }, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              padding: '28px 20px',
              borderRadius: 26,
              backgroundColor: active
                ? primary
                  ? palette.accent
                  : '#FFFFFF'
                : isDark
                ? 'rgba(255,255,255,0.06)'
                : 'rgba(20,16,19,0.06)',
              border: `2.5px solid ${active ? (primary ? palette.accentBright : '#FFFFFF') : 'rgba(255,255,255,0.14)'}`,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              transform: `scale(${active ? 1.04 : 0.96})`,
              boxShadow: active ? `0 18px 40px ${palette.accentSoft}` : 'none',
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 24,
                letterSpacing: '0.16em',
                fontWeight: 800,
                color: active
                  ? primary
                    ? 'rgba(255,255,255,0.9)'
                    : palette.inkLightMuted
                  : palette.inkDarkMuted,
              }}
            >
              {opt.sub}
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 36,
                fontWeight: 900,
                color: active
                  ? primary
                    ? '#FFFFFF'
                    : palette.inkLight
                  : palette.inkDarkMuted,
              }}
            >
              {opt.label}
            </span>
          </div>
        ))}
      </div>
    </StageBox>
  );
};

/* 13. ESSAY REDLINE DIFF (Inspired by #12 10-12s Dark Before -> After Rewrite + = my style) */
const EssayRedlineDiff: React.FC<CommonProps & { payload: EssayRedlineDiffPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const showFormula =
    payload.formulaRight &&
    (payload.formulaAtSec === undefined || globalSec >= payload.formulaAtSec);
  const fp = showFormula
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.formulaAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 18, stiffness: 280 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      {payload.eyebrow ? (
        <div
          style={{
            alignSelf: 'flex-start',
            fontFamily: FONT_MONO,
            fontSize: 24,
            letterSpacing: '0.2em',
            color: palette.accentBright,
            fontWeight: 700,
            marginBottom: 28,
          }}
        >
          {payload.eyebrow}
        </div>
      ) : null}

      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 34 }}>
        {payload.pairs.map((pair, idx) => {
          const lf =
            pair.revealAtSec !== undefined
              ? Math.round((globalSec - pair.revealAtSec) * fps)
              : sceneFrame - idx * 8;
          const visible = lf >= 0;
          const p = spring({ frame: Math.max(0, lf), fps, config: { damping: 22, stiffness: 260 } });
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                gap: 22,
                alignItems: 'stretch',
                opacity: visible ? p : 0,
                transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 8,
                  borderRadius: 999,
                  background: `linear-gradient(180deg, rgba(216,37,155,0.28) 0%, ${palette.accentBright} 100%)`,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 24,
                    color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                    textDecoration: 'line-through',
                    opacity: 0.72,
                    lineHeight: 1.35,
                  }}
                >
                  {pair.before}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 34,
                    fontWeight: 800,
                    color: isDark ? '#FFFFFF' : palette.inkLight,
                    lineHeight: 1.3,
                  }}
                >
                  {pair.after}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showFormula ? (
        <div
          style={{
            marginTop: 42,
            width: '100%',
            paddingTop: 22,
            borderTop: `2px solid ${palette.accent}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            opacity: fp,
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 24,
              color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
            }}
          >
            {payload.formulaLeft ?? '最终呈现'}
          </span>
          <span
            style={{
              fontFamily: FONT_SERIF_ITALIC,
              fontStyle: 'italic',
              fontSize: 50,
              fontWeight: 700,
              color: palette.accentBright,
            }}
          >
            {payload.formulaRight}
          </span>
        </div>
      ) : null}
    </StageBox>
  );
};

/* 14. PARALLEL PROGRESS BOARD (Inspired by #12 25-30s Background Subagent Parallel Progress Bars) */
const ParallelProgressBoard: React.FC<
  CommonProps & { payload: ParallelProgressBoardPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const showTip =
    payload.floatingTip &&
    (payload.floatingTipAtSec === undefined || globalSec >= payload.floatingTipAtSec);
  const tipP = showTip
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.floatingTipAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 18, stiffness: 300 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      {payload.quoteHeader ? (
        <div
          style={{
            width: '100%',
            padding: '24px 30px',
            borderRadius: 24,
            backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
            border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
            marginBottom: 24,
          }}
        >
          {payload.eyebrow ? (
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 26,
                letterSpacing: '0.18em',
                color: palette.accentBright,
                marginBottom: 8,
              }}
            >
              {payload.eyebrow}
            </div>
          ) : null}
          <div
            style={{
              fontFamily: FONT_SERIF_ITALIC,
              fontStyle: 'italic',
              fontSize: 34,
              fontWeight: 700,
              color: isDark ? '#FFFFFF' : palette.inkLight,
            }}
          >
            {payload.quoteHeader}
          </div>
        </div>
      ) : null}

      <div
        style={{
          width: '100%',
          padding: '26px 28px',
          borderRadius: 30,
          backgroundColor: isDark ? 'rgba(36, 19, 40, 0.92)' : palette.cardLightBg,
          border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        {payload.tasks.map((t, idx) => {
          const spanSec = Math.max(0.8, (t.finishAtSec ?? 3.5) - idx * 0.12);
          const prog = Math.min(1, Math.max(0, (sceneFrame / fps) / spanSec));
          const eased = 1 - Math.pow(1 - prog, 2.2);
          const pct = Math.round(eased * t.targetPct);
          const done = pct >= 99;
          return (
            <div
              key={t.code}
              style={{
                padding: '16px 20px',
                borderRadius: 20,
                backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#F8F3F6',
                border: `1.5px solid ${done ? palette.accent : 'rgba(255,255,255,0.10)'}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: 8,
                      backgroundColor: palette.accentSoft,
                      color: palette.accentBright,
                      fontFamily: FONT_MONO,
                      fontSize: 26,
                      fontWeight: 800,
                    }}
                  >
                    {t.code}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 31,
                      fontWeight: 800,
                      color: isDark ? '#FFFFFF' : palette.inkLight,
                    }}
                  >
                    {t.label}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 800,
                    color: done ? palette.accentBright : palette.inkDarkMuted,
                  }}
                >
                  {done ? '✓' : `${pct}%`}
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.10)' : '#E7DCE2',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: 999,
                    backgroundColor: palette.accent,
                    boxShadow: `0 0 12px ${palette.accent}`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {showTip && payload.floatingTip ? (
        <div
          style={{
            marginTop: 22,
            padding: '12px 28px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            color: palette.inkLight,
            fontFamily: FONT_SANS,
            fontSize: 29,
            fontWeight: 800,
            boxShadow: '0 12px 30px rgba(0,0,0,0.32)',
            opacity: tipP,
            transform: `scale(${interpolate(tipP, [0, 1], [0.88, 1])})`,
          }}
        >
          {payload.floatingTip}
        </div>
      ) : null}
    </StageBox>
  );
};

/* 15. STATUS TIMELINE BARS (Inspired by #03 00-12s Multi-Row System Outage Monitor) */
const StatusTimelineBars: React.FC<
  CommonProps & { payload: StatusTimelineBarsPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const scanProg = interpolate(sceneFrame, [6, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const totalBars = 20;
  const activeCol = Math.floor(scanProg * totalBars);
  const showSummary =
    payload.summaryPill &&
    (payload.summaryAtSec === undefined || globalSec >= payload.summaryAtSec);
  const sp = showSummary
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.summaryAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 18, stiffness: 300 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      <div
        style={{
          width: '100%',
          padding: '32px 30px',
          borderRadius: 34,
          backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
          border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
          boxShadow: '0 22px 54px rgba(20, 10, 18, 0.10)',
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 26,
              letterSpacing: '0.18em',
              color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
              fontWeight: 700,
            }}
          >
            {payload.eyebrow ?? 'SYSTEM STATUS'}
          </span>
          <span
            style={{
              padding: '6px 18px',
              borderRadius: 999,
              backgroundColor: palette.accentSoft,
              color: palette.accent,
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            {`● ${payload.dateHeader ?? 'OUTAGE'}`}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, position: 'relative' }}>
          {payload.rows.map((row, rIdx) => {
            const visible = row.revealAtSec === undefined || globalSec >= row.revealAtSec;
            return (
              <div
                key={rIdx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  opacity: visible ? 1 : 0.25,
                }}
              >
                <div style={{ width: 175, flexShrink: 0 }}>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 31,
                      fontWeight: 900,
                      color: isDark ? '#FFFFFF' : palette.inkLight,
                    }}
                  >
                    {row.name}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 24,
                      color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                    }}
                  >
                    {row.sub}
                  </div>
                </div>
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    height: 82,
                  }}
                >
                  {Array.from({ length: totalBars }).map((_, bIdx) => {
                    const isOut =
                      visible &&
                      row.outageIndices.includes(bIdx) &&
                      bIdx <= activeCol;
                    return (
                      <div
                        key={bIdx}
                        style={{
                          flex: 1,
                          height: isOut ? '100%' : '82%',
                          borderRadius: 6,
                          backgroundColor: isOut
                            ? palette.accent
                            : isDark
                            ? 'rgba(255,255,255,0.12)'
                            : '#E4DCDF',
                          boxShadow: isOut ? `0 0 14px ${palette.accentSoft}` : 'none',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Vertical pink scanline */}
          <div
            style={{
              position: 'absolute',
              top: -8,
              bottom: -8,
              left: `${Math.round(23 + scanProg * 75)}%`,
              width: 4,
              borderRadius: 4,
              backgroundColor: palette.accent,
              boxShadow: `0 0 16px ${palette.accent}`,
              pointerEvents: 'none',
            }}
          />
        </div>

        {showSummary ? (
          <div
            style={{
              alignSelf: 'center',
              padding: '12px 28px',
              borderRadius: 999,
              backgroundColor: palette.inkLight,
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 31,
              fontWeight: 800,
              opacity: sp,
              transform: `scale(${interpolate(sp, [0, 1], [0.85, 1])})`,
            }}
          >
            {payload.summaryPill}
          </div>
        ) : null}
      </div>
    </StageBox>
  );
};

/* 16. POWER LADDER RANK (Inspired by #07 00-06s & 56-65s LV 1 -> LV MAX Ranked Bars) */
const PowerLadderRank: React.FC<CommonProps & { payload: PowerLadderRankPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const total = payload.items.length;
  const powerPct = Math.min(100, Math.round((payload.unlockedCount / Math.max(1, total)) * 100));
  const meterP = spring({ frame: sceneFrame, fps, config: { damping: 18, stiffness: 200 } });

  return (
    <StageBox portraitMode={portraitMode}>
      <EditorialHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />

      <div style={{ width: '100%', display: 'flex', gap: 22, alignItems: 'stretch' }}>
        {/* Left High-Striker Power Column */}
        <div
          style={{
            width: 58,
            borderRadius: 999,
            backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#FFFFFF',
            border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
            padding: 8,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          }}
        >
          <div
            style={{
              width: '100%',
              height: `${Math.round(powerPct * meterP)}%`,
              borderRadius: 999,
              background: `linear-gradient(0deg, ${palette.accent} 0%, ${palette.accentBright} 100%)`,
              boxShadow: `0 0 22px ${palette.accentSoft}`,
            }}
          />
        </div>

        {/* Right Ranked Ladder Rows (top = highest LV MAX, bottom = LV 1) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {payload.items.map((item, idx) => {
            const rankFromBottom = total - idx; // 1..total
            const isUnlocked = rankFromBottom <= payload.unlockedCount;
            const isTopLatest = rankFromBottom === payload.unlockedCount;
            const barW = Math.round(item.fillPct * meterP);
            return (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  padding: '16px 22px',
                  borderRadius: 20,
                  backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
                  border: isTopLatest
                    ? `2.5px solid ${palette.accent}`
                    : `1.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                  overflow: 'hidden',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${isUnlocked ? barW : Math.round(barW * 0.45)}%`,
                    background: isUnlocked
                      ? `linear-gradient(90deg, ${palette.accent} 0%, ${palette.accentSoft} 100%)`
                      : palette.accentSoft,
                    opacity: isUnlocked ? 0.24 : 0.14,
                  }}
                />
                <span
                  style={{
                    position: 'relative',
                    fontFamily: FONT_SANS,
                    fontSize: 32,
                    fontWeight: 800,
                    color: isDark ? '#FFFFFF' : palette.inkLight,
                    filter: isUnlocked ? 'none' : 'blur(7px)',
                    opacity: isUnlocked ? 1 : 0.55,
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    position: 'relative',
                    padding: '5px 14px',
                    borderRadius: 999,
                    backgroundColor: isTopLatest ? palette.accent : palette.accentSoft,
                    color: isTopLatest ? '#FFFFFF' : palette.accent,
                    fontFamily: FONT_MONO,
                    fontSize: 26,
                    fontWeight: 800,
                  }}
                >
                  {item.badge ?? item.level}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </StageBox>
  );
};

/* 17. GROWTH CURVE CHART (Inspired by #07 10-14s Annotated Milestone Growth Curve) */
const GrowthCurveChart: React.FC<
  CommonProps & { payload: GrowthCurveChartPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const drawP = interpolate(sceneFrame, [4, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pts = payload.points.length >= 2 ? payload.points : [10, 22, 35, 55, 78, 92];
  const W = 760;
  const H = 360;
  const coords = pts.map((val, i) => ({
    x: 40 + (i / (pts.length - 1)) * (W - 80),
    y: H - 36 - (val / 100) * (H - 80),
  }));
  const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaD = `${pathD} L ${coords[coords.length - 1].x} ${H - 36} L ${coords[0].x} ${H - 36} Z`;

  return (
    <StageBox portraitMode={portraitMode}>
      <div
        style={{
          width: '100%',
          padding: '32px 30px',
          borderRadius: 34,
          backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
          border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
          boxShadow: '0 22px 54px rgba(20, 10, 18, 0.10)',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div>
            {payload.eyebrow ? (
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 24,
                  color: palette.accent,
                  letterSpacing: '0.16em',
                  marginBottom: 4,
                }}
              >
                {payload.eyebrow}
              </div>
            ) : null}
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 30,
                fontWeight: 900,
                color: isDark ? '#FFFFFF' : palette.inkLight,
              }}
            >
              {payload.chartTitle}
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 36,
              fontWeight: 900,
              color: palette.accent,
            }}
          >
            {drawP > 0.75 ? payload.metricEnd : payload.metricStart}
          </div>
        </div>

        <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
          <defs>
            <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.accent} stopOpacity="0.34" />
              <stop offset="100%" stopColor={palette.accent} stopOpacity="0.02" />
            </linearGradient>
            <clipPath id="curveRevealClip">
              <rect x="0" y="0" width={W * drawP} height={H} />
            </clipPath>
          </defs>
          <g clipPath="url(#curveRevealClip)">
            <path d={areaD} fill="url(#curveFill)" />
            <path
              d={pathD}
              fill="none"
              stroke={palette.accent}
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          {payload.milestones.map((m, idx) => {
            const c = coords[Math.max(0, Math.min(coords.length - 1, m.pointIndex))];
            const active =
              m.revealAtSec !== undefined
                ? globalSec >= m.revealAtSec
                : drawP >= m.pointIndex / Math.max(1, coords.length - 1);
            if (!active) return null;
            return (
              <g key={idx}>
                <circle cx={c.x} cy={c.y} r="10" fill="#FFFFFF" stroke={palette.accent} strokeWidth="5" />
                <rect
                  x={Math.max(10, Math.min(W - 210, c.x - 95))}
                  y={Math.max(8, c.y - 68)}
                  width="190"
                  height="42"
                  rx="12"
                  fill={m.calloutTag ? palette.accent : '#141013'}
                />
                <text
                  x={Math.max(105, Math.min(W - 115, c.x))}
                  y={Math.max(35, c.y - 41)}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="20"
                  fontWeight="800"
                  fontFamily={FONT_SANS}
                >
                  {m.calloutTag ? `${m.calloutTag} · ${m.label}` : m.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </StageBox>
  );
};

/* 18. SPOTLIGHT TREE (Inspired by #07 27-31s Interrogation Lamp + Multi-Level Question Tree) */
const SpotlightTree: React.FC<CommonProps & { payload: SpotlightTreePayload }> = ({
  payload,
  palette,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 22, stiffness: 240 } });
  const swayDeg = Math.sin(sceneFrame * 0.05) * 2.2;

  return (
    <StageBox portraitMode={portraitMode}>
      {/* Hanging Interrogation Lamp & Cone Beam */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 10,
        }}
      >
        <div
          style={{
            transform: `rotate(${swayDeg}deg)`,
            transformOrigin: 'top center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ width: 4, height: 42, backgroundColor: 'rgba(255,255,255,0.45)' }} />
          <div
            style={{
              width: 118,
              height: 46,
              borderTopLeftRadius: 60,
              borderTopRightRadius: 60,
              backgroundColor: '#2E1F32',
              border: '2px solid rgba(255,255,255,0.28)',
            }}
          />
          <div
            style={{
              width: 680,
              height: 520,
              marginTop: -6,
              clipPath: 'polygon(42% 0%, 58% 0%, 100% 100%, 0% 100%)',
              background: `linear-gradient(180deg, rgba(255, 224, 244, 0.24) 0%, ${palette.accentSoft} 55%, rgba(22, 9, 25, 0) 100%)`,
              pointerEvents: 'none',
            }}
          />
        </div>

        {/* Question Tree overlaid inside cone beam */}
        <div
          style={{
            position: 'absolute',
            top: 120,
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            opacity: enter,
          }}
        >
          <div
            style={{
              padding: '18px 34px',
              borderRadius: 22,
              backgroundColor: '#FFFFFF',
              color: palette.inkLight,
              fontFamily: FONT_SANS,
              fontSize: 32,
              fontWeight: 900,
              boxShadow: '0 14px 36px rgba(0,0,0,0.35)',
            }}
          >
            {payload.rootQuestion}
          </div>

          <div style={{ width: '100%', display: 'flex', gap: 18 }}>
            {payload.branches.map((br, idx) => {
              const lf =
                br.revealAtSec !== undefined
                  ? Math.round((globalSec - br.revealAtSec) * fps)
                  : sceneFrame - idx * 6;
              const vis = lf >= 0;
              const p = spring({ frame: Math.max(0, lf), fps, config: { damping: 20, stiffness: 280 } });
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 14,
                    opacity: vis ? p : 0,
                    transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      borderRadius: 18,
                      backgroundColor: 'rgba(216, 37, 155, 0.24)',
                      border: `2px solid ${palette.accentBright}`,
                      color: '#FFFFFF',
                      fontFamily: FONT_SANS,
                      fontSize: 25,
                      fontWeight: 800,
                      textAlign: 'center',
                    }}
                  >
                    {br.label}
                  </div>
                  {br.children.map((ch, cIdx) => (
                    <div
                      key={cIdx}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: 16,
                        backgroundColor: 'rgba(36, 19, 40, 0.92)',
                        border: `1.5px solid ${palette.cardDarkBorder}`,
                        color: '#F6E8F1',
                        fontFamily: FONT_SANS,
                        fontSize: 26,
                        fontWeight: 600,
                        textAlign: 'center',
                      }}
                    >
                      {ch}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {payload.footerCaption ? (
            <div
              style={{
                marginTop: 12,
                fontFamily: FONT_MONO,
                fontSize: 24,
                letterSpacing: '0.2em',
                color: palette.inkDarkMuted,
              }}
            >
              {payload.footerCaption}
            </div>
          ) : null}
        </div>
      </div>
    </StageBox>
  );
};

/* 19. INTERACTIVE POLL CTA (Inspired by #03 71-74s Binary Poll + Comment Typing Box) */
const InteractivePollCta: React.FC<
  CommonProps & { payload: InteractivePollCtaPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 22, stiffness: 260 } });
  const t0 = payload.typingStartSec ?? 0;
  const elapsed = Math.max(0, globalSec - t0);
  const charsShown = Math.min(
    payload.typingDraft.length,
    Math.floor(elapsed * 14)
  );
  const typed = payload.typingDraft.slice(0, charsShown);

  return (
    <StageBox portraitMode={portraitMode}>
      <div
        style={{
          width: '100%',
          padding: '34px 36px',
          borderRadius: 34,
          backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
          border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
          boxShadow: '0 22px 54px rgba(24, 12, 22, 0.10)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          opacity: enter,
          transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 34,
            fontWeight: 900,
            color: isDark ? '#FFFFFF' : palette.inkLight,
          }}
        >
          {payload.question}
        </div>
        <div style={{ display: 'flex', gap: 18 }}>
          {[payload.optionA, payload.optionB].map((opt, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                padding: '20px 18px',
                borderRadius: 20,
                backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#FBF7F9',
                border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                textAlign: 'center',
                fontFamily: FONT_SANS,
                fontSize: 30,
                fontWeight: 800,
                color: isDark ? '#FFFFFF' : palette.inkLight,
              }}
            >
              {opt}
            </div>
          ))}
        </div>
        <div
          style={{
            padding: '18px 24px',
            borderRadius: 18,
            backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#FFFFFF',
            border: `2.5px solid ${palette.accent}`,
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 700,
            color: isDark ? '#FFFFFF' : palette.inkLight,
            minHeight: 72,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <span>{typed}</span>
          <span
            style={{
              display: 'inline-block',
              width: 3,
              height: 32,
              marginLeft: 4,
              backgroundColor: palette.accent,
              opacity: Math.floor(sceneFrame / 10) % 2 === 0 ? 1 : 0,
            }}
          />
        </div>
        {payload.footerHint ? (
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 26,
              color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
            }}
          >
            {payload.footerHint}
          </div>
        ) : null}
      </div>
    </StageBox>
  );
};

/* 20. ISOMETRIC LAYER STACK (Inspired by #13 00-04s & 51-53s 3D Stacked Diamond Architecture) */
const IsometricLayerStack: React.FC<
  CommonProps & { payload: IsometricLayerStackPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const count = payload.layers.length;
  const activeCount = payload.layers.filter(
    (l, i) =>
      l.revealAtSec !== undefined
        ? globalSec >= l.revealAtSec
        : sceneFrame >= i * 8
  ).length;
  const axisPct = Math.round((activeCount / Math.max(1, count)) * 100);

  return (
    <StageBox portraitMode={portraitMode}>
      {payload.topBadge ? (
        <div
          style={{
            padding: '10px 26px',
            borderRadius: 999,
            backgroundColor: palette.accentSoft,
            color: palette.accent,
            fontFamily: FONT_SANS,
            fontSize: 29,
            fontWeight: 800,
            marginBottom: 24,
          }}
        >
          {payload.topBadge}
        </div>
      ) : null}

      <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 28 }}>
        {/* Left vertical duration gauge */}
        {payload.timeAxisLabel ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              width: 72,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 700,
                color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
              }}
            >
              {payload.timeAxisLabel}
            </span>
            <div
              style={{
                width: 12,
                height: 460,
                borderRadius: 999,
                backgroundColor: isDark ? 'rgba(255,255,255,0.12)' : '#E5DADF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: `${axisPct}%`,
                  borderRadius: 999,
                  backgroundColor: palette.accent,
                }}
              />
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 24, color: palette.accent }}>0</span>
          </div>
        ) : null}

        {/* Center Isometric 3D Stacked Diamonds + Right Step Labels */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            height: 540,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {payload.layers.map((layer, idx) => {
            const lf =
              layer.revealAtSec !== undefined
                ? Math.round((globalSec - layer.revealAtSec) * fps)
                : sceneFrame - idx * 8;
            const unlocked = lf >= 0;
            const p = unlocked
              ? spring({ frame: lf, fps, config: { damping: 20, stiffness: 260 } })
              : 0;
            const yOffset = (count - 1 - idx) * 68 - ((count - 1) * 68) / 2;
            const isTopLatest = idx === activeCount - 1;
            return (
              <div
                key={layer.num}
                style={{
                  position: 'absolute',
                  left: 36,
                  top: 210 + yOffset,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 28,
                  zIndex: idx + 1,
                }}
              >
                <div
                  style={{
                    width: 240,
                    height: 120,
                    transform: `rotateX(56deg) rotateZ(45deg) scale(${unlocked ? interpolate(p, [0, 1], [0.88, 1]) : 0.94})`,
                    borderRadius: 20,
                    backgroundColor: unlocked
                      ? isTopLatest
                        ? isDark
                          ? '#3B1842'
                          : '#FFFFFF'
                        : isDark
                        ? '#27132D'
                        : '#FAF3F7'
                      : 'transparent',
                    border: unlocked
                      ? `3.5px solid ${isTopLatest ? palette.accent : palette.accentSoft}`
                      : `2px dashed ${isDark ? 'rgba(255,255,255,0.18)' : '#D4C5CE'}`,
                    boxShadow: isTopLatest
                      ? `0 16px 32px ${palette.accentSoft}`
                      : unlocked
                      ? '0 8px 18px rgba(0,0,0,0.08)'
                      : 'none',
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    opacity: unlocked ? p : 0.25,
                    transform: `translateX(${unlocked ? interpolate(p, [0, 1], [16, 0]) : 0}px)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 26,
                      fontWeight: 800,
                      color: palette.accent,
                    }}
                  >
                    {layer.num}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 33,
                      fontWeight: isTopLatest ? 900 : 700,
                      color: isDark ? '#FFFFFF' : palette.inkLight,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {layer.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </StageBox>
  );
};

/* 21. WINNING BAR RACE (Inspired by #14 26-30s Multi-Column Bar Race -> ★ WINNING Highlight) */
const WinningBarRace: React.FC<CommonProps & { payload: WinningBarRacePayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  const revealWin =
    payload.revealWinnerAtSec === undefined || globalSec >= payload.revealWinnerAtSec;
  const winP = revealWin
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.revealWinnerAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 16, stiffness: 280 },
      })
    : 0;

  return (
    <StageBox portraitMode={portraitMode}>
      <EditorialHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />

      <div
        style={{
          width: '100%',
          height: 520,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 18,
          padding: '0 10px',
          borderBottom: `3px solid ${isDark ? 'rgba(255,255,255,0.18)' : palette.cardLightBorder}`,
        }}
      >
        {payload.bars.map((b, idx) => {
          const rise = spring({
            frame: Math.max(0, sceneFrame - idx * 4),
            fps,
            config: { damping: 20, stiffness: 220 },
          });
          const isW = Boolean(b.isWinner) && revealWin;
          const hPx = Math.round(
            (b.heightPct / 100) * 380 * rise * (isW ? interpolate(winP, [0, 1], [0.85, 1.12]) : 1)
          );
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
              }}
            >
              {isW ? (
                <div
                  style={{
                    padding: '8px 14px',
                    borderRadius: 12,
                    backgroundColor: '#141013',
                    color: '#FFFFFF',
                    fontFamily: FONT_MONO,
                    fontSize: 26,
                    fontWeight: 900,
                    whiteSpace: 'nowrap',
                    opacity: winP,
                    transform: `scale(${interpolate(winP, [0, 1], [0.7, 1])})`,
                  }}
                >
                  {payload.winnerBadge ?? '★ WINNING'}
                </div>
              ) : null}
              <div
                style={{
                  width: '100%',
                  height: Math.max(24, hPx),
                  borderTopLeftRadius: 18,
                  borderTopRightRadius: 18,
                  background: isW
                    ? `linear-gradient(180deg, ${palette.accentBright} 0%, ${palette.accent} 100%)`
                    : isDark
                    ? 'rgba(255,255,255,0.12)'
                    : '#E2D8DE',
                  boxShadow: isW ? `0 12px 32px ${palette.accentSoft}` : 'none',
                }}
              />
            </div>
          );
        })}
      </div>

      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', gap: 18, marginTop: 14 }}>
        {payload.bars.map((b, idx) => {
          const isW = Boolean(b.isWinner) && revealWin;
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                textAlign: 'center',
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: isW ? 900 : 700,
                color: isW ? palette.accent : isDark ? palette.inkDarkMuted : palette.inkLightMuted,
              }}
            >
              {b.label}
            </div>
          );
        })}
      </div>
    </StageBox>
  );
};

/* 22. ADVISORY ROUNDTABLE (Inspired by #15 36-42s Simulated Board Roundtable + Multi-Stance Pills) */
const AdvisoryRoundtable: React.FC<
  CommonProps & { payload: AdvisoryRoundtablePayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 22, stiffness: 260 } });
  const showReport =
    payload.reportItems &&
    payload.reportItems.length > 0 &&
    (payload.reportAtSec === undefined || globalSec >= payload.reportAtSec);
  const repP = showReport
    ? spring({
        frame: Math.max(0, Math.round((globalSec - (payload.reportAtSec ?? 0)) * fps)),
        fps,
        config: { damping: 20, stiffness: 280 },
      })
    : 0;

  const positions = [
    { x: 50, y: 12 },
    { x: 86, y: 38 },
    { x: 74, y: 84 },
    { x: 26, y: 84 },
    { x: 14, y: 38 },
  ];

  return (
    <StageBox portraitMode={portraitMode}>
      {payload.eyebrow ? (
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 26,
            letterSpacing: '0.18em',
            color: palette.accent,
            fontWeight: 700,
            marginBottom: 16,
          }}
        >
          {payload.eyebrow}
        </div>
      ) : null}

      <div style={{ position: 'relative', width: '100%', height: 540 }}>
        {/* Center Oval Table */}
        <div
          style={{
            position: 'absolute',
            left: '18%',
            right: '18%',
            top: '28%',
            bottom: '28%',
            borderRadius: 999,
            background: isDark
              ? 'radial-gradient(circle, rgba(216,37,155,0.22) 0%, rgba(36,19,40,0.92) 100%)'
              : 'radial-gradient(circle, #FFFFFF 0%, #F4E4EE 100%)',
            border: `2.5px solid ${palette.accentSoft}`,
            boxShadow: `0 18px 46px ${palette.accentSoft}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${enter})`,
          }}
        >
          <div
            style={{
              padding: '16px 26px',
              borderRadius: 20,
              backgroundColor: palette.inkLight,
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 35,
              fontWeight: 900,
              textAlign: 'center',
            }}
          >
            {payload.centerQuestion}
          </div>
        </div>

        {/* Surrounding Advisor Nodes & Stance Bubbles */}
        {payload.advisors.slice(0, 5).map((adv, idx) => {
          const pos = positions[idx % positions.length];
          const lf =
            adv.revealAtSec !== undefined
              ? Math.round((globalSec - adv.revealAtSec) * fps)
              : sceneFrame - idx * 5;
          const vis = lf >= 0;
          const p = spring({ frame: Math.max(0, lf), fps, config: { damping: 20, stiffness: 280 } });
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: `translate(-50%, -50%) scale(${vis ? p : 0.7})`,
                opacity: vis ? p : 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <div
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: 999,
                  backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
                  border: `2.5px solid ${palette.cardLightBorder}`,
                  boxShadow: '0 10px 24px rgba(0,0,0,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 31,
                    fontWeight: 900,
                    color: isDark ? '#FFFFFF' : palette.inkLight,
                  }}
                >
                  {adv.role}
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 24,
                    color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                  }}
                >
                  {adv.sub}
                </span>
              </div>
              <div
                style={{
                  padding: '6px 16px',
                  borderRadius: 999,
                  backgroundColor: palette.accent,
                  color: '#FFFFFF',
                  fontFamily: FONT_SANS,
                  fontSize: 26,
                  fontWeight: 800,
                  whiteSpace: 'nowrap',
                }}
              >
                {adv.stance}
              </div>
            </div>
          );
        })}
      </div>

      {showReport && payload.reportItems ? (
        <div
          style={{
            marginTop: 18,
            width: '100%',
            padding: '22px 28px',
            borderRadius: 24,
            backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
            border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
            display: 'flex',
            justifyContent: 'space-around',
            opacity: repP,
            transform: `translateY(${interpolate(repP, [0, 1], [16, 0])}px)`,
          }}
        >
          {payload.reportItems.map((it, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Check size={22} color={palette.accent} strokeWidth={3} />
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 29,
                  fontWeight: 800,
                  color: isDark ? '#FFFFFF' : palette.inkLight,
                }}
              >
                {it}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </StageBox>
  );
};

/* 23. PUZZLE WHAT-WHY (Inspired by #04 47-53s Interlocking Priority WHAT <-> WHY Cards) */
const PuzzleWhatWhy: React.FC<CommonProps & { payload: PuzzleWhatWhyPayload }> = ({
  payload,
  palette,
  themeMode,
  portraitMode,
  sceneFrame,
  globalSec,
  fps,
}) => {
  const isDark = themeMode === 'dark';
  return (
    <StageBox portraitMode={portraitMode}>
      {payload.eyebrow ? (
        <div
          style={{
            alignSelf: 'flex-start',
            fontFamily: FONT_MONO,
            fontSize: 26,
            letterSpacing: '0.18em',
            color: palette.accentBright,
            fontWeight: 700,
            marginBottom: 14,
          }}
        >
          {payload.eyebrow}
        </div>
      ) : null}

      <div
        style={{
          width: '100%',
          display: 'flex',
          gap: 24,
          marginBottom: 14,
          padding: '0 8px',
        }}
      >
        <div
          style={{
            flex: 1,
            fontFamily: FONT_MONO,
            fontSize: 26,
            fontWeight: 800,
            color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
          }}
        >
          {payload.leftColHeader ?? '要改什么 · WHAT'}
        </div>
        <div
          style={{
            flex: 1.15,
            fontFamily: FONT_MONO,
            fontSize: 26,
            fontWeight: 800,
            color: palette.accentBright,
          }}
        >
          {payload.rightColHeader ?? '为什么重要 · WHY'}
        </div>
      </div>

      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {payload.rows.map((r, idx) => {
          const lf =
            r.revealAtSec !== undefined
              ? Math.round((globalSec - r.revealAtSec) * fps)
              : sceneFrame - idx * 7;
          const vis = lf >= 0;
          const p = spring({ frame: Math.max(0, lf), fps, config: { damping: 20, stiffness: 280 } });
          return (
            <div
              key={r.num}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 0,
                opacity: vis ? p : 0,
                transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)`,
              }}
            >
              {/* Left WHAT puzzle block */}
              <div
                style={{
                  flex: 1,
                  padding: '22px 24px',
                  borderRadius: 22,
                  backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
                  border: `2.5px solid ${palette.accent}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  position: 'relative',
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 33,
                    fontWeight: 900,
                    color: isDark ? '#FFFFFF' : palette.inkLight,
                  }}
                >
                  {`${r.num} ${r.what}`}
                </span>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    backgroundColor: palette.accent,
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_SANS,
                    fontSize: 26,
                    fontWeight: 900,
                  }}
                >
                  {r.priority}
                </span>
              </div>

              {/* Interlocking puzzle connector tab */}
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 999,
                  backgroundColor: palette.accent,
                  margin: '0 -8px',
                  zIndex: 2,
                  border: `3px solid ${isDark ? palette.darkBg : palette.lightBg}`,
                }}
              />

              {/* Right WHY puzzle block */}
              <div
                style={{
                  flex: 1.15,
                  padding: '22px 26px',
                  borderRadius: 22,
                  backgroundColor: isDark ? 'rgba(216,37,155,0.14)' : palette.accentSoft,
                  border: `2px solid ${palette.accentSoft}`,
                  fontFamily: FONT_SANS,
                  fontSize: 30,
                  fontWeight: 800,
                  color: isDark ? '#FFFFFF' : palette.inkLight,
                }}
              >
                {r.why}
              </div>
            </div>
          );
        })}
      </div>
    </StageBox>
  );
};

export const MotionSceneRenderer: React.FC<
  CommonProps & { payload: ScenePayload }
> = (props) => {
  const { payload } = props;
  switch (payload.kind) {
    case 'dual_sphere_flow':
      return <DualSphereFlow {...props} payload={payload} />;
    case 'roadmap_grid':
      return <RoadmapGrid {...props} payload={payload} />;
    case 'checkpoint_gates':
      return <CheckpointGates {...props} payload={payload} />;
    case 'inequality_split':
      return <InequalitySplit {...props} payload={payload} />;
    case 'dark_polarity_bars':
      return <DarkPolarityBars {...props} payload={payload} />;
    case 'magenta_interstitial':
      return <MagentaInterstitial {...props} payload={payload} />;
    case 'router_branch':
      return <RouterBranch {...props} payload={payload} />;
    case 'timeline_tube':
      return <TimelineTube {...props} payload={payload} />;
    case 'summary_cta':
      return <SummaryCta {...props} payload={payload} />;
    case 'dual_gauges':
      return <DualGauges {...props} payload={payload} />;
    case 'caution_bar_chart':
      return <CautionBarChart {...props} payload={payload} />;
    case 'verdict_scorecard':
      return <VerdictScorecard {...props} payload={payload} />;
    case 'essay_redline_diff':
      return <EssayRedlineDiff {...props} payload={payload} />;
    case 'parallel_progress_board':
      return <ParallelProgressBoard {...props} payload={payload} />;
    case 'status_timeline_bars':
      return <StatusTimelineBars {...props} payload={payload} />;
    case 'power_ladder_rank':
      return <PowerLadderRank {...props} payload={payload} />;
    case 'growth_curve_chart':
      return <GrowthCurveChart {...props} payload={payload} />;
    case 'spotlight_tree':
      return <SpotlightTree {...props} payload={payload} />;
    case 'interactive_poll_cta':
      return <InteractivePollCta {...props} payload={payload} />;
    case 'isometric_layer_stack':
      return <IsometricLayerStack {...props} payload={payload} />;
    case 'winning_bar_race':
      return <WinningBarRace {...props} payload={payload} />;
    case 'advisory_roundtable':
      return <AdvisoryRoundtable {...props} payload={payload} />;
    case 'puzzle_what_why':
      return <PuzzleWhatWhy {...props} payload={payload} />;
    case 'media_showcase':
      return <MediaShowcaseScene {...props} payload={payload} />;
    case 'media_collage':
      return <MediaCollageScene {...props} payload={payload} />;
    case 'annotated_prompt_card':
      return <AnnotatedPromptCardScene {...props} payload={payload} />;
    case 'funnel_tube_convergence':
      return <FunnelTubeConvergenceScene {...props} payload={payload} />;
    case 'live_sorting_leaderboard':
      return <LiveSortingLeaderboardScene {...props} payload={payload} />;
    case 'audit_switch_matrix':
      return <AuditSwitchMatrixScene {...props} payload={payload} />;
    case 'metric_sparkline_hero':
      return <MetricSparklineHeroScene {...props} payload={payload} />;
    case 'fanned_card_deck':
      return <FannedCardDeckScene {...props} payload={payload} />;
    case 'radar_scan_targets':
      return <RadarScanTargetsScene {...props} payload={payload} />;
    case 'stacked_jar_meter':
      return <StackedJarMeterScene {...props} payload={payload} />;
    case 'led_scoreboard_banner':
      return <LedScoreboardBannerScene {...props} payload={payload} />;
    case 'keyword_comment_drawer':
      return <KeywordCommentDrawerScene {...props} payload={payload} />;
    case 'document_strip_extract':
      return <DocumentStripExtractScene {...props} payload={payload} />;
    default:
      return null;
  }
};
