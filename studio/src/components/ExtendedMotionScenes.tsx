import React from 'react';
import {
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {
  AlertTriangle,
  ArrowUp,
  Check,
  Database,
  FileText,
  Layers,
  Radar,
  Sparkles,
  Star,
  Terminal,
} from 'lucide-react';
import {
  AaronPalette,
  AnnotatedPromptCardPayload,
  AuditSwitchMatrixPayload,
  CanvasThemeMode,
  DocumentStripExtractPayload,
  FannedCardDeckPayload,
  FunnelTubeConvergencePayload,
  KeywordCommentDrawerPayload,
  LedScoreboardBannerPayload,
  LiveSortingLeaderboardPayload,
  MetricSparklineHeroPayload,
  PortraitMode,
  RadarScanTargetsPayload,
  StackedJarMeterPayload,
} from '../types/aaronPlan';
import { FONT_MONO, FONT_SANS, FONT_SERIF_ITALIC } from '../utils/fonts';

export interface ExtendedCommonProps {
  palette: AaronPalette;
  themeMode: CanvasThemeMode;
  portraitMode: PortraitMode;
  sceneFrame: number;
  sceneStartFrame: number;
  sceneDurationFrames: number;
  globalSec: number;
  fps: number;
}

const ExtStageBox: React.FC<{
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

const ExtHeading: React.FC<{
  eyebrow?: string;
  prefix?: string;
  italic?: string;
  palette: AaronPalette;
  isDark: boolean;
  compact?: boolean;
}> = ({ eyebrow, prefix, italic, palette, isDark, compact = false }) => {
  if (!eyebrow && !prefix && !italic) return null;
  const accentFg = isDark ? palette.accentBright : palette.accent;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        marginBottom: compact ? 16 : 26,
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
            color: accentFg,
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
            lineHeight: 1.15,
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          {prefix ? (
            <span
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                color: isDark ? palette.inkDark : palette.inkLight,
              }}
            >
              {prefix}
            </span>
          ) : null}
          {italic ? (
            <span
              style={{
                fontFamily: FONT_SERIF_ITALIC,
                fontStyle: 'italic',
                fontWeight: 700,
                color: accentFg,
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

/* #28. ANNOTATED PROMPT CARD (Live typewriter prompt w/ inline highlight + floating annotation pills) */
export const AnnotatedPromptCardScene: React.FC<
  ExtendedCommonProps & { payload: AnnotatedPromptCardPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark' || payload.variant === 'terminal';
  const isTerminal = payload.variant === 'terminal';
  const accentFg = isDark ? palette.accentBright : palette.accent;
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 22, stiffness: 260 } });
  const sent = payload.sendAtSec !== undefined && globalSec >= payload.sendAtSec;
  const sendPop = sent
    ? spring({ frame: Math.max(0, Math.round((globalSec - (payload.sendAtSec ?? 0)) * fps)), fps, config: { damping: 14, stiffness: 360 } })
    : 0;

  return (
    <ExtStageBox portraitMode={portraitMode}>
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [28, 0])}px)`,
        }}
      >
        {(payload.stepNum || payload.title || payload.eyebrow) ? (
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, paddingLeft: 6 }}>
            {payload.stepNum ? (
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 78,
                  fontWeight: 900,
                  lineHeight: 0.9,
                  color: isDark ? palette.inkDark : palette.inkLight,
                }}
              >
                {payload.stepNum}
              </span>
            ) : null}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {payload.eyebrow ? (
                <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: accentFg, letterSpacing: '0.16em' }}>
                  {payload.eyebrow}
                </span>
              ) : null}
              {payload.title ? (
                <span style={{ fontFamily: FONT_SANS, fontSize: 42, fontWeight: 900, color: isDark ? palette.inkDark : palette.inkLight }}>
                  {payload.title}
                </span>
              ) : null}
            </div>
          </div>
        ) : null}

        <div
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '34px 36px 28px 36px',
            borderRadius: 34,
            backgroundColor: isTerminal ? palette.darkBg : isDark ? palette.cardDarkBg : palette.cardLightBg,
            border: `2.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
            boxShadow: isDark ? '0 26px 60px rgba(0,0,0,0.46)' : '0 22px 54px rgba(15,23,42,0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {isTerminal ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 10, borderBottom: `1.5px solid ${palette.cardDarkBorder}` }}>
              <Terminal size={22} color={palette.accentBright} />
              <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: palette.inkDarkMuted }}>
                COMMAND / PROMPT
              </span>
            </div>
          ) : null}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            {payload.lines.map((line, idx) => {
              const startAt = line.revealAtSec ?? 0;
              const elapsedF = Math.max(0, Math.round((globalSec - startAt) * fps));
              const visible = line.revealAtSec === undefined || globalSec >= startAt;
              if (!visible) return null;
              const lp = spring({ frame: elapsedF, fps, config: { damping: 22, stiffness: 300 } });
              const hlIdx = line.highlight ? line.text.indexOf(line.highlight) : -1;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: 8,
                    opacity: lp,
                    transform: `translateY(${interpolate(lp, [0, 1], [14, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: isTerminal ? FONT_MONO : FONT_SANS,
                      fontSize: isTerminal ? 32 : 40,
                      fontWeight: 800,
                      lineHeight: 1.42,
                      color: isDark ? palette.inkDark : palette.inkLight,
                      wordBreak: 'break-word',
                    }}
                  >
                    {hlIdx >= 0 && line.highlight ? (
                      <>
                        <span>{line.text.slice(0, hlIdx)}</span>
                        <span
                          style={{
                            backgroundColor: palette.accentSoft,
                            color: isDark ? '#FFFFFF' : palette.inkLight,
                            padding: '3px 12px',
                            borderRadius: 10,
                            borderBottom: `3px solid ${palette.accent}`,
                            margin: '0 2px',
                          }}
                        >
                          {line.highlight}
                        </span>
                        <span>{line.text.slice(hlIdx + line.highlight.length)}</span>
                      </>
                    ) : (
                      <span>{line.text}</span>
                    )}
                  </div>
                  {line.annotation ? (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 22px',
                        borderRadius: 999,
                        backgroundColor: palette.accent,
                        color: '#FFFFFF',
                        fontFamily: FONT_SANS,
                        fontSize: 28,
                        fontWeight: 800,
                        boxShadow: `0 8px 20px ${palette.accentSoft}`,
                      }}
                    >
                      <span>{line.annotation}</span>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Bottom bar w/ interactive send button */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: payload.footerHint ? 'space-between' : 'flex-end',
              paddingTop: 12,
              borderTop: `1.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
            }}
          >
            {payload.footerHint ? (
              <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: isDark ? palette.inkDarkMuted : palette.inkLightMuted }}>
                {payload.footerHint}
              </span>
            ) : null}
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 999,
                backgroundColor: sent ? palette.accent : isDark ? palette.inkDark : palette.inkLight,
                color: sent ? '#FFFFFF' : isDark ? palette.darkBg : '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${sent ? interpolate(sendPop, [0, 0.5, 1], [0.85, 1.15, 1]) : 1})`,
                boxShadow: sent ? `0 8px 22px ${palette.accentSoft}` : 'none',
              }}
            >
              <ArrowUp size={28} strokeWidth={3} />
            </div>
          </div>
        </div>
      </div>
    </ExtStageBox>
  );
};

