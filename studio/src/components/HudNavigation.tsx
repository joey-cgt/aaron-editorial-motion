import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Check } from 'lucide-react';
import { AaronPalette, CanvasThemeMode, HudConfig } from '../types/aaronPlan';
import { FONT_MONO, FONT_SANS } from '../utils/fonts';

interface Props {
  hud: HudConfig;
  themeMode: CanvasThemeMode;
  palette: AaronPalette;
  activeStep?: number;
  completedSteps?: number[];
  hidden?: boolean;
}

export const HudNavigation: React.FC<Props> = ({
  hud,
  themeMode,
  palette,
  activeStep = -1,
  completedSteps = [],
  hidden = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const is34 = height <= 1500;

  if (hidden || hud.mode === 'none' || themeMode === 'interstitial' || themeMode === 'live_full') {
    return null;
  }

  const isDark = themeMode === 'dark';
  const entry = spring({ frame, fps, config: { damping: 24, stiffness: 260 } });

  if (hud.mode === 'top_steps') {
    return (
      <div
        style={{
          position: 'absolute',
          top: is34 ? 46 : 162,
          left: is34 ? 72 : 96,
          right: is34 ? 72 : 96,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          zIndex: 30,
          opacity: entry,
        }}
      >
        {hud.eyebrow ? (
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              letterSpacing: '0.20em',
              textTransform: 'uppercase',
              color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
              fontWeight: 700,
            }}
          >
            {hud.eyebrow}
          </div>
        ) : null}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'nowrap',
            width: '100%',
          }}
        >
          {/* Optional #14 live circular stopwatch badge */}
          {hud.stopwatchTotalSec ? (() => {
            const elapsed = Math.max(
              0,
              Math.min(
                hud.stopwatchTotalSec,
                frame / fps - (hud.stopwatchStartSec ?? 0)
              )
            );
            const secsInt = Math.floor(elapsed);
            const done = elapsed >= hud.stopwatchTotalSec;
            return (
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  backgroundColor: done ? palette.accent : isDark ? palette.cardDarkBg : '#FFFFFF',
                  border: `3px solid ${palette.accent}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: `0 6px 18px ${palette.accentSoft}`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 900,
                    color: done ? '#FFFFFF' : palette.accent,
                    lineHeight: 1,
                  }}
                >
                  {done ? `${hud.stopwatchTotalSec}s` : `0:${String(secsInt).padStart(2, '0')}`}
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 10,
                    color: done ? 'rgba(255,255,255,0.85)' : isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                  }}
                >
                  {done ? 'DONE ✓' : 'TIMER'}
                </span>
              </div>
            );
          })() : null}
          {hud.steps.map((st, idx) => {
            const isActive = idx === activeStep;
            const isDone = completedSteps.includes(idx);
            const pillBg = isDone
              ? palette.accent
              : isActive
              ? isDark
                ? palette.accentSoft
                : palette.cardLightBg
              : isDark
              ? 'rgba(255,255,255,0.06)'
              : 'rgba(255,255,255,0.58)';
            const borderCol = isDone || isActive
              ? palette.accent
              : isDark
              ? 'rgba(255,255,255,0.14)'
              : palette.cardLightBorder;
            const textCol = isDone
              ? '#FFFFFF'
              : isActive
              ? isDark
                ? '#FFFFFF'
                : palette.inkLight
              : isDark
              ? palette.inkDarkMuted
              : palette.inkLightMuted;

            return (
              <div
                key={st.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 18px',
                  borderRadius: 999,
                  backgroundColor: pillBg,
                  border: `2px solid ${borderCol}`,
                  boxShadow: isActive
                    ? `0 6px 20px ${palette.accentSoft}`
                    : 'none',
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 999,
                    backgroundColor: isDone
                      ? 'rgba(255,255,255,0.24)'
                      : isActive
                      ? palette.accent
                      : isDark
                      ? 'rgba(255,255,255,0.14)'
                      : 'rgba(20,16,19,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isDone || isActive ? '#FFFFFF' : textCol,
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 700,
                  }}
                >
                  {isDone ? <Check size={15} strokeWidth={3} /> : st.num}
                </div>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 22,
                    fontWeight: isActive || isDone ? 700 : 500,
                    color: textCol,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {st.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (hud.mode === 'right_tabs') {
    const clampedIdx = Math.max(0, Math.min(hud.steps.length - 1, activeStep < 0 ? 0 : activeStep));
    return (
      <>
        {/* Magazine top issue header */}
        {hud.eyebrow ? (
          <div
            style={{
              position: 'absolute',
              top: 162,
              left: 96,
              right: 96,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 12,
              borderBottom: `1.5px solid ${isDark ? 'rgba(255,255,255,0.14)' : palette.cardLightBorder}`,
              zIndex: 30,
              opacity: entry,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                letterSpacing: '0.18em',
                color: palette.accent,
                fontWeight: 700,
              }}
            >
              {hud.eyebrow}
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                letterSpacing: '0.14em',
                color: isDark ? palette.inkDarkMuted : palette.inkLightMuted,
                fontWeight: 700,
              }}
            >
              {hud.pageLabel ?? `P. 0${clampedIdx + 1}`}
            </span>
          </div>
        ) : null}

        {/* Right-edge magazine bookmark tabs */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 410,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            zIndex: 32,
          }}
        >
          {hud.steps.map((st, idx) => {
            const isCurr = idx === clampedIdx;
            return (
              <div
                key={st.id}
                style={{
                  width: isCurr ? 74 : 52,
                  height: 62,
                  borderTopLeftRadius: 16,
                  borderBottomLeftRadius: 16,
                  backgroundColor: isCurr
                    ? palette.accent
                    : isDark
                    ? 'rgba(255,255,255,0.10)'
                    : 'rgba(255,255,255,0.72)',
                  border: `1.5px solid ${isCurr ? palette.accent : isDark ? 'rgba(255,255,255,0.14)' : palette.cardLightBorder}`,
                  borderRight: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 800,
                  color: isCurr
                    ? '#FFFFFF'
                    : isDark
                    ? palette.inkDarkMuted
                    : palette.inkLightMuted,
                  boxShadow: isCurr ? `0 8px 22px ${palette.accentSoft}` : 'none',
                }}
              >
                {st.num.padStart(2, '0')}
              </div>
            );
          })}
        </div>
      </>
    );
  }

  // Left vertical rail (Aaron's 01..0N glass rail)
  const count = Math.max(1, hud.steps.length);
  const clampedActive = Math.max(0, Math.min(count - 1, activeStep < 0 ? 0 : activeStep));
  const railHeight = 760;
  const beadY = count === 1 ? 0 : (clampedActive / (count - 1)) * railHeight;

  return (
    <div
      style={{
        position: 'absolute',
        left: 42,
        top: 320,
        height: railHeight + 36,
        width: 56,
        zIndex: 30,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 14,
          height: railHeight,
          borderRadius: 999,
          backgroundColor: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.75)',
          border: `1.5px solid ${isDark ? 'rgba(255,255,255,0.14)' : palette.cardLightBorder}`,
        }}
      >
        {/* Filled progress */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: beadY,
            borderRadius: 999,
            background: `linear-gradient(180deg, ${palette.accentSoft}, ${palette.accent})`,
          }}
        />
        {/* 3D glossy magenta pearl */}
        <div
          style={{
            position: 'absolute',
            left: -9,
            top: beadY - 15,
            width: 30,
            height: 30,
            borderRadius: 999,
            background: `radial-gradient(circle at 32% 30%, #FFADE2 0%, ${palette.accent} 52%, #7D0F57 100%)`,
            boxShadow: `0 6px 16px ${palette.accentSoft}`,
          }}
        />
        {hud.steps.map((st, idx) => {
          const y = count === 1 ? 0 : (idx / (count - 1)) * railHeight;
          const isCurr = idx === clampedActive;
          return (
            <div
              key={st.id}
              style={{
                position: 'absolute',
                left: 24,
                top: y - 11,
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: isCurr
                  ? palette.accent
                  : isDark
                  ? palette.inkDarkMuted
                  : palette.inkLightMuted,
              }}
            >
              {st.num}
            </div>
          );
        })}
      </div>
    </div>
  );
};
