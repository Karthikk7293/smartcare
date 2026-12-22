import type { ReactNode } from "react";
import { FLOOR, crewAt, type StationKind } from "@/lib/story-motion";

/**
 * The Smart Care crew, drawn in line art: two technicians facing right with
 * their feet at (0, 0). Every joint is a group that turns about its own origin
 * by an angle in a custom property, so the story poses them by setting angles:
 * --a-* for the lead and --b-* for the helper (see src/lib/story-motion.ts).
 * Outlines come from the scene's stroke.
 */

/** The story's palette: Smart Care's blues with warm accents. */
export const tone = {
  ink: "#192736",
  blue: "#1155aa",
  deep: "#0b3e83",
  sky: "#ddecff",
  mist: "#eef4fc",
  white: "#ffffff",
  amber: "#f2a33a",
  coral: "#ef6b5b",
  green: "#22a06b",
  steel: "#c3cfdf",
  wood: "#ecdcc6",
} as const;

export type Tool =
  | "wrench"
  | "screwdriver"
  | "meter"
  | "tablet"
  | "cloth"
  | "remote"
  | "mug"
  | "none";

type Who = "a" | "b";

const looks = {
  a: {
    skin: "#b97a52",
    shirt: tone.blue,
    sleeve: tone.blue,
    sleeveBack: "#0d4a95",
    trousers: tone.ink,
    trousersBack: "#33465f",
  },
  b: {
    skin: "#8e5a3b",
    shirt: tone.sky,
    sleeve: tone.sky,
    sleeveBack: "#c6dbf6",
    trousers: tone.deep,
    trousersBack: "#24569e",
  },
};

/** What each technician holds in their front hand, room by room. */
const kit: Record<StationKind, { lead: Tool; helper: Tool }> = {
  home: { lead: "none", helper: "tablet" },
  washer: { lead: "wrench", helper: "cloth" },
  fridge: { lead: "screwdriver", helper: "tablet" },
  ac: { lead: "screwdriver", helper: "none" },
  tv: { lead: "screwdriver", helper: "remote" },
  oven: { lead: "meter", helper: "mug" },
  purifier: { lead: "screwdriver", helper: "tablet" },
};

/** Where the lead sets the toolbox down, from where the lead stands. */
const toolboxAt: Partial<Record<StationKind, number>> = { washer: -100 };

/** A group that turns about its own origin by the angle in `angle`. */
function Joint({
  x = 0,
  y = 0,
  angle,
  children,
}: {
  x?: number;
  y?: number;
  angle: string;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g style={{ transform: `rotate(var(${angle}))` }}>{children}</g>
    </g>
  );
}

/** A limb segment hanging from its joint at (0, 0) to (0, length). */
function segment(length: number, top: number, bottom: number) {
  const a = top / 2;
  const b = bottom / 2;
  return `M${-a} 0L${-b} ${length}A${b} ${b} 0 0 0 ${b} ${length}L${a} 0A${a} ${a} 0 0 0 ${-a} 0Z`;
}

function Leg({ who, side }: { who: Who; side: "f" | "b" }) {
  const look = looks[who];
  const fill = side === "f" ? look.trousers : look.trousersBack;
  return (
    <Joint x={side === "f" ? 4 : -4} angle={`--${who}-h${side}`}>
      <path d={segment(56, 22, 18)} fill={fill} />
      <Joint y={56} angle={`--${who}-k${side}`}>
        <path d={segment(54, 18, 13)} fill={fill} />
        {/* Hides the seam where the shin meets the thigh. */}
        <circle r="7.6" fill={fill} stroke="none" />
        <path d="M-9 49h13c8 1 14 5 16 11v6h-29z" fill={tone.white} />
        <path d="M-9 62h29" fill="none" />
      </Joint>
    </Joint>
  );
}

function Arm({
  who,
  side,
  children,
}: {
  who: Who;
  side: "f" | "b";
  children?: ReactNode;
}) {
  const look = looks[who];
  const fill = side === "f" ? look.sleeve : look.sleeveBack;
  return (
    <Joint x={side === "f" ? 6 : -4} y={-60} angle={`--${who}-s${side}`}>
      <path d={segment(40, 16, 13)} fill={fill} />
      <Joint y={40} angle={`--${who}-e${side}`}>
        <g className={side === "f" ? "crew-forearm" : undefined}>
          <path d={segment(34, 13, 11)} fill={fill} />
          <circle r="5.4" fill={fill} stroke="none" />
          <path d="M-5.6 28h11.2" fill="none" />
          <g transform="translate(0 37)">
            {side === "f" ? (
              <g style={{ transform: `rotate(var(--${who}-wr))` }}>
                {children}
              </g>
            ) : (
              children
            )}
            <path d="M-5.5-3h11v6a5.5 5.5 0 0 1-11 0z" fill={look.skin} />
          </g>
        </g>
      </Joint>
    </Joint>
  );
}

