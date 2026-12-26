import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AaronEditorialPlan } from '../types/aaronPlan';
import { resolveAaronPalette } from '../styles/palettes';
import { useAaronFonts } from '../utils/fonts';
import { AmbientCanvas } from '../components/AmbientCanvas';
import { HudNavigation } from '../components/HudNavigation';
import { PopoutPortraitDock } from '../components/PopoutPortraitDock';
import { LiveDepthScene } from '../components/LiveDepthScene';
import { AaronSubtitleTrack } from '../components/AaronSubtitleTrack';
import { MotionSceneRenderer } from '../components/MotionScenes';
import { SfxTrack } from '../components/SfxTrack';

export const AaronEditorialComposition: React.FC<AaronEditorialPlan> = (plan) => {
  useAaronFonts();
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const sec = frame / fps;

  const palette = resolveAaronPalette(plan.paletteId, plan.paletteOverride);
  const totalFrames = Math.max(1, Math.round(plan.durationSec * fps));

  const sceneIdx = Math.max(
    0,
    plan.scenes.findIndex((s) => sec >= s.startSec && sec < s.endSec)
  );
  const currentScene =
    plan.scenes[sceneIdx] ?? plan.scenes[plan.scenes.length - 1];
  const prevScene = sceneIdx > 0 ? plan.scenes[sceneIdx - 1] : undefined;
  const nextScene =
    sceneIdx + 1 < plan.scenes.length ? plan.scenes[sceneIdx + 1] : undefined;

  const sceneStartFrame = Math.round(currentScene.startSec * fps);
  const sceneEndFrame = Math.round(currentScene.endSec * fps);
  const sceneFrame = Math.max(0, frame - sceneStartFrame);
  const sceneDurationFrames = Math.max(1, sceneEndFrame - sceneStartFrame);
  const sceneRemainingFrames = Math.max(0, sceneEndFrame - frame);

  // Scene entrance transition transform (clean slide_left / zoom_in / fade / cut)
  let sceneStyle: React.CSSProperties = {};
  if (currentScene.transitionIn === 'slide_left') {
    const p = spring({ frame: sceneFrame, fps, config: { damping: 24, stiffness: 260 } });
    sceneStyle = { transform: `translateX(${interpolate(p, [0, 1], [140, 0])}px)`, opacity: p };
  } else if (currentScene.transitionIn === 'zoom_in') {
    const p = spring({ frame: sceneFrame, fps, config: { damping: 24, stiffness: 260 } });
    sceneStyle = { transform: `scale(${interpolate(p, [0, 1], [0.92, 1])})`, opacity: p };
  } else if (currentScene.transitionIn === 'fade') {
    const op = interpolate(sceneFrame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });
    sceneStyle = { opacity: op };
  }

  const isLiveFull =
    currentScene.themeMode === 'live_full' ||
    currentScene.portraitMode === 'live_depth' ||
    currentScene.portraitMode === 'live_clean';

  return (
    <AbsoluteFill style={{ backgroundColor: palette.lightBg, overflow: 'hidden' }}>
      {/* Unique single global audio track (prevents echo/clipping across layers) */}
      <Sequence from={0} durationInFrames={totalFrames}>
        <Audio src={staticFile(plan.video.src)} volume={plan.video.volume ?? 1.0} />
      </Sequence>

      {/* Curated UI micro-SFX track */}
      <SfxTrack cues={plan.sfxCues} />

      {/* Background: Either LiveDepthScene (full-screen talking head) OR AmbientCanvas (Light / Dark / Magenta) */}
      {isLiveFull ? (
        <LiveDepthScene
          videoSrc={plan.video.src}
          matteSrc={plan.video.matteSrc}
          palette={palette}
          sceneFrame={sceneFrame}
          globalSec={sec}
          payload={
            currentScene.payload.kind === 'live_depth'
              ? currentScene.payload
              : undefined
          }
          crop={plan.video.crop}
          isCleanClose={currentScene.portraitMode === 'live_clean'}
        />
      ) : (
        <>
          <AmbientCanvas mode={currentScene.themeMode} palette={palette} />
          <AbsoluteFill style={sceneStyle}>
            <MotionSceneRenderer
              payload={currentScene.payload}
              palette={palette}
              themeMode={currentScene.themeMode}
              portraitMode={currentScene.portraitMode}
              sceneFrame={sceneFrame}
              sceneStartFrame={sceneStartFrame}
              sceneDurationFrames={sceneDurationFrames}
              globalSec={sec}
              fps={fps}
            />
          </AbsoluteFill>
        </>
      )}

      {/* Persistent Macro-Progress HUD */}
      <HudNavigation
        hud={plan.hud}
        themeMode={currentScene.themeMode}
        palette={palette}
        activeStep={currentScene.hudActiveStep}
        completedSteps={currentScene.hudCompletedSteps}
        hidden={currentScene.hideHud}
      />

      {/* Signature 3D Pop-Out Portrait Card (only mounted when active) */}
      <PopoutPortraitDock
        videoSrc={plan.video.src}
        matteSrc={plan.video.matteSrc}
        palette={palette}
        visible={currentScene.portraitMode === 'popout_card'}
        sceneFrame={sceneFrame}
        sceneRemainingFrames={sceneRemainingFrames}
        prevWasPopout={prevScene?.portraitMode === 'popout_card'}
        nextIsPopout={nextScene?.portraitMode === 'popout_card'}
        crop={plan.video.crop}
      />

      {/* Optional Geometric Radial Sunburst Shutter Wipe Transition (#12) */}
      {currentScene.transitionIn === 'sunburst_wipe' && sceneFrame < 12 ? (() => {
        const p = interpolate(sceneFrame, [0, 11], [0, 1], { extrapolateRight: 'clamp' });
        const blades = 10;
        const cx = width / 2;
        const cy = height / 2;
        const maxR = Math.hypot(width, height);
        const bladeHalfSpan = ((1 - p) * (Math.PI / blades)) * 0.96;
        const spinOffset = p * 0.35;
        return (
          <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 55 }}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
              {Array.from({ length: blades }).map((_, bi) => {
                const centerAngle = (bi * 2 * Math.PI) / blades + spinOffset;
                const a1 = centerAngle - bladeHalfSpan;
                const a2 = centerAngle + bladeHalfSpan;
                const x1 = cx + Math.cos(a1) * maxR;
                const y1 = cy + Math.sin(a1) * maxR;
                const x2 = cx + Math.cos(a2) * maxR;
                const y2 = cy + Math.sin(a2) * maxR;
                return (
                  <polygon
                    key={bi}
                    points={`${cx},${cy} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`}
                    fill={bi % 2 === 0 ? palette.darkBg : palette.accentBright}
                  />
                );
              })}
            </svg>
          </AbsoluteFill>
        );
      })() : null}

      {/* Dual-Track Tri-Polarity Single-Line Subtitle Track */}
      <AaronSubtitleTrack
        cues={plan.subtitles}
        themeMode={currentScene.themeMode}
        portraitMode={currentScene.portraitMode}
        palette={palette}
      />
    </AbsoluteFill>
  );
};
