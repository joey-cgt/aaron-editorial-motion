export type CanvasThemeMode = 'light' | 'dark' | 'interstitial' | 'live_full';

export type PortraitMode = 'none' | 'popout_card' | 'live_depth' | 'live_clean';

export interface AaronPalette {
  name?: string;
  lightBg: string;
  lightGlow: string;
  darkBg: string;
  darkGlow: string;
  accent: string;
  accentBright: string;
  accentSoft: string;
  interstitialBg: string;
  interstitialCenter: string;
  inkLight: string;
  inkLightMuted: string;
  inkDark: string;
  inkDarkMuted: string;
  cardLightBg: string;
  cardLightBorder: string;
  cardDarkBg: string;
  cardDarkBorder: string;
  dotLight: string;
  dotDark: string;
  particleColor: string;
  darkPillBg: string;
  darkPillText: string;
  interstitialSubBg: string;
  danger: string;
  success: string;
}

export interface HudStepItem {
  id: string;
  num: string;
  label: string;
}

export interface HudConfig {
  mode: 'top_steps' | 'left_rail' | 'right_tabs' | 'none';
  eyebrow?: string;
  pageLabel?: string;
  /** Optional #14 live countdown/countup stopwatch badge (total seconds, e.g. 30) */
  stopwatchTotalSec?: number;
  stopwatchStartSec?: number;
  steps: HudStepItem[];
  brandLabel?: string;
}

export interface SubtitleCue {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
  highlightAtSec?: number;
  cleanMinimal?: boolean;
}

export interface SfxCue {
  id: string;
  sfxFile: string; // relative to public/sfx/, e.g. "pop.wav"
  atSec: number;
  volume?: number;
  alignPeakOffsetSec?: number;
}

export interface DualSphereFlowPayload {
  kind: 'dual_sphere_flow';
  topEyebrow?: string;
  leftTitle: string;
  leftSub: string;
  rightTitle: string;
  rightSub: string;
  topPill: string;
  strikeOldPill?: string;
  strikeAtSec?: number;
  progressLabel?: string;
  flowDirection?: 'ltr' | 'vs' | 'reverse';
  verdictPill?: string;
  verdictAtSec?: number;
}

export interface RoadmapGridPayload {
  kind: 'roadmap_grid';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  cards: Array<{
    num: string;
    title: string;
    sub: string;
    badge?: string;
    highlight?: boolean;
    revealAtSec?: number;
  }>;
}

export interface CheckpointGatesPayload {
  kind: 'checkpoint_gates';
  gateLabel: string;
  gateNumber: string;
  taskCardTitle: string;
  taskCardSub: string;
  gateState: 'locked' | 'lift';
  actionAtSec?: number;
  items: Array<{
    badge: string;
    title: string;
    status: 'reject' | 'pass';
    revealAtSec?: number;
  }>;
  verdictBadge?: string;
  verdictAtSec?: number;
}

export interface InequalitySplitPayload {
  kind: 'inequality_split';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  symbol: '≠' | '=' | 'VS';
  leftCard: {
    tag: string;
    title: string;
    sub: string;
    rewardPill: string;
    revealAtSec?: number;
  };
  rightCard: {
    tag: string;
    title: string;
    sub: string;
    rewardPill: string;
    revealAtSec?: number;
  };
  bottomBanner?: string;
  bottomBannerAtSec?: number;
}

export interface DarkPolarityBarsPayload {
  kind: 'dark_polarity_bars';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  rows: Array<{
    label: string;
    tag: string;
    fillPct: number;
    accentFill?: boolean;
    note: string;
    revealAtSec?: number;
  }>;
  verdictPill: string;
  verdictAtSec?: number;
}

export interface MagentaInterstitialPayload {
  kind: 'magenta_interstitial';
  eyebrow: string;
  circleLabel?: string;
  headline: string;
  subItalic?: string;
  orbitOrbs?: boolean;
  irisWipeOut?: boolean;
  /** #08 variant: giant interactive toggle switch */
  toggleSwitch?: boolean;
  /** #09 variant: glowing white-bordered pill e.g. "ALWAYS ON" */
  glowPillLabel?: string;
}

export interface RouterBranchPayload {
  kind: 'router_branch';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  sourcePrompt: string;
  leftBranch: {
    title: string;
    condition: string;
    outcome: string;
    countLabel?: string;
    activeAtSec?: number;
  };
  rightBranch: {
    title: string;
    condition: string;
    outcome: string;
    countLabel?: string;
    activeAtSec?: number;
  };
  bottomVerdict?: string;
  bottomVerdictAtSec?: number;
}

