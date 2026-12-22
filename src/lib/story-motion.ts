/**
 * Scroll maths for the homepage repair story. Each chapter is a panel with its
 * text beside a scene, and the scene plays as the panel scrolls through the
 * screen: the crew walks in from the screen edge, gets to work on the
 * appliance, and celebrates once it's fixed. Everything here is pure, so the
 * choreography can be unit tested.
 */

/** A scene's size in SVG units: the size of its viewBox. */
export const SCENE_WIDTH = 800;
export const SCENE_HEIGHT = 470;
/** Where a scene's floor line runs. */
export const FLOOR = 450;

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

export type RoomFrame = {
  status: StoryStatus;
  /** CSS custom properties for the scene. */
  vars: Record<`--${string}`, string>;
};

/** Where the lead and the helper stand in each scene, in SVG units. */
export const crewAt: Record<StationKind, { lead: number; helper: number }> = {
  home: { lead: 372, helper: 256 },
  washer: { lead: 486, helper: 296 },
  fridge: { lead: 482, helper: 330 },
  ac: { lead: 462, helper: 612 },
  tv: { lead: 452, helper: 280 },
  oven: { lead: 492, helper: 330 },
  purifier: { lead: 526, helper: 370 },
};

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** 0 before `from`, 1 after `to`, eased in between. */
function ease(from: number, to: number, n: number) {
  const x = clamp01((n - from) / (to - from));
  return x * x * (3 - 2 * x);
}

/** A repeated motion over [from, to]: `cycles` full swings, still at both ends. */
function beat(n: number, from: number, to: number, cycles: number) {
  const t = (n - from) / (to - from);
  return t > 0 && t < 1 ? Math.sin(t * cycles * Math.PI * 2) : 0;
}

/** Hops over [from, to]: 0 on the ground, 1 at the top of each hop. */
function hops(n: number, from: number, to: number, count: number) {
  const t = (n - from) / (to - from);
  return t > 0 && t < 1 ? (1 - Math.cos(t * count * Math.PI * 2)) / 2 : 0;
}

/**
 * How far a scene has travelled up the visible part of the screen, below an
 * `inset` such as a sticky header: 0 while its middle is at the bottom edge,
 * 0.5 halfway, 1 once it reaches the top.
 */
export function roomProgress(
  top: number,
  height: number,
  viewport: number,
  inset = 0,
): number {
  const band = Math.max(viewport - inset, 1);
  return clamp01((viewport - (top + height / 2)) / band);
}

/**
 * How a technician stands. `x` steps along the floor; `y` lowers the body
 * (kneeling, crouching) or, negative, raises it (climbing). The rest are joint
 * angles in degrees, with every limb hanging straight down at 0: a negative
 * hip or shoulder swings the limb forward, a positive knee bends the shin
 * back, a negative elbow bends the forearm forward, and a positive lean tips
 * the body forward. `wrist` turns what the front hand holds. `turn` is 1
 * facing into the scene and -1 facing back out.
 */
export type Body = {
  x: number;
  y: number;
  turn: number;
  lean: number;
  head: number;
  hipF: number;
  kneeF: number;
  hipB: number;
  kneeB: number;
  shF: number;
  elF: number;
  wrist: number;
  shB: number;
  elB: number;
};
type Pose = Partial<Body>;

const STAND: Body = {
  x: 0,
  y: 0,
  turn: 1,
  lean: 0,
  head: 0,
  hipF: 0,
  kneeF: 0,
  hipB: 0,
  kneeB: 0,
  shF: 8,
  elF: -16,
  wrist: 0,
  shB: -6,
  elB: -12,
};