/* #29. FUNNEL TUBE CONVERGENCE (Multi-source cards flowing via Bezier tubes into central hub) */
export const FunnelTubeConvergenceScene: React.FC<
  ExtendedCommonProps & { payload: FunnelTubeConvergencePayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const sources = payload.sources.slice(0, 6);
  const count = Math.max(1, sources.length);
  const pulse = (sceneFrame % 42) / 42;
  const resultActive = payload.resultAtSec === undefined || globalSec >= payload.resultAtSec;
  const resP = resultActive
    ? spring({ frame: Math.max(0, Math.round((globalSec - (payload.resultAtSec ?? 0)) * fps)), fps, config: { damping: 18, stiffness: 300 } })
    : 0;

  return (
    <ExtStageBox portraitMode={portraitMode}>
      <ExtHeading
        eyebrow={payload.eyebrow}
        prefix={payload.titlePrefix}
        italic={payload.titleItalic}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />

      {/* Source cards row */}
      <div
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min(3, count)}, 1fr)`,
          gap: 16,
        }}
      >
        {sources.map((src, idx) => {
          const vis = src.revealAtSec === undefined || globalSec >= src.revealAtSec;
          const lf = vis ? Math.max(0, Math.round((globalSec - (src.revealAtSec ?? 0)) * fps)) : 0;
          const sp = vis ? spring({ frame: lf, fps, config: { damping: 20, stiffness: 280 } }) : 0;
          return (
            <div
              key={idx}
              style={{
                padding: '20px 18px',
                borderRadius: 22,
                backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
                border: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                boxShadow: isDark ? '0 14px 30px rgba(0,0,0,0.35)' : '0 12px 26px rgba(15,23,42,0.08)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                textAlign: 'center',
                opacity: sp,
                transform: `translateY(${interpolate(sp, [0, 1], [-18, 0])}px)`,
              }}
            >
              <span style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: isDark ? palette.inkDark : palette.inkLight }}>
                {src.label}
              </span>
              {src.badge ? (
                <span style={{ padding: '4px 14px', borderRadius: 999, backgroundColor: palette.accentSoft, color: isDark ? palette.accentBright : palette.accent, fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800 }}>
                  {src.badge}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Bezier converging glass tubes SVG */}
      <svg width="100%" height="180" viewBox="0 0 820 190" style={{ overflow: 'visible', margin: '4px 0', maxWidth: 820 }}>
        {Array.from({ length: Math.min(3, count) }).map((_, i) => {
          const cols = Math.min(3, count);
          const startX = cols === 1 ? 410 : 140 + (i * 540) / (cols - 1);
          const d = `M ${startX} 4 C ${startX} 95, 410 95, 410 182`;
          // Approximate cubic bezier point at t=pulse for glowing traveling orb
          const t = (pulse + i * 0.22) % 1;
          const mt = 1 - t;
          const bx = mt * mt * mt * startX + 3 * mt * mt * t * startX + 3 * mt * t * t * 410 + t * t * t * 410;
          const by = mt * mt * mt * 4 + 3 * mt * mt * t * 95 + 3 * mt * t * t * 95 + t * t * t * 182;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={isDark ? 'rgba(255,255,255,0.16)' : palette.cardLightBorder} strokeWidth="14" strokeLinecap="round" />
              <path d={d} fill="none" stroke={palette.accent} strokeWidth="4" strokeOpacity="0.65" strokeLinecap="round" />
              <circle cx={bx} cy={by} r="9" fill={palette.accentBright} />
            </g>
          );
        })}
      </svg>

      {/* Bottom target hub + optional result pill */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 18, maxWidth: '100%' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '20px 32px',
            borderRadius: 999,
            backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
            border: `3px solid ${palette.accent}`,
            boxShadow: `0 18px 42px ${palette.accentSoft}`,
          }}
        >
          <div style={{ width: 52, height: 52, borderRadius: 999, backgroundColor: palette.accent, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Database size={26} />
          </div>
          <span style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900, color: isDark ? palette.inkDark : palette.inkLight }}>
            {payload.targetTitle}
          </span>
        </div>

        {resultActive && payload.resultPill ? (
          <div
            style={{
              padding: '18px 30px',
              borderRadius: 999,
              backgroundColor: palette.accent,
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 34,
              fontWeight: 900,
              boxShadow: `0 14px 32px ${palette.accentSoft}`,
              transform: `scale(${interpolate(resP, [0, 1], [0.75, 1])})`,
              opacity: resP,
            }}
          >
            {payload.resultPill}
          </div>
        ) : null}
      </div>
    </ExtStageBox>
  );
};

/* #30. LIVE SORTING LEADERBOARD (Physical vertical rank swap + animated horizontal heat bars) */
export const LiveSortingLeaderboardScene: React.FC<
  ExtendedCommonProps & { payload: LiveSortingLeaderboardPayload }
> = ({ payload, palette, themeMode, portraitMode, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const sorted = globalSec >= payload.sortAtSec;
  const sortF = sorted ? Math.max(0, Math.round((globalSec - payload.sortAtSec) * fps)) : 0;
  const sortP = sorted ? spring({ frame: sortF, fps, config: { damping: 18, stiffness: 180 } }) : 0;
  const maxScore = Math.max(1, ...payload.items.map((i) => i.score));
  const rowH = 104;
  const rowGap = 18;
  const totalH = payload.items.length * (rowH + rowGap) - rowGap;

  return (
    <ExtStageBox portraitMode={portraitMode}>
      <ExtHeading
        eyebrow={payload.eyebrow}
        prefix={payload.headerTitle}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />

      <div style={{ position: 'relative', width: '100%', height: totalH }}>
        {payload.items.map((item, idx) => {
          const yFrom = item.initialOrder * (rowH + rowGap);
          const yTo = item.finalRank * (rowH + rowGap);
          const y = interpolate(sortP, [0, 1], [yFrom, yTo]);
          const isTop = item.finalRank === 0 && sorted;
          const barPct = Math.max(24, Math.round((item.score / maxScore) * 100)) * sortP;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: y,
                height: rowH,
                boxSizing: 'border-box',
                borderRadius: 24,
                backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
                border: isTop ? `3px solid ${palette.accent}` : `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 28px',
                boxShadow: isTop ? `0 16px 36px ${palette.accentSoft}` : '0 8px 20px rgba(0,0,0,0.06)',
              }}
            >
              {/* Animated heat bar fill */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${barPct}%`,
                  background: isTop
                    ? `linear-gradient(90deg, ${palette.accent} 0%, ${palette.accentBright} 100%)`
                    : palette.accentSoft,
                  opacity: isTop ? 0.92 : 0.65,
                }}
              />
              <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: 16 }}>
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 14,
                    backgroundColor: isTop ? '#FFFFFF' : palette.accent,
                    color: isTop ? palette.accent : '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_MONO,
                    fontSize: 26,
                    fontWeight: 900,
                  }}
                >
                  {sorted ? item.finalRank + 1 : '-'}
                </span>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 36,
                    fontWeight: 900,
                    color: isTop ? '#FFFFFF' : isDark ? palette.inkDark : palette.inkLight,
                  }}
                >
                  {item.label}
                </span>
              </div>
              <span
                style={{
                  position: 'relative',
                  zIndex: 2,
                  fontFamily: FONT_MONO,
                  fontSize: 32,
                  fontWeight: 900,
                  color: isTop ? '#FFFFFF' : isDark ? palette.accentBright : palette.accent,
                  ...(isTop
                    ? {
                        padding: '4px 14px',
                        borderRadius: 12,
                        backgroundColor: 'rgba(0,0,0,0.42)',
                      }
                    : {}),
                }}
              >
                {item.scoreText}
              </span>
            </div>
          );
        })}
      </div>

      {payload.sortTags && payload.sortTags.length > 0 ? (
        <div style={{ display: 'flex', gap: 16, marginTop: 28 }}>
          {payload.sortTags.map((t, i) => (
            <div
              key={i}
              style={{
                padding: '12px 26px',
                borderRadius: 999,
                backgroundColor: palette.accent,
                color: '#FFFFFF',
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 800,
                boxShadow: `0 10px 24px ${palette.accentSoft}`,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      ) : null}
    </ExtStageBox>
  );
};

/* #31. AUDIT SWITCH MATRIX (2x3 tactile rotary dials scanning & flipping pass/alert) */
export const AuditSwitchMatrixScene: React.FC<
  ExtendedCommonProps & { payload: AuditSwitchMatrixPayload }
> = ({ payload, palette, themeMode, portraitMode, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const cols = payload.cells.length <= 4 ? 2 : 3;

  return (
    <ExtStageBox portraitMode={portraitMode}>
      <ExtHeading
        eyebrow={payload.eyebrow}
        prefix={payload.headerTitle}
        palette={palette}
        isDark={isDark}
        compact={portraitMode === 'popout_card'}
      />

      <div
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '32px 28px',
          borderRadius: 34,
          backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
          border: `2.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 24,
          boxShadow: isDark ? '0 24px 60px rgba(0,0,0,0.45)' : '0 20px 48px rgba(15,23,42,0.10)',
        }}
      >
        {payload.cells.map((cell, idx) => {
          const active = cell.activateAtSec === undefined || globalSec >= cell.activateAtSec;
          const lf = active ? Math.max(0, Math.round((globalSec - (cell.activateAtSec ?? 0)) * fps)) : 0;
          const sp = active ? spring({ frame: lf, fps, config: { damping: 16, stiffness: 260 } }) : 0;
          const isAlert = cell.status === 'alert';
          const thumbX = active ? (isAlert ? interpolate(sp, [0, 1], [34, 6]) : interpolate(sp, [0, 1], [6, 62])) : 6;
          const trackBg = active
            ? isAlert
              ? palette.accent
              : palette.success
            : isDark
              ? 'rgba(255,255,255,0.14)'
              : 'rgba(15,23,42,0.12)';

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 14,
                padding: '18px 12px',
                borderRadius: 24,
                backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.025)',
                border: `1.5px solid ${active && isAlert ? palette.accent : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)'}`,
              }}
            >
              {/* Tactile 2.5D Pill Toggle Switch */}
              <div
                style={{
                  position: 'relative',
                  width: 124,
                  height: 66,
                  borderRadius: 999,
                  backgroundColor: trackBg,
                  boxShadow: active
                    ? isAlert
                      ? `0 8px 24px ${palette.accentSoft}, inset 0 2px 6px rgba(0,0,0,0.2)`
                      : '0 8px 20px rgba(16,185,129,0.28), inset 0 2px 6px rgba(0,0,0,0.14)'
                    : 'inset 0 2px 6px rgba(0,0,0,0.18)',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 6,
                    left: thumbX,
                    width: 54,
                    height: 54,
                    borderRadius: 999,
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 6px 14px rgba(0,0,0,0.22)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {active ? (
                    isAlert ? (
                      <AlertTriangle size={24} color={palette.accent} strokeWidth={2.8} />
                    ) : (
                      <Check size={26} color={palette.success} strokeWidth={3.2} />
                    )
                  ) : null}
                </div>
              </div>

              <span style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 900, color: isDark ? palette.inkDark : palette.inkLight }}>
                {cell.label}
              </span>

              <div
                style={{
                  padding: '8px 22px',
                  borderRadius: 999,
                  backgroundColor: active
                    ? isAlert
                      ? palette.accent
                      : palette.accentSoft
                    : isDark
                      ? 'rgba(255,255,255,0.08)'
                      : 'rgba(0,0,0,0.06)',
                  color: active
                    ? isAlert
                      ? '#FFFFFF'
                      : isDark
                        ? palette.inkDark
                        : palette.inkLight
                    : isDark
                      ? palette.inkDarkMuted
                      : palette.inkLightMuted,
                  fontFamily: FONT_SANS,
                  fontSize: 26,
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  opacity: active ? sp : 0.5,
                }}
              >
                <span>{cell.statusText}</span>
              </div>
            </div>
          );
        })}
      </div>
    </ExtStageBox>
  );
};