export interface TimelineTubePayload {
  kind: 'timeline_tube';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  steps: Array<{
    num: string;
    title: string;
    sub: string;
    status?: 'active' | 'crossed' | 'done';
    badge?: string;
    revealAtSec?: number;
  }>;
  crossNote?: {
    text: string;
    atSec?: number;
  };
}

export interface SummaryCtaPayload {
  kind: 'summary_cta';
  eyebrow?: string;
  cardTitle: string;
  items: Array<{
    num: string;
    title: string;
    sub: string;
    revealAtSec?: number;
  }>;
  bookmarkAtSec?: number;
  footerLabel?: string;
}

export interface LiveDepthPayload {
  kind: 'live_depth';
  giantBackdropText?: string;
  topCapsule?: string;
  showPinkArch?: boolean;
  floatingTags?: Array<{
    text: string;
    xPct: number;
    yPct: number;
    rotateDeg?: number;
    atSec?: number;
  }>;
}

export interface DualGaugesPayload {
  kind: 'dual_gauges';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  gauges: Array<{
    title: string;
    leftLabel: string;
    rightLabel: string;
    targetPct: number; // 0..100
    animateAtSec?: number;
  }>;
}

export interface CautionBarChartPayload {
  kind: 'caution_bar_chart';
  eyebrow?: string;
  quoteLine?: string;
  quoteHighlight?: string;
  bars: Array<{
    label: string;
    heightPct: number; // 0..100
    accent?: boolean;
    topBadge?: string;
    placeholderText?: string;
  }>;
  cautionTapeText?: string;
  cautionTapeAtSec?: number;
}

export interface VerdictScorecardPayload {
  kind: 'verdict_scorecard';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  checks: Array<{
    label: string;
    value: string;
    checked?: boolean;
    revealAtSec?: number;
  }>;
  leftOption: { label: string; sub: string; activeAtSec?: number };
  rightOption: { label: string; sub: string; activeAtSec?: number };
}

export interface EssayRedlineDiffPayload {
  kind: 'essay_redline_diff';
  eyebrow?: string;
  pairs: Array<{
    before: string;
    after: string;
    revealAtSec?: number;
  }>;
  formulaLeft?: string;
  formulaRight?: string;
  formulaAtSec?: number;
}

export interface ParallelProgressBoardPayload {
  kind: 'parallel_progress_board';
  eyebrow?: string;
  quoteHeader?: string;
  tasks: Array<{
    code: string;
    label: string;
    targetPct: number;
    finishAtSec?: number;
  }>;
  floatingTip?: string;
  floatingTipAtSec?: number;
}

export interface StatusTimelineBarsPayload {
  kind: 'status_timeline_bars';
  eyebrow?: string;
  dateHeader?: string;
  rows: Array<{
    name: string;
    sub: string;
    outageIndices: number[]; // indices in 0..19 that light up magenta
    revealAtSec?: number;
  }>;
  summaryPill?: string;
  summaryAtSec?: number;
}

export interface PowerLadderRankPayload {
  kind: 'power_ladder_rank';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  unlockedCount: number; // bottom-up count unlocked (rest blurred)
  items: Array<{
    level: string;
    label: string;
    fillPct: number;
    badge?: string;
  }>;
}

export interface GrowthCurveChartPayload {
  kind: 'growth_curve_chart';
  eyebrow?: string;
  chartTitle: string;
  metricStart: string;
  metricEnd: string;
  points: number[]; // normalized 0..100 y-values
  milestones: Array<{
    pointIndex: number;
    label: string;
    calloutTag?: string;
    revealAtSec?: number;
  }>;
}

export interface SpotlightTreePayload {
  kind: 'spotlight_tree';
  eyebrow?: string;
  rootQuestion: string;
  branches: Array<{
    label: string;
    children: string[];
    revealAtSec?: number;
  }>;
  footerCaption?: string;
}

export interface InteractivePollCtaPayload {
  kind: 'interactive_poll_cta';
  question: string;
  optionA: string;
  optionB: string;
  typingDraft: string;
  typingStartSec?: number;
  footerHint?: string;
}

export interface IsometricLayerStackPayload {
  kind: 'isometric_layer_stack';
  eyebrow?: string;
  topBadge?: string;
  timeAxisLabel?: string; // e.g. "60 MIN"
  layers: Array<{
    num: string;
    label: string;
    revealAtSec?: number;
  }>;
}