/** Standing straight again, after kneeling or crouching. */
const UPRIGHT: Pose = {
  y: 0,
  lean: 0,
  head: 0,
  hipF: 0,
  kneeF: 0,
  hipB: 0,
  kneeB: 0,
};
const ARMS_DOWN: Pose = { shF: 8, elF: -16, wrist: 0, shB: -6, elB: -12 };
/** Down on one knee, the back knee on the floor. */
const KNEEL: Pose = {
  y: 55,
  lean: 10,
  hipF: -88,
  kneeF: 90,
  hipB: 6,
  kneeB: 92,
};
/** Squatting on the toes. */
const CROUCH: Pose = {
  y: 50,
  lean: 32,
  head: -16,
  hipF: -78,
  kneeF: 124,
  hipB: -55,
  kneeB: 125,
};
/** The lead walks in with the toolbox hanging from the back hand. */
const CARRYING: Body = { ...STAND, shB: 0, elB: -2 };
/** Crouching to set the toolbox down. */
const SET_DOWN: Pose = { ...CROUCH, shB: -20, elB: -4 };
const THUMBS_UP: Pose = { shF: -34, elF: -120, wrist: 0 };
/** Both arms up in a V: the back arm goes up and over behind. */
const CHEER: Pose = { shF: -146, elF: -18, shB: 164, elB: 12, head: -8 };
/** Holding the tablet up in front, kept upright by the wrist. */
const TABLET: Pose = { shF: -22, elF: -86, wrist: 108 };

/** Eases a body through poses in turn; each step blends over [from, to]. */
function moves(n: number, steps: [number, number, Pose][], start = STAND) {
  let body = start;
  for (const [from, to, target] of steps) {
    const t = ease(from, to, n);
    if (t === 0) break;
    const next = { ...body };
    for (const key of Object.keys(target) as (keyof Body)[]) {
      next[key] = body[key] + ((target[key] as number) - body[key]) * t;
    }
    body = next;
  }
  return body;
}

function add(body: Body, delta: Pose): Body {
  const next = { ...body };
  for (const key of Object.keys(delta) as (keyof Body)[]) {
    next[key] = body[key] + (delta[key] as number);
  }
  return next;
}

/** Legs and arms through a walk. Whole strides, so it starts and ends still. */
function walking(
  body: Body,
  walk: number,
  strides: number,
  phase: number,
  carrying = false,
) {
  const s = Math.sin(walk * strides * Math.PI * 2 + phase);
  return add(body, {
    y: 5 * s * s,
    hipF: -24 * s,
    hipB: 24 * s,
    kneeF: 26 * Math.max(0, -s),
    kneeB: 26 * Math.max(0, s),
    shF: 16 * s,
    shB: carrying ? -3 * s : -16 * s,
  });
}

/** Knees lifting rung by rung, up or down a ladder. */
function climbing(body: Body, n: number, from: number, to: number) {
  const s = beat(n, from, to, 2);
  return add(body, {
    hipF: -36 * Math.max(0, s),
    kneeF: 60 * Math.max(0, s),
    hipB: -36 * Math.max(0, -s),
    kneeB: 60 * Math.max(0, -s),
  });
}

type Act = {
  lead: Body;
  helper: Body;
  /** The toolbox is in the lead's hand (1) or on the floor (0). */
  carry?: number;
  /** A door, panel or lid: closed at 0, open at 1. */
  open?: number;
  /** A part being lifted out: 0 in place, 1 lifted. */
  part?: number;
  /** A glass filling up. */
  fill?: number;
  /** What's left of a puddle. */
  wipe?: number;
};

/** When the appliance is fixed, as a share of the scene's progress. */
const FIXED_AT = 0.62;
/** When the crew has walked in and the repair begins. */
const ARRIVED = 0.32;
/** The toolbox goes down at the bottom of the crouch. */
const SET_DOWN_AT = 0.335;