function Torso({ who }: { who: Who }) {
  const look = looks[who];
  return (
    <>
      <rect x="1" y="-80" width="10" height="16" fill={look.skin} />
      <path d="M-16 2-17-48q0-18 17-19h9q13 1 13 19l-2 50z" fill={look.shirt} />
      {who === "a" ? (
        <>
          <path d="M1-67l5 9 5-9" fill={tone.white} />
          <rect x="9" y="-50" width="9" height="7" rx="1.5" fill={tone.white} />
          <path d="M11-45.5l2.5-2.5 2.5 2.5" fill="none" strokeWidth="1.4" />
        </>
      ) : (
        <>
          {/* A work vest over the shirt. */}
          <path
            d="M-16 2-17-48q0-15 10-18l11 26 7-27q11 3 11 19l-2 50z"
            fill={tone.deep}
          />
          <rect x="8" y="-30" width="10" height="9" rx="1.5" fill={tone.sky} />
          <path d="M-12-36h7" fill="none" stroke={tone.amber} />
        </>
      )}
      <path d="M-16.5-6h37v7h-37z" fill={tone.ink} />
      <rect x="8" y="-8" width="7" height="10" rx="1.5" fill={tone.amber} />
    </>
  );
}

function Head({ who }: { who: Who }) {
  const look = looks[who];
  return (
    <>
      <path
        d="M-9-8C-13-20-10-38 6-40c13-1 20 8 19 19l3.5 7-3.5 1.5c0 6.5-4 10.5-11 10.5-8 0-17-1-23-6.5z"
        fill={look.skin}
      />
      <ellipse cx="1" cy="-19" rx="3.6" ry="5" fill={look.skin} />
      <circle
        cx="19"
        cy="-13.5"
        r="3"
        fill={tone.coral}
        opacity=".3"
        stroke="none"
      />
      <ellipse
        className="crew-eye"
        cx="17"
        cy="-22"
        rx="1.7"
        ry="2.3"
        fill={tone.ink}
        stroke="none"
      />
      <path d="M14-28q3.5-2 7-.5" fill="none" strokeWidth="1.8" />
      <path d="M15.5-8.5q4 2.4 8-.5" fill="none" strokeWidth="1.8" />
      {who === "a" ? (
        <>
          <path
            d="M-10.5-24c-1.5 6-1 11 1.5 16l5-2.5c-2-4-2.5-8-1.5-13.5z"
            fill={tone.ink}
          />
          <path
            d="M-11-24C-10-37 0-43 9-43c10 0 16 7 16.5 16z"
            fill={tone.deep}
          />
          <path d="M20-29h15q3.5.5 1 3.5l-16 1z" fill={tone.deep} />
          <circle cx="7" cy="-35" r="2.6" fill={tone.white} strokeWidth="1.4" />
        </>
      ) : (
        <>
          <circle cx="-5" cy="-40" r="7.5" fill={tone.ink} />
          <path
            d="M-9-8C-14-22-10-39 6-41c12-1 20 7 19.5 17-6-6-15-7-22-3-3 7-5 14-12.5 19z"
            fill={tone.ink}
          />
          <circle cx="1" cy="-12" r="1.8" fill={tone.amber} strokeWidth="1" />
        </>
      )}
    </>
  );
}

function Held({ tool }: { tool: Tool }) {
  switch (tool) {
    case "wrench":
      return (
        <g className="crew-tool">
          <rect
            x="-2.6"
            y="3"
            width="5.2"
            height="28"
            rx="2.6"
            fill={tone.steel}
          />
          <circle cy="36" r="7" fill={tone.steel} />
          <path d="M-2.6 43.5 0 37l2.6 6.5z" fill={tone.white} />
        </g>
      );
    case "screwdriver":
      return (
        <g className="crew-tool">
          <path d="M0 16v19" fill="none" strokeWidth="2.8" />
          <rect x="-4" y="2" width="8" height="15" rx="3" fill={tone.coral} />
          <g className="crew-sparks" transform="translate(0 40)">
            <Spark />
          </g>
        </g>
      );
    case "meter":
      return (
        <g className="crew-tool">
          <path d="M3 22q8 9 3 22" fill="none" />
          <path d="M4.5 44l1.5 6 1.5-6z" fill={tone.coral} />
          <rect
            x="-9"
            y="-4"
            width="18"
            height="26"
            rx="3.5"
            fill={tone.amber}
          />
          <rect x="-6" y="0" width="12" height="7" rx="1" fill={tone.sky} />
          <circle cy="14" r="3.2" fill={tone.white} />
          <g className="crew-sparks" transform="translate(6 52)">
            <Spark />
          </g>
        </g>
      );
    case "tablet":
      return (
        <g transform="translate(-3 -4)">
          <rect
            x="-4"
            y="-38"
            width="32"
            height="42"
            rx="4"
            fill={tone.white}
          />
          <rect x="0" y="-34" width="24" height="28" rx="2" fill={tone.sky} />
          <path d="M4-28h14M4-22h9" fill="none" strokeWidth="1.6" />
          <path
            className="fx-broken"
            d="M4-15h16"
            fill="none"
            stroke={tone.coral}
            strokeWidth="2.4"
          />
          <path
            className="fx-fixed unflip"
            d="M6-15.5l3.5 3.5 7-7"
            fill="none"
            stroke={tone.green}
            strokeWidth="2.6"
          />
        </g>
      );
    case "cloth":
      return (
        <path d="M-8 2c5 3 11 3 16 0l2 15c-6 3-14 3-20 0z" fill={tone.amber} />
      );
    case "remote":
      return (
        <g>
          <rect x="-4.5" y="-2" width="9" height="28" rx="3" fill={tone.ink} />
          <circle cy="20" r="2" fill={tone.coral} stroke="none" />
          <path
            className="crew-signal"
            d="M-6 33q6 5 12 0M-10 39q10 8 20 0"
            fill="none"
            stroke={tone.blue}
          />
        </g>
      );
    case "mug":
      return (
        <g transform="translate(4 -20)">
          <path
            className="fx-fixed story-rise"
            d="M6-4q-4-5 0-9t0-9M11-6q-3-4 0-7t0-7"
            fill="none"
            stroke={tone.steel}
          />
          <path
            d="M0 0h16v15a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5z"
            fill={tone.white}
          />
          <path d="M16 4a4.5 4.5 0 0 1 0 9" fill="none" />
          <path d="M0 6h16v4H0z" fill={tone.coral} stroke="none" />
        </g>
      );
    default:
      return null;
  }
}