/* #32. METRIC SPARKLINE HERO (Giant rolling counter + real-time area curve) */
export const MetricSparklineHeroScene: React.FC<
  ExtendedCommonProps & { payload: MetricSparklineHeroPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, fps }) => {
  const isDark = themeMode === 'dark';
  const accentFg = isDark ? palette.accentBright : palette.accent;
  const rollP = spring({ frame: sceneFrame, fps, config: { damping: 24, stiffness: 120 } });
  const curVal = Math.round(payload.metricValue * Math.min(1, rollP));
  const formatted = curVal.toLocaleString('en-US');

  const pts = payload.curvePoints.length >= 2 ? payload.curvePoints : [10, 22, 35, 55, 78, 95];
  const W = 780;
  const H = 260;
  const revealCount = Math.max(2, Math.round(interpolate(sceneFrame, [0, 32], [2, pts.length], { extrapolateRight: 'clamp' })));
  const visiblePts = pts.slice(0, revealCount);
  const coords = visiblePts.map((v, i) => {
    const x = (i / Math.max(1, pts.length - 1)) * W;
    const y = H - 20 - (Math.max(0, Math.min(100, v)) / 100) * (H - 40);
    return [x, y] as const;
  });
  const lineD = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const lastX = coords[coords.length - 1][0];
  const areaD = `${lineD} L ${lastX.toFixed(1)} ${H} L 0 ${H} Z`;

  return (
    <ExtStageBox portraitMode={portraitMode}>
      {payload.sourceBadge || payload.sourceValue ? (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: '14px 28px',
            borderRadius: 999,
            backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
            border: `2.5px solid ${palette.accent}`,
            boxShadow: `0 12px 30px ${palette.accentSoft}`,
            marginBottom: 34,
          }}
        >
          <Star size={24} color={accentFg} fill={accentFg} />
          {payload.sourceBadge ? (
            <span style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: isDark ? palette.inkDark : palette.inkLight }}>
              {payload.sourceBadge}
            </span>
          ) : null}
          {payload.sourceValue ? (
            <span style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 900, color: accentFg }}>
              {payload.sourceValue}
            </span>
          ) : null}
        </div>
      ) : null}

      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 136,
          fontWeight: 900,
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          color: accentFg,
          marginBottom: 24,
        }}
      >
        {`${payload.metricPrefix ?? ''}${formatted}${payload.metricSuffix ?? ''}`}
      </div>

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="sparkAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.42" />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#sparkAreaGrad)" />
        <path d={lineD} fill="none" stroke={accentFg} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={coords[coords.length - 1][0]} cy={coords[coords.length - 1][1]} r="11" fill={accentFg} />
      </svg>

      {payload.caption ? (
        <div style={{ marginTop: 24, fontFamily: FONT_SANS, fontSize: 36, fontWeight: 800, color: isDark ? palette.inkDarkMuted : palette.inkLightMuted }}>
          {payload.caption}
        </div>
      ) : null}
    </ExtStageBox>
  );
};

