/**
 * Scroll maths for the homepage repair story. The page calls these on every
 * animation frame; they are pure so the choreography can be unit tested.
 *
 * A story is a row of stations (the front door, then one appliance per
 * service). The reader's position is a number: the index of the chapter at
 * the reading line plus how far through that chapter they are (0–1).
 */

/** Width of one station in the scene's SVG units, the width of its viewBox. */
export const STATION_WIDTH = 800;

export const stationKinds = [
  "home",
  "washer",
  "fridge",
  "ac",
  "tv",
  "oven",
  "purifier",
] as const;
export type StationKind = (typeof stationKinds)[number];

export type StoryStatus = "ready" | "arriving" | "repairing" | "fixed";

export type ChapterBox = { top: number; height: number };

export type StoryFrame = {
  /** Index of the chapter being read. */
  active: number;
  /** How far through that chapter the reader is, 0–1. */
  progress: number;
  status: StoryStatus;
  /** CSS custom properties for the stage. */
  vars: Record<`--${string}`, string>;
};

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** 0 before `from`, 1 after `to`, eased in between. */
function ease(from: number, to: number, n: number) {
  const x = clamp01((n - from) / (to - from));
  return x * x * (3 - 2 * x);
}

/**
 * The reader's position in the story, from the chapters' boxes (viewport
 * coordinates) and the height of the reading line.
 */
export function storyPosition(
  chapters: readonly ChapterBox[],
  line: number,
): number {
  for (let i = chapters.length - 1; i >= 0; i -= 1) {
    const { top, height } = chapters[i];
    if (line >= top) return i + clamp01((line - top) / Math.max(height, 1));
  }
  return 0;
}

/** Where the lead technician reaches at each appliance, in degrees. */
const reachAngle: Record<StationKind, number> = {
  home: -84,
  washer: -62,
  fridge: -86,
  ac: -118,
  tv: -88,
  oven: -84,
  purifier: -90,
};

/** How far the lead climbs, for the wall-mounted AC. */
const climbHeight: Partial<Record<StationKind, number>> = { ac: 46 };

const px = (n: number) => `${round(n)}px`;
const deg = (n: number) => `${round(n)}deg`;
const num = (n: number) => `${round(n)}`;
const round = (n: number) => {
  const r = Math.round(n * 1000) / 1000;
  return Object.is(r, -0) ? 0 : r;
};

type Pose = {
  pan: number;
  bob: number;
  lift: number;
  leadArm: number;
  leadArmBack: number;
  leadLeg: number;
  leadLegBack: number;
  leadTool: number;
  helperArm: number;
  helperArmBack: number;
  helperLeg: number;
  helperLegBack: number;
  work: number;
  fixed: number;
  tablet: number;
  tabletDone: number;
  sparks: number;
};

const rest: Pose = {
  pan: 0,
  bob: 0,
  lift: 0,
  leadArm: 0,
  leadArmBack: 0,
  leadLeg: 0,
  leadLegBack: 0,
  leadTool: 0,
  helperArm: 0,
  helperArmBack: 0,
  helperLeg: 0,
  helperLegBack: 0,
  work: 0,
  fixed: 0,
  tablet: 0,
  tabletDone: 0,
  sparks: 0,
};

/**
 * Each appliance chapter plays the same beats:
 * 0–0.2 the crew walks to the appliance, 0.2–0.72 they work on it,
 * 0.72–1 it comes back to life and they cheer.
 */
function repairPose(kind: StationKind, active: number, p: number): Pose {
  const walk = ease(0, 0.2, p);
  // Five strides, tied to the distance walked so the feet don't skate.
  const step = Math.sin(walk * Math.PI * 10);
  const reach = ease(0.2, 0.3, p) - ease(0.72, 0.8, p);
  const hold = ease(0.22, 0.32, p) - ease(0.76, 0.84, p);
  const work = clamp01((p - 0.28) / 0.44);
  const working = work > 0 && work < 1;
  const swing = working ? Math.sin(work * Math.PI * 12) : 0;
  const cheer = ease(0.8, 0.88, p) - ease(0.93, 1, p);
  const climb = ease(0.2, 0.28, p) - ease(0.9, 0.97, p);
  const fixed = ease(0.72, 0.82, p);
  // The helper's tablet still shows the last job while they walk to the next.
  const lastJob = active > 1 ? 1 - walk : 0;
  return {
    pan: active - 1 + walk,
    bob: Math.abs(step) * 3,
    lift: (climbHeight[kind] ?? 0) * climb,
    leadArm:
      step * 20 * (1 - reach - cheer) +
      reach * (reachAngle[kind] + swing * 10) +
      cheer * -160,
    leadArmBack: -step * 20 * (1 - cheer) + cheer * -150,
    leadLeg: -step * 24,
    leadLegBack: step * 24,
    leadTool: swing * 20,
    helperArm: -step * 14 * (1 - hold - cheer) + hold * -58 + cheer * -150,
    helperArmBack: step * 14,
    helperLeg: step * 24,
    helperLegBack: -step * 24,
    work,
    fixed,
    tablet: Math.max(work, lastJob),
    tabletDone: Math.max(fixed, lastJob),
    sparks: working ? 1 : 0,
  };
}

export function storyFrame(
  position: number,
  kinds: readonly StationKind[],
  reducedMotion = false,
): StoryFrame {
  const last = Math.max(kinds.length - 1, 0);
  const active = Math.min(Math.max(Math.floor(position), 0), last);
  const progress = clamp01(position - active);
  let pose: Pose;
  let status: StoryStatus;
  if (active === 0) {
    // The welcome: the lead waves, then lowers his arm before the walk.
    const wave = reducedMotion ? 0 : 1 - ease(0.62, 0.9, progress);
    pose = { ...rest, leadArm: -150 * wave };
    status = "ready";
  } else {
    // With reduced motion, each chapter shows its finished repair.
    const p = reducedMotion ? 1 : progress;
    pose = repairPose(kinds[active], active, p);
    status = p < 0.22 ? "arriving" : p < 0.74 ? "repairing" : "fixed";
  }
  return {
    active,
    progress,
    status,
    vars: {
      "--world-x": px(-pose.pan * STATION_WIDTH),
      "--bob": px(pose.bob),
      "--lift": px(-pose.lift),
      "--l-arm-f": deg(pose.leadArm),
      "--l-arm-b": deg(pose.leadArmBack),
      "--l-leg-f": deg(pose.leadLeg),
      "--l-leg-b": deg(pose.leadLegBack),
      "--l-tool": deg(pose.leadTool),
      "--h-arm-f": deg(pose.helperArm),
      "--h-arm-b": deg(pose.helperArmBack),
      "--h-leg-f": deg(pose.helperLeg),
      "--h-leg-b": deg(pose.helperLegBack),
      "--fixed": num(pose.fixed),
      "--tablet": num(pose.tablet),
      "--tablet-done": num(pose.tabletDone),
      "--sparks": num(pose.sparks),
      "--progress": num(progress),
    },
  };
}