const acts: Record<Exclude<StationKind, "home">, (n: number) => Act> = {
  // Down on one knee at the drum with a wrench, while the helper wipes up
  // the puddle; then a high five.
  washer: (n) => {
    const lead = moves(
      n,
      [
        [0.3, 0.34, SET_DOWN],
        [0.35, 0.39, { ...KNEEL, ...ARMS_DOWN }],
        [0.39, 0.43, { shF: -54, elF: -30, head: 6 }],
        [0.44, 0.47, { shF: -70, elF: -12 }],
        [0.56, 0.6, { shF: -48, elF: -34 }],
        [0.62, 0.67, { ...UPRIGHT, ...ARMS_DOWN }],
        [0.67, 0.71, { turn: -1 }],
        [0.7, 0.74, { shF: -152, elF: -14 }],
        [0.8, 0.84, ARMS_DOWN],
        [0.84, 0.88, { turn: 1 }],
      ],
      CARRYING,
    );
    const helper = moves(n, [
      [0.31, 0.36, { ...CROUCH, shF: -46, elF: -24, wrist: 0 }],
      [0.61, 0.66, { ...UPRIGHT, ...ARMS_DOWN }],
      [0.68, 0.73, { x: 16, shF: -152, elF: -14 }],
      [0.8, 0.84, { x: 0, ...ARMS_DOWN }],
    ]);
    return {
      lead: add(lead, {
        elF: 14 * beat(n, 0.47, 0.56, 5),
        wrist: 12 * beat(n, 0.47, 0.56, 5),
      }),
      helper: add(helper, {
        shF: 22 * beat(n, 0.37, 0.6, 4),
        elF: 10 * beat(n, 0.37, 0.6, 4),
      }),
      carry: n < SET_DOWN_AT ? 1 : 0,
      open: ease(0.41, 0.45, n) - ease(0.56, 0.6, n),
      wipe: 1 - ease(0.38, 0.6, n),
    };
  },

  // Into the fridge, then down at the grille, while the helper logs it.
  fridge: (n) => {
    const lead = moves(
      n,
      [
        [0.3, 0.34, SET_DOWN],
        [0.34, 0.38, { ...UPRIGHT, ...ARMS_DOWN }],
        [0.38, 0.42, { shF: -72, elF: -20 }],
        [0.42, 0.46, { shF: -86, elF: -8, lean: 6, head: 4 }],
        [0.5, 0.54, { ...CROUCH, shF: -48, elF: -24, head: -6 }],
        [0.6, 0.64, { ...UPRIGHT, ...ARMS_DOWN }],
        [0.66, 0.7, THUMBS_UP],
        [0.84, 0.88, ARMS_DOWN],
      ],
      CARRYING,
    );
    const helper = moves(n, [
      [0.31, 0.36, TABLET],
      [0.62, 0.66, { shF: -64, elF: -76, wrist: 140, head: -4 }],
      [0.76, 0.8, { ...TABLET, head: 0 }],
    ]);
    return {
      lead: add(lead, {
        elF: 12 * beat(n, 0.46, 0.5, 2) + 14 * beat(n, 0.54, 0.6, 3),
      }),
      helper: add(helper, { head: 6 * beat(n, 0.38, 0.6, 3) }),
      carry: n < SET_DOWN_AT ? 1 : 0,
      open: ease(0.39, 0.43, n) - ease(0.6, 0.64, n),
    };
  },

  // Up the stepladder to the indoor unit while the helper, on the far side,
  // holds it steady; then the cool air comes back.
  ac: (n) => {
    let lead = moves(
      n,
      [
        [0.3, 0.34, SET_DOWN],
        [0.34, 0.36, { ...UPRIGHT, ...ARMS_DOWN }],
        [0.36, 0.43, { x: 56, y: -64 }],
        [0.42, 0.46, { shF: -162, elF: -16, shB: -150, elB: -20, head: -22 }],
        [0.57, 0.61, { shB: -6, elB: -12 }],
        [0.62, 0.69, { x: 0, y: 0, shF: 8, elF: -16, head: 0 }],
        [0.7, 0.74, THUMBS_UP],
        [0.86, 0.9, ARMS_DOWN],
      ],
      CARRYING,
    );
    lead = climbing(lead, n, 0.36, 0.43);
    lead = climbing(lead, n, 0.62, 0.69);
    const helper = moves(n, [
      [0.31, 0.36, { turn: -1, shF: -40, elF: -10, head: -14 }],
      [0.62, 0.66, { shF: -112, elF: -24, shB: -104, elB: -20, head: -6 }],
      [0.74, 0.78, { ...THUMBS_UP, shB: -6, elB: -12, head: 0 }],
      [0.86, 0.9, ARMS_DOWN],
    ]);
    return {
      lead: add(lead, { elF: 14 * beat(n, 0.46, 0.57, 5) }),
      helper,
      carry: n < SET_DOWN_AT ? 1 : 0,
      open: ease(0.43, 0.47, n) - ease(0.56, 0.6, n),
    };
  },

  // Kneeling at the set-top box while the helper tries the remote; then the
  // picture's back and they both jump for joy.
  tv: (n) => {
    const lead = moves(
      n,
      [
        [0.3, 0.34, SET_DOWN],
        [0.35, 0.39, { ...KNEEL, ...ARMS_DOWN }],
        [0.39, 0.43, { shF: -64, elF: -16, head: 4 }],
        [0.6, 0.64, { ...UPRIGHT, ...ARMS_DOWN }],
        [0.66, 0.7, CHEER],
        [0.82, 0.86, { ...ARMS_DOWN, head: 0 }],
      ],
      CARRYING,
    );
    const helper = moves(n, [
      [0.31, 0.36, { shF: -84, elF: -6 }],
      [0.6, 0.64, ARMS_DOWN],
      [0.66, 0.7, CHEER],
      [0.82, 0.86, { ...ARMS_DOWN, head: 0 }],
    ]);
    return {
      lead: add(lead, {
        elF: 14 * beat(n, 0.43, 0.59, 5),
        y: -16 * hops(n, 0.7, 0.8, 2),
      }),
      helper: add(helper, {
        wrist: 10 * beat(n, 0.38, 0.6, 6),
        y: -16 * hops(n, 0.71, 0.81, 2),
      }),
      carry: n < SET_DOWN_AT ? 1 : 0,
    };
  },

  // Testing the microwave with a meter; once it hums again, the helper's
  // drink is warm and they take a sip.
  oven: (n) => {
    const lead = moves(
      n,
      [
        [0.3, 0.34, SET_DOWN],
        [0.34, 0.38, { ...UPRIGHT, ...ARMS_DOWN }],
        [0.38, 0.42, { shF: -80, elF: -14, lean: 6, head: 4 }],
        [0.6, 0.64, { x: -18, shF: 8, elF: -16, lean: 0, head: 0 }],
        [0.66, 0.7, THUMBS_UP],
        [0.84, 0.88, ARMS_DOWN],
      ],
      CARRYING,
    );
    const helper = moves(n, [
      [0.31, 0.35, { shF: -24, elF: -72, wrist: 96 }],
      [0.68, 0.72, { shF: -38, elF: -132, wrist: 184, head: 8 }],
      [0.8, 0.84, { shF: -24, elF: -72, wrist: 96, head: 0 }],
    ]);
    return {
      lead: add(lead, { elF: 12 * beat(n, 0.42, 0.59, 5) }),
      helper,
      carry: n < SET_DOWN_AT ? 1 : 0,
    };
  },

  // Lifting the old filter out of the purifier and seating a new one; then
  // the glass fills and the helper raises the reading.
  purifier: (n) => {
    const lead = moves(
      n,
      [
        [0.3, 0.34, SET_DOWN],
        [0.34, 0.38, { ...UPRIGHT, ...ARMS_DOWN }],
        [0.38, 0.42, { shF: -146, elF: -14, head: -16 }],
        [0.45, 0.49, { shF: -160, elF: -8 }],
        [0.51, 0.55, { shF: -140, elF: -18 }],
        [0.58, 0.62, { ...ARMS_DOWN, head: 0 }],
        [0.66, 0.7, THUMBS_UP],
        [0.84, 0.88, ARMS_DOWN],
      ],
      CARRYING,
    );
    const helper = moves(n, [
      [0.31, 0.36, TABLET],
      [0.66, 0.7, { shF: -150, elF: -40, wrist: 190 }],
      [0.8, 0.84, { ...ARMS_DOWN, wrist: 0 }],
    ]);
    return {
      lead: add(lead, { elF: 10 * beat(n, 0.55, 0.58, 1) }),
      helper: add(helper, { head: 6 * beat(n, 0.4, 0.6, 3) }),
      carry: n < SET_DOWN_AT ? 1 : 0,
      open: ease(0.4, 0.44, n) - ease(0.56, 0.6, n),
      part: ease(0.45, 0.49, n) - ease(0.51, 0.55, n),
      fill: ease(0.64, 0.76, n),
    };
  },
};