/* #33. FANNED CARD DECK (Poker-style fanned card deck -> draws & highlights trump card) */
export const FannedCardDeckScene: React.FC<
  ExtendedCommonProps & { payload: FannedCardDeckPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const fanP = spring({ frame: sceneFrame, fps, config: { damping: 20, stiffness: 200 } });
  const picked = payload.pickAtSec !== undefined && globalSec >= payload.pickAtSec;
  const pickF = picked ? Math.max(0, Math.round((globalSec - (payload.pickAtSec ?? 0)) * fps)) : 0;
  const pickP = picked ? spring({ frame: pickF, fps, config: { damping: 18, stiffness: 240 } }) : 0;
  const cards = payload.cards.slice(0, 7);
  const mid = (cards.length - 1) / 2;
  const pickedCard = cards[Math.min(cards.length - 1, Math.max(0, payload.pickedIndex))];

  return (
    <ExtStageBox portraitMode={portraitMode}>
      {payload.deckBadge ? (
        <div
          style={{
            marginBottom: 46,
            padding: '12px 30px',
            borderRadius: 999,
            backgroundColor: palette.accent,
            color: '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 900,
            boxShadow: `0 10px 24px ${palette.accentSoft}`,
          }}
        >
          {payload.deckBadge}
        </div>
      ) : null}

      <div style={{ position: 'relative', width: '100%', height: 440, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {cards.map((c, idx) => {
          const offset = idx - mid;
          const angle = offset * 11 * fanP;
          const tx = offset * 84 * fanP;
          const ty = Math.abs(offset) * 20 * fanP;
          const isHero = idx === payload.pickedIndex;
          const fadeOthers = picked && !isHero ? interpolate(pickP, [0, 1], [1, 0.42]) : 1;
          const heroLift = picked && isHero ? interpolate(pickP, [0, 1], [0, -14]) : 0;
          const heroScale = picked && isHero ? interpolate(pickP, [0, 1], [1, 1.2]) : 1;
          const finalAngle = picked && isHero ? interpolate(pickP, [0, 1], [angle, 0]) : angle;
          const finalTx = picked && isHero ? interpolate(pickP, [0, 1], [tx, 0]) : tx;

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                width: 296,
                height: 348,
                boxSizing: 'border-box',
                padding: '28px 24px',
                borderRadius: 28,
                backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
                border: isHero ? `3.5px solid ${palette.accent}` : `2px solid ${isDark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.16)'}`,
                boxShadow: isHero ? `0 24px 50px ${palette.accentSoft}` : '0 14px 32px rgba(0,0,0,0.14)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: fadeOthers,
                zIndex: isHero && picked ? 20 : 10 - Math.abs(Math.round(offset)),
                transform: `translate(${finalTx}px, ${ty + heroLift}px) rotate(${finalAngle}deg) scale(${heroScale})`,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 32, fontWeight: 900, color: isDark ? palette.accentBright : palette.accent }}>
                {c.num}
              </span>
              <div style={{ fontFamily: FONT_SANS, fontSize: c.title.length >= 6 ? 34 : 38, fontWeight: 900, lineHeight: 1.24, color: isDark ? palette.inkDark : palette.inkLight }}>
                {c.title}
              </div>
              {c.detail ? (
                <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 700, color: isDark ? palette.inkDarkMuted : palette.inkLightMuted, lineHeight: 1.3 }}>
                  {c.detail}
                </div>
              ) : (
                <div style={{ height: 6, width: 54, borderRadius: 999, backgroundColor: palette.accentSoft }} />
              )}
            </div>
          );
        })}
      </div>

      {picked && pickedCard ? (
        <div
          style={{
            marginTop: 24,
            padding: '14px 32px',
            borderRadius: 999,
            backgroundColor: isDark ? palette.darkPillBg : palette.inkLight,
            color: isDark ? palette.darkPillText : '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 900,
            opacity: pickP,
          }}
        >
          {`${pickedCard.num} · ${pickedCard.title}`}
        </div>
      ) : null}
    </ExtStageBox>
  );
};

