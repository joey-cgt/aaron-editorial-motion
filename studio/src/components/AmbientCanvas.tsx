import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { AaronPalette, CanvasThemeMode } from '../types/aaronPlan';

interface Props {
  mode: CanvasThemeMode;
  palette: AaronPalette;
}

const PARTICLES = [
  { x: 11, y: 18, size: 11, hollow: true, speed: 0.22, phase: 0 },
  { x: 86, y: 24, size: 9, hollow: false, speed: 0.18, phase: 1.4 },
  { x: 22, y: 42, size: 10, hollow: false, speed: 0.16, phase: 2.3 },
  { x: 78, y: 52, size: 13, hollow: true, speed: 0.24, phase: 0.8 },
  { x: 14, y: 68, size: 8, hollow: false, speed: 0.2, phase: 3.1 },
  { x: 89, y: 74, size: 11, hollow: true, speed: 0.17, phase: 4.0 },
  { x: 31, y: 86, size: 9, hollow: true, speed: 0.19, phase: 5.2 },
  { x: 68, y: 14, size: 8, hollow: false, speed: 0.21, phase: 2.7 },
  { x: 52, y: 92, size: 10, hollow: false, speed: 0.15, phase: 1.1 },
];

export const AmbientCanvas: React.FC<Props> = ({ mode, palette }) => {
  const frame = useCurrentFrame();

  if (mode === 'live_full') {
    return null;
  }

  if (mode === 'interstitial') {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 44%, ${palette.interstitialCenter} 0%, ${palette.interstitialBg} 78%)`,
        }}
      />
    );
  }

  const isDark = mode === 'dark';
  const baseBg = isDark ? palette.darkBg : palette.lightBg;
  const glow = isDark ? palette.darkGlow : palette.lightGlow;
  const dotColor = isDark ? palette.dotDark : palette.dotLight;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: baseBg,
        overflow: 'hidden',
      }}
    >
      {/* Subtle 32px (@1080p) editorial micro-dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${dotColor} 2px, transparent 2px)`,
          backgroundSize: '34px 34px',
        }}
      />

      {/* Soft studio radial bloom behind central content */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 68% 48% at 50% 42%, ${glow} 0%, transparent 74%)`,
        }}
      />

      {/* Ambient slowly drifting hollow & filled micro-squares */}
      {PARTICLES.map((p, i) => {
        const driftY = ((p.y - (frame * p.speed * 0.14 + p.phase * 7)) % 106 + 106) % 106 - 3;
        const driftX = p.x + Math.sin(frame * 0.015 + p.phase) * 1.1;
        const opacity = isDark ? 0.34 : 0.42;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${driftX}%`,
              top: `${driftY}%`,
              width: p.size,
              height: p.size,
              borderRadius: 2,
              backgroundColor: p.hollow ? 'transparent' : palette.particleColor,
              border: p.hollow ? `1.8px solid ${palette.particleColor}` : 'none',
              opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