const px = (n: number) => `${round(n)}px`;
const deg = (n: number) => `${round(n)}deg`;
const num = (n: number) => `${round(n)}`;
const round = (n: number) => {
  const r = Math.round(n * 1000) / 1000;
  return Object.is(r, -0) ? 0 : r;
};

function bodyVars(who: "a" | "b", b: Body) {
  return {
    [`--${who}-x`]: px(b.x),
    [`--${who}-y`]: px(b.y),
    [`--${who}-turn`]: num(b.turn),
    [`--${who}-lean`]: deg(b.lean),
    [`--${who}-head`]: deg(b.head),
    [`--${who}-hf`]: deg(b.hipF),
    [`--${who}-kf`]: deg(b.kneeF),
    [`--${who}-hb`]: deg(b.hipB),
    [`--${who}-kb`]: deg(b.kneeB),
    [`--${who}-sf`]: deg(b.shF),
    [`--${who}-ef`]: deg(b.elF),
    [`--${who}-wr`]: deg(b.wrist),
    [`--${who}-sb`]: deg(b.shB),
    [`--${who}-eb`]: deg(b.elB),
  } as Record<`--${string}`, string>;
}

export type RoomOptions = {
  /** Distance from the scene's outer side to the screen edge, in SVG units. */
  edge?: number;
  reducedMotion?: boolean;
};