/** A little star of sparks at a tool's tip, while the repair is under way. */
function Spark() {
  return (
    <g className="crew-spark" stroke="none">
      <path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2z" fill={tone.amber} />
      <circle cx="9" cy="-7" r="1.8" fill={tone.coral} />
      <circle cx="-8" cy="7" r="1.5" fill={tone.amber} />
    </g>
  );
}

/** The red toolbox, as the lead carries it or as it sits on the floor. */
export function Toolbox({ open = false }: { open?: boolean }) {
  return (
    <>
      {open ? (
        <>
          <path
            d="M-12 5-8-12"
            fill="none"
            strokeWidth="3"
            stroke={tone.steel}
          />
          <rect x="2" y="-10" width="6" height="16" rx="2" fill={tone.amber} />
        </>
      ) : (
        <path d="M-8 6V2a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4" fill="none" />
      )}
      <rect x="-22" y="5" width="44" height="26" rx="4" fill={tone.coral} />
      <path d="M-22 13h44" fill="none" />
      <rect x="-4" y="10" width="8" height="7" rx="1.5" fill={tone.amber} />
    </>
  );
}

function Technician({
  who,
  x,
  tool,
  carrying = false,
}: {
  who: Who;
  x: number;
  tool: Tool;
  carrying?: boolean;
}) {
  const look = looks[who];
  const lean = { transform: `rotate(var(--${who}-lean))` };
  return (
    <g className={`crew crew-${who}`} transform={`translate(${x} ${FLOOR})`}>
      <g style={{ transform: `translateX(var(--${who}-x))` }}>
        <ellipse
          cx="3"
          rx="34"
          ry="4.5"
          fill={tone.ink}
          opacity=".1"
          stroke="none"
        />
        <g
          style={{
            transform: `scaleX(var(--${who}-turn)) translateY(var(--${who}-y))`,
          }}
        >
          <g transform="translate(0 -122)">
            <g style={lean}>
              <Arm who={who} side="b">
                {carrying && (
                  <g className="crew-toolbox">
                    <Toolbox />
                  </g>
                )}
              </Arm>
            </g>
            <Leg who={who} side="b" />
            <Leg who={who} side="f" />
            <path d="M-17-6h38v10c-6 8-32 8-38 0z" fill={look.trousers} />
            <g style={lean}>
              <g className="crew-breathe">
                <Torso who={who} />
                <Joint x={6} y={-74} angle={`--${who}-head`}>
                  <Head who={who} />
                </Joint>
              </g>
              <Arm who={who} side="f">
                <Held tool={tool} />
              </Arm>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

/**
 * The crew for one room. Both walk in together by --walk-x; the lead's
 * toolbox swaps from hand to floor by --carry.
 */
export function Crew({ kind }: { kind: StationKind }) {
  const at = crewAt[kind];
  return (
    <g className="crew-walk">
      {kind !== "home" && (
        <g
          className="crew-floor-toolbox"
          transform={`translate(${at.lead + (toolboxAt[kind] ?? -40)} ${FLOOR - 31})`}
        >
          <Toolbox open />
        </g>
      )}
      <Technician who="b" x={at.helper} tool={kit[kind].helper} />
      <Technician who="a" x={at.lead} tool={kit[kind].lead} carrying />
    </g>
  );
}
