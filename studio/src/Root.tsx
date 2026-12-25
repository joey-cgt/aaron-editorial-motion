import React from 'react';
import { Composition } from 'remotion';
import { AaronEditorialComposition } from './compositions/AaronEditorialComposition';
import { EditorialCover, EditorialCoverProps } from './compositions/EditorialCover';
import { AaronEditorialPlan } from './types/aaronPlan';

const DEFAULT_PLAN: AaronEditorialPlan = {
  projectId: 'demo',
  title: 'Aaron Editorial Motion Demo',
  fps: 30,
  width: 1080,
  height: 1920,
  durationSec: 10,
  paletteId: 'aaron-rose-magenta',
  video: {
    src: 'media/proj-b99a.mp4',
  },
  hud: {
    mode: 'top_steps',
    eyebrow: 'DEMO · 3S FRAMEWORK',
    steps: [
      { id: 's1', num: '1', label: '误区一' },
      { id: 's2', num: '2', label: '误区二' },
      { id: 's3', num: '3', label: '本质' },
    ],
  },
  scenes: [
    {
      id: 'demo_1',
      startSec: 0,
      endSec: 10,
      themeMode: 'light',
      portraitMode: 'none',
      hudActiveStep: 0,
      payload: {
        kind: 'dual_sphere_flow',
        leftTitle: '鸡头',
        leftSub: '中小企业主力',
        rightTitle: '凤尾',
        rightSub: '大型国企打杂',
        topPill: '职业生涯怎么选？',
      },
    },
  ],
  subtitles: [
    { id: 1, startSec: 0, endSec: 5, text: '职业选择应该做鸡头还是凤尾', highlight: '鸡头' },
  ],
  sfxCues: [],
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition
      id="AaronEditorialVideo"
      component={AaronEditorialComposition as unknown as React.FC<Record<string, unknown>>}
      durationInFrames={Math.round(DEFAULT_PLAN.durationSec * DEFAULT_PLAN.fps)}
      fps={DEFAULT_PLAN.fps}
      width={DEFAULT_PLAN.width}
      height={DEFAULT_PLAN.height}
      defaultProps={DEFAULT_PLAN as unknown as Record<string, unknown>}
      calculateMetadata={({ props }) => {
        const p = props as unknown as AaronEditorialPlan;
        const fps = p.fps || 30;
        return {
          durationInFrames: Math.max(1, Math.round((p.durationSec || 10) * fps)),
          fps,
          width: p.width || 1080,
          height: p.height || 1920,
        };
      }}
    />
    <Composition
      id="EditorialCover"
      component={EditorialCover as unknown as React.FC<Record<string, unknown>>}
      durationInFrames={1}
      fps={30}
      width={1080}
      height={1440}
      defaultProps={{
        paletteId: 'apple-modern',
        topTag: '零设计基础 · AI 实操变现',
        headlineLine1: '用 AI 做公众号推文',
        headlineLine2Prefix: '一篇实赚',
        headlineHighlight: '¥300',
        portraitSrc: 'media/ai-gongzhonghao-300-assets/cover_portrait.jpg',
        portraitBadge: '2-3 小时交付',
        deliverableSrc: 'media/ai-gongzhonghao-300-assets/cover_article.jpg',
        deliverableBadge: 'AI 成品',
        proofSrc: 'media/ai-gongzhonghao-300-assets/M2.jpg',
        proofBadge: '真实收款凭证',
        steps: ['找参考', '分块生成', '无缝拼接'],
      } as unknown as Record<string, unknown>}
      calculateMetadata={({ props }) => {
        const p = props as unknown as EditorialCoverProps & { width?: number; height?: number };
        return {
          durationInFrames: 1,
          fps: 30,
          width: p.width || 1080,
          height: p.height || 1440,
        };
      }}
    />
    </>
  );
};
