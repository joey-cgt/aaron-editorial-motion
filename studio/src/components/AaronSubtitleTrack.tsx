import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AaronPalette,
  CanvasThemeMode,
  PortraitMode,
  SubtitleCue,
} from '../types/aaronPlan';
import { FONT_SANS } from '../utils/fonts';

interface Props {
  cues: SubtitleCue[];
  themeMode: CanvasThemeMode;
  portraitMode: PortraitMode;
  palette: AaronPalette;
}

/**
 * Aaron's Dual-Track Tri-Polarity Single-Line Subtitle Track:
 * - When PopoutPortraitDock is visible: sits right above speaker head at Y ≈ 50.5% (top: 960px)
 * - When full-screen MG / live: sits cleanly inside XHS/Douyin bottom 25% safe zone (bottom: 456px -> Y ≈ 73%-76%)
 * - Strictly single-line, zero outer stroke, tri-polarity keyword highlight pill:
 *   * Light canvas -> solid accent pill (#D8259B) + white text
 *   * Dark canvas -> blush-white pill (#FDF7FA) + accent text (#D8259B)
 *   * Interstitial magenta -> solid dark pill (#0E0A0D) + white text
 *   * Live full -> white text w/ soft shadow + blush-white/accent pill
 */
export const AaronSubtitleTrack: React.FC<Props> = ({
  cues,
  themeMode,
  portraitMode,
  palette,
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const is34 = height <= 1500;
  const sec = frame / fps;

  const active = cues.find((c) => sec >= c.startSec && sec < c.endSec);
  if (!active) {
    return null;
  }

  const localFrame = Math.max(0, Math.round((sec - active.startSec) * fps));
  const fadeOpacity = interpolate(localFrame, [0, 3], [0.2, 1], {
    extrapolateRight: 'clamp',
  });

  const isPopout = portraitMode === 'popout_card';
  const isInterstitial = themeMode === 'interstitial';
  const isDark = themeMode === 'dark';
  const isLive = themeMode === 'live_full';

  // Highlight timing pop (4 frames snappy settle when spoken)
  const hlStart = active.highlightAtSec ?? active.startSec;
  const hlActive = Boolean(active.highlight) && !active.cleanMinimal && sec >= hlStart - 0.05;
  const hlFrame = Math.max(0, Math.round((sec - hlStart) * fps));
  const hlSpring = spring({
    frame: hlFrame,
    fps,
    config: { damping: 18, stiffness: 380, mass: 0.5 },
  });
  const hlScale = hlActive ? interpolate(hlSpring, [0, 1], [0.92, 1]) : 1;

  // Dynamic font size so <= 13 chars always fit on a single crisp line inside X: 96..984px (888px)
  const charLen = active.text.length;
  const fontSize = charLen <= 10 ? 58 : charLen <= 12 ? 52 : charLen <= 14 ? 46 : 42;

  // Tri-polarity color mapping
  let textColor = palette.inkLight;
  let pillBg = palette.accent;
  let pillText = '#FFFFFF';
  let textShadow = 'none';

  if (isDark) {
    textColor = palette.inkDark;
    pillBg = palette.darkPillBg;
    pillText = palette.darkPillText;
  } else if (isLive) {
    textColor = '#FFFFFF';
    pillBg = palette.darkPillBg;
    pillText = palette.darkPillText;
    textShadow = '0 3px 16px rgba(0, 0, 0, 0.78), 0 1px 4px rgba(0, 0, 0, 0.9)';
  } else if (isInterstitial) {
    textColor = '#FFFFFF';
    pillBg = palette.interstitialSubBg;
    pillText = '#FFFFFF';
  }

  // Position rule: center above head when pop-out card is active; bottom safe anchor otherwise
  const posStyle: React.CSSProperties = isPopout
    ? {
        position: 'absolute',
        top: is34 ? 462 : 742,
        left: is34 ? 64 : 96,
        right: is34 ? 64 : 96,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 40,
        opacity: fadeOpacity,
      }
    : {
        position: 'absolute',
        bottom: is34 ? 76 : 492, // 3:4 clean bottom margin vs 9:16 bottom 25% safe margin
        left: is34 ? 64 : 96,
        right: is34 ? 64 : 96,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 40,
        opacity: fadeOpacity,
      };

  // On full-bleed magenta interstitial, wrap entire line in dark pill just like Aaron
  if (isInterstitial) {
    return (
      <div style={posStyle}>
        <div
          style={{
            backgroundColor: palette.interstitialSubBg,
            color: '#FFFFFF',
            fontFamily: FONT_SANS,
            fontSize: Math.min(fontSize, 48),
            fontWeight: 700,
            padding: '12px 28px',
            borderRadius: 16,
            whiteSpace: 'nowrap',
            boxShadow: '0 8px 24px rgba(0,0,0,0.28)',
          }}
        >
          {active.text}
        </div>
      </div>
    );
  }

  // Split text around highlight substring
  const renderParts = () => {
    if (!active.highlight || active.cleanMinimal) {
      return <span>{active.text}</span>;
    }
    const idx = active.text.indexOf(active.highlight);
    if (idx === -1) {
      return <span>{active.text}</span>;
    }
    const before = active.text.slice(0, idx);
    const match = active.text.slice(idx, idx + active.highlight.length);
    const after = active.text.slice(idx + active.highlight.length);
    return (
      <>
        {before ? <span>{before}</span> : null}
        <span
          style={{
            display: 'inline-block',
            backgroundColor: hlActive ? pillBg : 'transparent',
            color: hlActive ? pillText : textColor,
            padding: hlActive ? '4px 16px 6px 16px' : '0 2px',
            margin: hlActive ? '0 8px' : '0',
            borderRadius: 14,
            transform: `scale(${hlScale})`,
            textShadow: 'none',
            boxShadow: hlActive
              ? isDark || isLive
                ? '0 6px 20px rgba(0,0,0,0.35)'
                : `0 6px 18px ${palette.accentSoft}`
              : 'none',
            lineHeight: 1.18,
          }}
        >
          {match}
        </span>
        {after ? <span>{after}</span> : null}
      </>
    );
  };

  return (
    <div style={posStyle}>
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize,
          fontWeight: 800,
          color: textColor,
          textShadow,
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          letterSpacing: '0.01em',
          lineHeight: 1.25,
        }}
      >
        {renderParts()}
      </div>
    </div>
  );
};