/** Where reduced motion holds each repair: fixed, mid-celebration. */
const STILL = 0.76;

export function roomFrame(
  kind: StationKind,
  progress: number,
  { edge = 400, reducedMotion = false }: RoomOptions = {},
): RoomFrame {
  const p = clamp01(progress);
  const { lead: leadX, helper: helperX } = crewAt[kind];
  let walkX: number;
  let act: Act;
  let status: StoryStatus;
  let fixed = 0;
  if (kind === "home") {
    // At the front door: the lead waves, then the crew heads off past the
    // far side of the scene and off the screen.
    const exit = SCENE_WIDTH - helperX + 80 + edge;
    const walk = reducedMotion ? 0 : ease(0.58, 0.86, p);
    const strides = Math.max(2, Math.round(exit / 170));
    // The hand goes up beside the face, not across it.
    const waving: Body = { ...CARRYING, shF: -112, elF: -62 };
    const holding: Body = { ...STAND, ...TABLET };
    const q = reducedMotion ? 0 : p;
    walkX = walk * exit;
    act = {
      lead: walking(
        moves(q, [[0.5, 0.56, ARMS_DOWN]], waving),
        walk,
        strides,
        0,
        true,
      ),
      helper: walking(
        moves(q, [[0.5, 0.56, { shF: 8, elF: -30 }]], holding),
        walk,
        strides,
        Math.PI,
      ),
      carry: 1,
    };
    status = q < 0.56 ? "ready" : "arriving";
  } else {
    // The crew starts beyond the screen edge on the scene's outer side.
    const entry = Math.max(leadX, helperX) + 80 + edge;
    // With reduced motion, each room holds its finished repair.
    const q = reducedMotion ? STILL : p;
    const walk = ease(0.04, 0.3, q);
    const strides = Math.max(2, Math.round(entry / 170));
    act = acts[kind](q);
    act.lead = walking(act.lead, walk, strides, 0, true);
    act.helper = walking(act.helper, walk, strides, Math.PI);
    walkX = -(1 - walk) * entry;
    status = q < ARRIVED ? "arriving" : q < FIXED_AT ? "repairing" : "fixed";
    fixed = ease(FIXED_AT - 0.02, FIXED_AT + 0.04, q);
  }
  return {
    status,
    vars: {
      "--walk-x": px(walkX),
      ...bodyVars("a", act.lead),
      ...bodyVars("b", act.helper),
      "--carry": num(act.carry ?? 0),
      "--open": num(act.open ?? 0),
      "--part": num(act.part ?? 0),
      "--fill": num(act.fill ?? 0),
      "--wipe": num(act.wipe ?? 0),
      "--fixed": num(fixed),
    },
  };
}