/* #34. RADAR SCAN TARGETS (Concentric precision radar sweeping 360° and locking target nodes) */
export const RadarScanTargetsScene: React.FC<
  ExtendedCommonProps & { payload: RadarScanTargetsPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const sweepDeg = (sceneFrame * 5.2) % 360;
  const R = 250;

  return (
    <ExtStageBox portraitMode={portraitMode}>
      <div
        style={{
          marginBottom: 28,
          padding: '12px 32px',
          borderRadius: 999,
          backgroundColor: palette.accent,
          color: '#FFFFFF',
          fontFamily: FONT_SANS,
          fontSize: 34,
          fontWeight: 900,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          boxShadow: `0 10px 26px ${palette.accentSoft}`,
        }}
      >
        <Radar size={30} />
        <span>{payload.topPill}</span>
      </div>

      <div style={{ position: 'relative', width: R * 2, height: R * 2 }}>
        <svg width={R * 2} height={R * 2} viewBox={`0 0 ${R * 2} ${R * 2}`}>
          <defs>
            <linearGradient id="radarSweepGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={palette.accent} stopOpacity="0.55" />
              <stop offset="100%" stopColor={palette.accent} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {[0.35, 0.68, 1.0].map((r, i) => (
            <circle
              key={i}
              cx={R}
              cy={R}
              r={R * r - 2}
              fill="none"
              stroke={isDark ? 'rgba(255,255,255,0.16)' : palette.cardLightBorder}
              strokeWidth="2"
            />
          ))}
          <line x1={R} y1={0} x2={R} y2={R * 2} stroke={isDark ? 'rgba(255,255,255,0.10)' : palette.cardLightBorder} strokeWidth="1.5" />
          <line x1={0} y1={R} x2={R * 2} y2={R} stroke={isDark ? 'rgba(255,255,255,0.10)' : palette.cardLightBorder} strokeWidth="1.5" />

          {/* Sweeping radar sector */}
          <g transform={`rotate(${sweepDeg} ${R} ${R})`}>
            <path
              d={`M ${R} ${R} L ${R} 4 A ${R - 4} ${R - 4} 0 0 1 ${R + (R - 4) * Math.sin(0.9)} ${R - (R - 4) * Math.cos(0.9)} Z`}
              fill="url(#radarSweepGrad)"
            />
            <line x1={R} y1={R} x2={R} y2={4} stroke={palette.accentBright} strokeWidth="3.5" />
          </g>
        </svg>

        {/* Target cards positioned in polar coordinates */}
        {payload.targets.map((tg, idx) => {
          const vis = tg.revealAtSec === undefined || globalSec >= tg.revealAtSec;
          if (!vis) return null;
          const lf = Math.max(0, Math.round((globalSec - (tg.revealAtSec ?? 0)) * fps));
          const sp = spring({ frame: lf, fps, config: { damping: 16, stiffness: 300 } });
          const rad = ((tg.angleDeg - 90) * Math.PI) / 180;
          const dist = (tg.radiusPct / 100) * (R - 36);
          const x = R + Math.cos(rad) * dist;
          const y = R + Math.sin(rad) * dist;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                transform: `translate(-50%, -50%) scale(${interpolate(sp, [0, 1], [0.4, 1])})`,
                opacity: sp,
                padding: '12px 22px',
                borderRadius: 18,
                backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
                border: `2.5px solid ${isDark ? palette.accentBright : palette.accent}`,
                boxShadow: `0 10px 24px ${palette.accentSoft}`,
                fontFamily: FONT_SANS,
                fontSize: 30,
                fontWeight: 900,
                color: isDark ? palette.inkDark : palette.inkLight,
                whiteSpace: 'nowrap',
              }}
            >
              {tg.label}
            </div>
          );
        })}
      </div>
    </ExtStageBox>
  );
};