export interface WinningBarRacePayload {
  kind: 'winning_bar_race';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  winnerBadge?: string;
  bars: Array<{
    label: string;
    heightPct: number;
    isWinner?: boolean;
  }>;
  revealWinnerAtSec?: number;
}

export interface AdvisoryRoundtablePayload {
  kind: 'advisory_roundtable';
  eyebrow?: string;
  centerQuestion: string;
  advisors: Array<{
    role: string;
    sub: string;
    stance: string;
    revealAtSec?: number;
  }>;
  reportItems?: string[];
  reportAtSec?: number;
}

export interface PuzzleWhatWhyPayload {
  kind: 'puzzle_what_why';
  eyebrow?: string;
  leftColHeader?: string;
  rightColHeader?: string;
  rows: Array<{
    num: string;
    priority: string;
    what: string;
    why: string;
    revealAtSec?: number;
  }>;
}

export interface MediaShowcasePayload {
  kind: 'media_showcase';
  eyebrow?: string;
  titlePrefix?: string;
  titleItalic?: string;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  startFromSec?: number;
  playbackRate?: number;
  frameStyle: 'browser' | 'phone' | 'card';
  windowTitle?: string;
  objectPosition?: string;
  badgeTopRight?: string;
  calloutPill?: string;
  calloutAtSec?: number;
  statsPills?: Array<{
    label: string;
    value: string;
    accent?: boolean;
    revealAtSec?: number;
  }>;
  floatingProof?: {
    imageSrc: string;
    badge: string;
    objectPosition?: string;
    revealAtSec?: number;
  };
}

export interface MediaCollagePayload {
  kind: 'media_collage';
  eyebrow?: string;
  titlePrefix: string;
  titleItalic: string;
  cards: Array<{
    num: string;
    label: string;
    imageSrc: string;
    objectPosition?: string;
    revealAtSec?: number;
  }>;
  targetPill?: string;
  targetAtSec?: number;
}

export interface CleanLivePayload {
  kind: 'clean_live';
  caption?: string;
}

export type ScenePayload =
  | DualSphereFlowPayload
  | RoadmapGridPayload
  | CheckpointGatesPayload
  | InequalitySplitPayload
  | DarkPolarityBarsPayload
  | MagentaInterstitialPayload
  | RouterBranchPayload
  | TimelineTubePayload
  | SummaryCtaPayload
  | DualGaugesPayload
  | CautionBarChartPayload
  | VerdictScorecardPayload
  | EssayRedlineDiffPayload
  | ParallelProgressBoardPayload
  | StatusTimelineBarsPayload
  | PowerLadderRankPayload
  | GrowthCurveChartPayload
  | SpotlightTreePayload
  | InteractivePollCtaPayload
  | IsometricLayerStackPayload
  | WinningBarRacePayload
  | AdvisoryRoundtablePayload
  | PuzzleWhatWhyPayload
  | MediaShowcasePayload
  | MediaCollagePayload
  | LiveDepthPayload
  | CleanLivePayload;

export interface AaronScene {
  id: string;
  startSec: number;
  endSec: number;
  themeMode: CanvasThemeMode;
  portraitMode: PortraitMode;
  hudActiveStep?: number; // 0-indexed active step in HudConfig
  hudCompletedSteps?: number[];
  hideHud?: boolean;
  transitionIn?: 'cut' | 'slide_left' | 'zoom_in' | 'fade';
  payload: ScenePayload;
}

export interface PortraitCropConfig {
  /** Crop top of source video inside rounded dock card (0..1) */
  cardObjectPosY?: number;
  /** Vertical zoom for source video inside rounded dock card */
  cardScale?: number;
  /** Scale for full-screen live shots (e.g. 1.24 to push source burned subtitles off-bottom) */
  liveFullScale?: number;
  /** Y shift in px for full-screen live shots */
  liveFullShiftY?: number;
  /** Cover bottom gradient mask on live shots to conceal any burned-in source captions */
  concealSourceSubtitles?: boolean;
}

export interface AaronEditorialPlan {
  projectId: string;
  title: string;
  fps: number;
  width: number;
  height: number;
  durationSec: number;
  paletteId?: string;
  paletteOverride?: Partial<AaronPalette>;
  video: {
    src: string; // e.g. "media/proj-b99a.mp4"
    matteSrc?: string; // e.g. "media/proj-b99a-matte.webm"
    volume?: number;
    crop?: PortraitCropConfig;
  };
  hud: HudConfig;
  scenes: AaronScene[];
  subtitles: SubtitleCue[];
  sfxCues: SfxCue[];
}