/* #35. STACKED JAR METER (Translucent jar stacking colorful layers + cumulative rolling metric) */
export const StackedJarMeterScene: React.FC<
  ExtendedCommonProps & { payload: StackedJarMeterPayload }
> = ({ payload, palette, themeMode, portraitMode, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const accentFg = isDark ? palette.accentBright : palette.accent;
  const activeLayers = payload.layers.filter((l) => l.revealAtSec === undefined || globalSec >= l.revealAtSec);
  const sum = activeLayers.reduce((acc, l) => acc + l.value, 0);
  const maxLayers = Math.max(1, payload.layers.length);
  const layerOpacities = [0.95, 0.78, 0.62, 0.48, 0.36, 0.28];

  return (
    <ExtStageBox portraitMode={portraitMode}>
      {payload.topBanner ? (
        <div
          style={{
            marginBottom: 32,
            padding: '14px 34px',
            borderRadius: 22,
            backgroundColor: isDark ? palette.cardDarkBg : palette.cardLightBg,
            border: `2px solid ${palette.accent}`,
            fontFamily: FONT_SANS,
            fontSize: 42,
            fontWeight: 900,
            color: accentFg,
          }}
        >
          {payload.topBanner}
        </div>
      ) : null}

      <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 42 }}>
        {/* Frosted glass energy jar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 160, height: 24, borderRadius: '10px 10px 0 0', backgroundColor: palette.accent, opacity: 0.85 }} />
          <div
            style={{
              width: 300,
              height: 440,
              padding: 16,
              borderRadius: 36,
              backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.72)',
              border: `3.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
              boxShadow: `0 22px 48px rgba(0,0,0,0.22), inset 0 0 24px ${palette.accentSoft}`,
              display: 'flex',
              flexDirection: 'column-reverse',
              gap: 10,
              overflow: 'hidden',
            }}
          >
            {payload.layers.map((layer, idx) => {
              const vis = layer.revealAtSec === undefined || globalSec >= layer.revealAtSec;
              if (!vis) return null;
              const lf = Math.max(0, Math.round((globalSec - (layer.revealAtSec ?? 0)) * fps));
              const sp = spring({ frame: lf, fps, config: { damping: 16, stiffness: 240 } });
              const blockH = Math.max(54, Math.floor((390 - maxLayers * 10) / maxLayers));
              return (
                <div
                  key={idx}
                  style={{
                    height: blockH,
                    borderRadius: 16,
                    backgroundColor: palette.accent,
                    opacity: layerOpacities[idx % layerOpacities.length],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_SANS,
                    fontSize: 30,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    transform: `translateY(${interpolate(sp, [0, 1], [-180, 0])}px)`,
                  }}
                >
                  {layer.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right cumulative metric readout */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: accentFg }}>
            <Layers size={28} />
            <span style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 800 }}>TOTAL</span>
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 120, fontWeight: 900, lineHeight: 0.95, color: isDark ? palette.inkDark : palette.inkLight }}>
            {sum.toLocaleString('en-US')}
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 800, color: isDark ? palette.inkDarkMuted : palette.inkLightMuted }}>
            {payload.unitLabel}
          </div>
          {payload.summaryPill ? (
            <div style={{ marginTop: 8, padding: '12px 26px', borderRadius: 999, backgroundColor: palette.accent, color: '#FFFFFF', fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800 }}>
              {payload.summaryPill}
            </div>
          ) : null}
        </div>
      </div>
    </ExtStageBox>
  );
};

/* #36. LED SCOREBOARD BANNER (Dot-matrix LED electronic display for scores / zero-cost / CTA keyword) */
export const LedScoreboardBannerScene: React.FC<
  ExtendedCommonProps & { payload: LedScoreboardBannerPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 20, stiffness: 280 } });
  const flipped = payload.flipAtSec !== undefined && globalSec >= payload.flipAtSec;
  const displayMain =
    payload.mode === 'scoreboard'
      ? flipped
        ? payload.scoreAfter ?? '1 : 0'
        : payload.scoreBefore ?? '0 : 0'
      : payload.text;

  return (
    <ExtStageBox portraitMode={portraitMode}>
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          opacity: enter,
          transform: `scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
        }}
      >
        {payload.eyebrow ? (
          <span style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 800, letterSpacing: '0.2em', color: isDark ? palette.accentBright : palette.accent }}>
            {payload.eyebrow}
          </span>
        ) : null}

        {/* LED Dot-Matrix Panel */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            boxSizing: 'border-box',
            padding: '44px 32px',
            borderRadius: 34,
            backgroundColor: '#0E1015',
            border: `4px solid ${palette.accent}`,
            boxShadow: `0 24px 60px rgba(0,0,0,0.42), 0 0 36px ${palette.accentSoft}`,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: payload.mode === 'scoreboard' ? 'space-between' : 'center',
            gap: 18,
          }}
        >
          {/* Subtle LED pixel grid texture */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 2px, transparent 2px)',
              backgroundSize: '12px 12px',
              pointerEvents: 'none',
            }}
          />

          {payload.mode === 'scoreboard' && payload.leftLabel ? (
            <div style={{ position: 'relative', zIndex: 2, padding: '14px 24px', borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.08)', fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
              {payload.leftLabel}
            </div>
          ) : null}

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              fontFamily: FONT_MONO,
              fontSize:
                payload.mode === 'scoreboard'
                  ? 108
                  : displayMain.length > 13
                    ? 60
                    : displayMain.length > 9
                      ? 78
                      : 100,
              fontWeight: 900,
              letterSpacing: '0.06em',
              color: palette.accentBright,
              textShadow: `0 0 28px ${palette.accent}`,
              textAlign: 'center',
              lineHeight: 1.1,
            }}
          >
            {displayMain}
          </div>

          {payload.mode === 'scoreboard' && payload.rightLabel ? (
            <div style={{ position: 'relative', zIndex: 2, padding: '14px 24px', borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.08)', fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
              {payload.rightLabel}
            </div>
          ) : null}
        </div>

        {payload.subBadge ? (
          <div style={{ padding: '14px 32px', borderRadius: 999, backgroundColor: palette.accent, color: '#FFFFFF', fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800 }}>
            {payload.subBadge}
          </div>
        ) : null}
      </div>
    </ExtStageBox>
  );
};

/* #37. KEYWORD COMMENT DRAWER (Types comment keyword -> lights send -> expands resource checklist) */
export const KeywordCommentDrawerScene: React.FC<
  ExtendedCommonProps & { payload: KeywordCommentDrawerPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const typeStart = payload.typingStartSec ?? 0;
  const elapsed = Math.max(0, globalSec - typeStart);
  const charsShown = Math.min(payload.keyword.length, Math.floor(elapsed * 8));
  const typed = payload.keyword.slice(0, charsShown);
  const expanded = payload.expandAtSec !== undefined ? globalSec >= payload.expandAtSec : charsShown >= payload.keyword.length;
  const expF = expanded ? Math.max(0, Math.round((globalSec - (payload.expandAtSec ?? typeStart + 0.5)) * fps)) : 0;
  const expP = expanded ? spring({ frame: expF, fps, config: { damping: 20, stiffness: 260 } }) : 0;
  const cursorOn = Math.floor(sceneFrame / 10) % 2 === 0;

  return (
    <ExtStageBox portraitMode={portraitMode}>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        {/* Top trigger keyword pill */}
        <div
          style={{
            padding: '12px 30px',
            borderRadius: 999,
            backgroundColor: palette.accent,
            color: '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: 30,
            fontWeight: 900,
            boxShadow: `0 10px 24px ${palette.accentSoft}`,
          }}
        >
          {payload.triggerPill}
        </div>

        {/* Interactive comment input bar */}
        <div
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '18px 20px 18px 32px',
            borderRadius: 999,
            backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
            border: `2.5px solid ${expanded ? palette.accent : isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
            boxShadow: '0 14px 34px rgba(0,0,0,0.10)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900, color: isDark ? palette.inkDark : palette.inkLight }}>
            {typed || '添加评论...'}
            {!expanded && cursorOn ? <span style={{ color: palette.accent }}>|</span> : null}
          </span>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 999,
              backgroundColor: expanded ? palette.accent : isDark ? 'rgba(255,255,255,0.14)' : palette.inkLight,
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowUp size={30} strokeWidth={3} />
          </div>
        </div>

        {/* Auto-expanding resource preview drawer */}
        {expanded ? (
          <div
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '28px 34px',
              borderRadius: 30,
              backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
              border: `2.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
              boxShadow: '0 20px 48px rgba(0,0,0,0.12)',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              opacity: expP,
              transform: `translateY(${interpolate(expP, [0, 1], [-20, 0])}px) scale(${interpolate(expP, [0, 1], [0.95, 1])})`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12, borderBottom: `1.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}` }}>
              <Sparkles size={28} color={isDark ? palette.accentBright : palette.accent} />
              <span style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 900, color: isDark ? palette.inkDark : palette.inkLight }}>
                {payload.cardTitle}
              </span>
            </div>
            {payload.resources.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: isDark ? palette.accentBright : palette.accent }}>
                  {r.num}
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: isDark ? palette.inkDark : palette.inkLight }}>
                  {r.label}
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </ExtStageBox>
  );
};

/* #38. DOCUMENT STRIP EXTRACT (Structured key-value extraction card from messy pages/docs) */
export const DocumentStripExtractScene: React.FC<
  ExtendedCommonProps & { payload: DocumentStripExtractPayload }
> = ({ payload, palette, themeMode, portraitMode, sceneFrame, globalSec, fps }) => {
  const isDark = themeMode === 'dark';
  const accentFg = isDark ? palette.accentBright : palette.accent;
  const enter = spring({ frame: sceneFrame, fps, config: { damping: 22, stiffness: 260 } });

  return (
    <ExtStageBox portraitMode={portraitMode}>
      <div
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '32px 34px',
          borderRadius: 34,
          backgroundColor: isDark ? palette.cardDarkBg : '#FFFFFF',
          border: `2.5px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
          boxShadow: isDark ? '0 24px 60px rgba(0,0,0,0.45)' : '0 22px 54px rgba(15,23,42,0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 14, borderBottom: `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}` }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: palette.accentSoft, color: accentFg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={26} />
          </div>
          <span style={{ fontFamily: FONT_SANS, fontSize: 42, fontWeight: 900, color: isDark ? palette.inkDark : palette.inkLight }}>
            {payload.cardTitle}
          </span>
        </div>

        {payload.rows.map((row, idx) => {
          const vis = row.revealAtSec === undefined || globalSec >= row.revealAtSec;
          if (!vis) return null;
          const lf = Math.max(0, Math.round((globalSec - (row.revealAtSec ?? 0)) * fps));
          const sp = spring({ frame: lf, fps, config: { damping: 20, stiffness: 280 } });
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                opacity: sp,
                transform: `translateX(${interpolate(sp, [0, 1], [-24, 0])}px)`,
              }}
            >
              <span
                style={{
                  minWidth: 132,
                  fontFamily: FONT_SANS,
                  fontSize: 32,
                  fontWeight: 900,
                  color: accentFg,
                  textAlign: 'right',
                }}
              >
                {row.field}
              </span>
              <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                {row.values.map((val, vi) => (
                  <span
                    key={vi}
                    style={{
                      padding: '12px 22px',
                      borderRadius: 18,
                      backgroundColor: row.highlight ? palette.accent : isDark ? palette.darkBg : palette.lightBg,
                      border: row.highlight ? 'none' : `2px solid ${isDark ? palette.cardDarkBorder : palette.cardLightBorder}`,
                      color: row.highlight ? '#FFFFFF' : isDark ? palette.inkDark : palette.inkLight,
                      fontFamily: FONT_SANS,
                      fontSize: row.highlight ? 36 : 32,
                      fontWeight: 800,
                    }}
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </ExtStageBox>
  );
};
