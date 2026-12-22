import type { CSSProperties, ReactNode } from "react";
import { Crew, tone } from "./repair-crew";
import {
  FLOOR,
  SCENE_HEIGHT,
  SCENE_WIDTH,
  type StationKind,
} from "@/lib/story-motion";

/**
 * One room's scene for the repair story, drawn in line art: every shape takes
 * its outline from the scene's stroke, the floor is a single line, and the
 * background is the panel's own. Each appliance has a broken layer
 * (fx-broken) and a fixed layer (fx-fixed) that CSS fades as the repair
 * finishes; doors, lids and parts move by custom properties the story sets.
 */

/** A transform written as CSS, about a point given in scene units. */
function about(x: number, y: number, transform: string): CSSProperties {
  return { transformOrigin: `${x}px ${y}px`, transform };
}

type Speck = [x: number, y: number, kind: "ring" | "dot", colour?: string];

/** Small rings and dots that drift around a scene. */
function Specks({ items }: { items: Speck[] }) {
  return (
    <g className="story-specks">
      {items.map(([x, y, kind, colour], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="story-float" style={{ animationDelay: `${-i * 1.3}s` }}>
            {kind === "ring" ? (
              <circle r="6.5" fill="none" stroke={colour ?? tone.ink} />
            ) : (
              <circle r="4.5" fill={colour ?? tone.blue} stroke="none" />
            )}
          </g>
        </g>
      ))}
    </g>
  );
}

function Plant({ x, y = FLOOR, s = 1 }: { x: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform="translate(0 -32)">
        <g className="story-sway">
          <path d="M0 0C-20-20-26-52-10-78 0-52 4-26 0 0z" fill={tone.sky} />
          <path d="M0 0C14-28 30-44 30-70 12-58 2-34 0 0z" fill={tone.blue} />
          <path d="M0 0C-4-30 2-62 14-88 20-58 12-28 0 0z" fill={tone.white} />
          <path d="M0 0C-12-12-30-18-42-16-30-2-14 2 0 0z" fill={tone.deep} />
        </g>
      </g>
      <path d="M-17-34h34l-5 34h-24z" fill={tone.white} />
      <path d="M-16.4-25h32.8" fill="none" />
    </g>
  );
}

/** A coral "!" while broken that pops into a green tick once fixed. */
function Badge({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="fx-broken">
        <g className="story-bob">
          <circle r="12" fill={tone.coral} />
          <path d="M0-6v6" fill="none" stroke={tone.white} strokeWidth="2.8" />
          <circle cy="5" r="1.6" fill={tone.white} stroke="none" />
        </g>
      </g>
      <g className="fx-fixed">
        <g className="story-pop">
          <circle r="12" fill={tone.green} />
          <path
            className="unflip"
            d="M-5 0l3.5 3.5 6.5-7"
            fill="none"
            stroke={tone.white}
            strokeWidth="2.8"
          />
        </g>
      </g>
    </g>
  );
}

function Label({
  x,
  y,
  children,
  colour,
  size = 11,
  className = "",
}: {
  x: number;
  y: number;
  children: ReactNode;
  colour: string;
  size?: number;
  className?: string;
}) {
  return (
    <text
      x={x}
      y={y}
      className={`unflip ${className}`}
      fill={colour}
      stroke="none"
      fontSize={size}
      textAnchor="middle"
    >
      {children}
    </text>
  );
}

function Frame({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="64" height="50" rx="3" fill={tone.white} />
      <rect x="7" y="7" width="50" height="36" fill={tone.mist} />
      <circle cx="44" cy="17" r="5" fill={tone.amber} />
      <path d="M7 43 23 26l11 11 7-6 16 12z" fill={tone.blue} />
    </g>
  );
}

function Clock({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="20" fill={tone.white} />
      <circle r="15" fill={tone.mist} stroke="none" />
      <path d="M0-10V0l7 4" fill="none" />
      <g className="story-tick">
        <path d="M0 0v12" fill="none" stroke={tone.coral} strokeWidth="1.6" />
      </g>
    </g>
  );
}

function Home() {
  return (
    <>
      <Specks
        items={[
          [92, 92, "ring"],
          [150, 140, "dot", tone.amber],
          [702, 70, "dot", tone.coral],
          [760, 122, "ring", tone.blue],
          [40, 330, "dot", tone.blue],
        ]}
      />
      {/* The way to your door, and the pin at the end of it. */}
      <path
        className="story-route"
        d="M24 300C90 170 210 230 300 160S450 92 528 118"
        fill="none"
        stroke={tone.blue}
        strokeDasharray="1 11"
        strokeWidth="3"
      />
      <g transform="translate(552 150)">
        <g className="story-float">
          <path
            d="M0-44c-13 0-22 9.5-22 21.5C-22-7 0 10 0 10S22-7 22-22.5C22-34.5 13-44 0-44z"
            fill={tone.coral}
          />
          <circle cy="-23" r="8" fill={tone.white} />
        </g>
      </g>
      {/* Porch, door and steps. */}
      <path d="M484 238 552 196l68 42z" fill={tone.wood} />
      <rect x="500" y="238" width="104" height="212" rx="3" fill={tone.white} />
      <rect x="512" y="250" width="80" height="196" rx="3" fill={tone.blue} />
      <circle cx="552" cy="292" r="14" fill={tone.sky} />
      <path d="M552 278v28M538 292h28" fill="none" strokeWidth="1.6" />
      <rect
        x="524"
        y="324"
        width="56"
        height="44"
        rx="3"
        fill="none"
        stroke={tone.deep}
      />
      <rect
        x="524"
        y="380"
        width="56"
        height="52"
        rx="3"
        fill="none"
        stroke={tone.deep}
      />
      <circle cx="582" cy="372" r="4.5" fill={tone.amber} />
      <path d="M492 450l8-6h104l8 6" fill={tone.wood} />
      {/* Lamp, house number and a window box. */}
      <path d="M628 252h10v10h-10z" fill={tone.ink} />
      <path d="M624 262h18l-3 20h-12z" fill={tone.white} />
      <circle
        className="story-glow"
        cx="633"
        cy="276"
        r="5"
        fill={tone.amber}
        stroke="none"
      />
      <rect x="620" y="312" width="28" height="20" rx="3" fill={tone.white} />
      <Label x={634} y={326} colour={tone.deep} size={11}>
        24
      </Label>
      <rect x="664" y="254" width="104" height="96" rx="4" fill={tone.white} />
      <rect x="672" y="262" width="88" height="80" fill={tone.sky} />
      <path d="M716 262v80M672 302h88" fill="none" />
      <path
        d="M680 334 704 270M700 334 712 302"
        fill="none"
        stroke={tone.white}
        strokeWidth="3"
      />
      <rect x="656" y="350" width="120" height="16" rx="3" fill={tone.wood} />
      <circle cx="680" cy="346" r="6" fill={tone.coral} />
      <circle cx="704" cy="344" r="7" fill={tone.amber} />
      <circle cx="730" cy="346" r="6" fill={tone.coral} />
      <circle cx="752" cy="345" r="6" fill={tone.amber} />
      <Plant x={634} s={0.9} />
    </>
  );
}

function Washer() {
  return (
    <>
      <Specks
        items={[
          [120, 110, "ring"],
          [190, 70, "dot", tone.amber],
          [744, 150, "ring", tone.blue],
          [700, 96, "dot", tone.coral],
        ]}
      />
      <Frame x={250} y={150} />
      {/* A shelf of laundry things. */}
      <path d="M594 240h112M604 240v10M696 240v10" fill="none" />
      <path d="M610 240v-28q0-6 6-6h10q6 0 6 6v28z" fill={tone.sky} />
      <rect x="616" y="196" width="10" height="10" rx="2" fill={tone.blue} />
      <rect x="648" y="216" width="40" height="24" rx="2" fill={tone.amber} />
      <path d="M656 228h24" fill="none" />
      {/* The washing machine. */}
      <rect
        x="560"
        y="300"
        width="132"
        height="146"
        rx="10"
        fill={tone.white}
      />
      <path d="M560 328h132" fill="none" />
      <rect x="572" y="308" width="42" height="13" rx="3" fill={tone.sky} />
      <Label
        x={593}
        y={318.5}
        colour={tone.coral}
        size={10}
        className="fx-broken story-blink"
      >
        E3
      </Label>
      <Label
        x={593}
        y={318.5}
        colour={tone.green}
        size={10}
        className="fx-fixed"
      >
        ON
      </Label>
      <circle cx="650" cy="314" r="3" fill={tone.blue} stroke="none" />
      <circle cx="674" cy="314" r="7" fill={tone.white} />
      <path d="M674 314l3.5-4.5" fill="none" />
      <path d="M574 446v5M678 446v5" fill="none" strokeWidth="4" />
      {/* The drum, behind the door. */}
      <circle cx="626" cy="388" r="40" fill={tone.mist} />
      <circle cx="626" cy="388" r="31" fill={tone.deep} />
      <g transform="translate(626 388)">
        <g className="story-spin anim-fixed">
          <path d="M-18-4q4-14 18-10l-2 12q-9 4-16-2z" fill={tone.amber} />
          <path d="M2 4q12-4 16 8l-12 6q-6-4-4-14z" fill={tone.coral} />
          <circle cx="-8" cy="12" r="7" fill={tone.sky} />
        </g>
      </g>
      {/* The door swings open on its hinge for the repair. */}
      <g style={about(584, 388, "scaleX(calc(1 - var(--open) * 0.8))")}>
        <circle cx="626" cy="388" r="42" fill={tone.white} />
        <circle cx="626" cy="388" r="31" fill={tone.sky} fillOpacity=".5" />
        <path
          d="M606 374q7-11 20-12"
          fill="none"
          stroke={tone.white}
          strokeWidth="3.5"
        />
        <rect
          x="662"
          y="378"
          width="7"
          height="20"
          rx="3.5"
          fill={tone.steel}
        />
      </g>
      <Badge x={692} y={292} />
      {/* The leak, and the puddle the helper wipes away. */}
      <g style={about(470, 451, "scale(var(--wipe))")}>
        <ellipse cx="470" cy="451" rx="104" ry="6.5" fill={tone.sky} />
      </g>
      <path
        className="fx-broken story-drip"
        d="M590 446q-3 5 0 7 3-2 0-7z"
        fill={tone.sky}
      />
      <g className="fx-fixed">
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            className="story-bubble anim-fixed"
            style={{ animationDelay: `${-i * 0.7}s` }}
            cx={600 + i * 26}
            cy="290"
            r={4 + (i % 2) * 2}
            fill={tone.white}
          />
        ))}
      </g>
      {/* A laundry basket. */}
      <path d="M710 450l-7-44h72l-7 44z" fill={tone.wood} />
      <path d="M708 420h62M710 434h58" fill="none" />
      <path d="M712 406q8-14 22-8 10-10 24-2 8 2 10 10z" fill={tone.sky} />
    </>
  );
}

function Fridge() {
  return (
    <>
      <Specks
        items={[
          [110, 120, "ring", tone.blue],
          [170, 80, "dot", tone.coral],
          [760, 110, "dot", tone.amber],
          [744, 180, "ring"],
        ]}
      />
      <Clock x={250} y={150} />
      {/* Heat shimmers off a fridge that's not cooling. */}
      <g className="fx-broken">
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            className="story-rise"
            style={{ animationDelay: `${-i * 0.6}s` }}
            d={`M${614 + i * 26} 192q-5-7 0-14t0-14`}
            fill="none"
            stroke={tone.coral}
          />
        ))}
      </g>
      <rect
        x="580"
        y="204"
        width="124"
        height="246"
        rx="10"
        fill={tone.white}
      />
      <path d="M580 286h124" fill="none" />
      <rect x="589" y="220" width="7" height="50" rx="3.5" fill={tone.steel} />
      <rect x="622" y="222" width="54" height="30" rx="5" fill={tone.sky} />
      <Label
        x={649}
        y={242}
        colour={tone.coral}
        size={14}
        className="fx-broken"
      >
        12°
      </Label>
      <Label x={649} y={242} colour={tone.blue} size={14} className="fx-fixed">
        4°
      </Label>
      <g className="fx-fixed">
        {[
          [606, 236],
          [690, 216],
          [694, 266],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path
              className="story-twinkle"
              style={{ animationDelay: `${-i * 0.5}s` }}
              d="M0-7v14M-6-3.5l12 7M-6 3.5l12-7"
              fill="none"
              stroke={tone.blue}
              strokeWidth="1.8"
            />
          </g>
        ))}
      </g>
      {/* Inside the fridge, seen when the door opens. */}
      <rect x="586" y="291" width="112" height="153" rx="4" fill={tone.mist} />
      <path d="M586 340h112M586 392h112" fill="none" />
      <path d="M598 340v-28q0-5 5-5h4q5 0 5 5v28z" fill={tone.sky} />
      <circle cx="634" cy="331" r="9" fill={tone.coral} />
      <path d="M652 340l14-16 14 16z" fill={tone.amber} />
      <rect x="600" y="370" width="30" height="22" rx="3" fill={tone.white} />
      <rect x="640" y="364" width="22" height="28" rx="4" fill={tone.green} />
      <path d="M598 444q20-26 46-18 26-10 48 18z" fill={tone.green} />
      {/* The door, hinged on the right. */}
      <g style={about(704, 368, "scaleX(calc(1 - var(--open) * 0.86))")}>
        <rect
          x="580"
          y="288"
          width="124"
          height="162"
          rx="8"
          fill={tone.white}
        />
        <rect
          x="589"
          y="302"
          width="7"
          height="66"
          rx="3.5"
          fill={tone.steel}
        />
        <path
          d="M660 314c-4-6-12-2-8 4l8 8 8-8c4-6-4-10-8-4z"
          fill={tone.coral}
        />
      </g>
      <path d="M592 450v1M692 450v1" fill="none" strokeWidth="4" />
      <Badge x={704} y={200} />
      <Plant x={752} s={0.95} />
    </>
  );
}

function AirConditioner() {
  // The stepladder's rails, and where its steps meet them.
  const front = (y: number) => 480 + ((FLOOR - y) * 38) / 128;
  const back = (y: number) => 576 - ((FLOOR - y) * 34) / 128;
  return (
    <>
      <Specks
        items={[
          [90, 90, "ring"],
          [160, 140, "dot", tone.amber],
          [740, 60, "dot", tone.coral],
          [770, 230, "ring", tone.blue],
        ]}
      />
      <Frame x={190} y={176} />
      {/* A thermometer on the wall, hot then comfortable. */}
      <g transform="translate(330 170)">
        <rect x="-7" y="-36" width="14" height="60" rx="7" fill={tone.white} />
        <circle cy="26" r="10" fill={tone.white} />
        <circle cy="26" r="6" fill={tone.coral} stroke="none" />
        <rect
          className="fx-broken"
          x="-3"
          y="-28"
          width="6"
          height="52"
          rx="3"
          fill={tone.coral}
          stroke="none"
        />
        <rect
          className="fx-fixed"
          x="-3"
          y="2"
          width="6"
          height="22"
          rx="3"
          fill={tone.blue}
          stroke="none"
        />
      </g>
      {/* The indoor unit; its front lifts to reach the filter. */}
      <rect x="436" y="90" width="232" height="72" rx="16" fill={tone.white} />
      <rect x="448" y="100" width="208" height="36" rx="6" fill={tone.sky} />
      <path
        d="M460 104v28M476 104v28M492 104v28M508 104v28M524 104v28M540 104v28M556 104v28M572 104v28M588 104v28M604 104v28M620 104v28M636 104v28"
        fill="none"
        strokeWidth="1.2"
      />
      <g style={about(552, 92, "scaleY(calc(1 - var(--open) * 0.75))")}>
        <rect
          x="438"
          y="92"
          width="228"
          height="48"
          rx="14"
          fill={tone.white}
        />
        <path d="M458 116h70" fill="none" strokeWidth="1.6" />
      </g>
      <path d="M452 150h200" fill="none" />
      <rect x="610" y="108" width="40" height="18" rx="3" fill={tone.mist} />
      <Label
        x={630}
        y={121}
        colour={tone.coral}
        size={10}
        className="fx-broken"
      >
        31°
      </Label>
      <Label x={630} y={121} colour={tone.blue} size={10} className="fx-fixed">
        22°
      </Label>
      <circle
        className="fx-broken story-blink"
        cx="648"
        cy="150"
        r="3.5"
        fill={tone.coral}
        stroke="none"
      />
      <circle
        className="fx-fixed"
        cx="648"
        cy="150"
        r="3.5"
        fill={tone.green}
        stroke="none"
      />
      <Badge x={668} y={84} />
      {/* Drips while broken, cool air once it's fixed. */}
      {[0, 1].map((i) => (
        <path
          key={i}
          className="fx-broken story-drip"
          style={{ animationDelay: `${-i * 0.8}s` }}
          d={`M${470 + i * 30} 164q-3 5 0 7 3-2 0-7z`}
          fill={tone.sky}
        />
      ))}
      <g className="fx-fixed">
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            className="story-flow anim-fixed"
            style={{ animationDelay: `${-i * 0.4}s` }}
            d={`M${478 + i * 46} 170q12 14 0 28t0 28`}
            fill="none"
            stroke={tone.blue}
            strokeDasharray="8 10"
          />
        ))}
      </g>
      {/* The stepladder. */}
      <path
        d={`M480 ${FLOOR}L518 322M576 ${FLOOR}L542 322`}
        fill="none"
        strokeWidth="3.4"
      />
      {[418, 386, 354].map((y) => (
        <rect
          key={y}
          x={front(y) - 2}
          y={y - 3}
          width={back(y) - front(y) + 4}
          height="6"
          rx="2"
          fill={tone.amber}
        />
      ))}
      <rect x="512" y="314" width="36" height="9" rx="2" fill={tone.amber} />
      <Plant x={740} s={1.05} />
    </>
  );
}

function Television() {
  return (
    <>
      <Specks
        items={[
          [110, 100, "ring", tone.blue],
          [176, 150, "dot", tone.coral],
          [766, 80, "ring"],
          [720, 190, "dot", tone.amber],
        ]}
      />
      <Frame x={176} y={170} />
      {/* The console, the set-top box and its cable. */}
      <rect x="498" y="388" width="266" height="56" rx="6" fill={tone.wood} />
      <path d="M587 388v56M676 388v56" fill="none" />
      <path d="M534 414h18M620 414h18M712 414h18" fill="none" strokeWidth="3" />
      <path d="M510 444v6M752 444v6" fill="none" strokeWidth="4" />
      <rect x="512" y="370" width="58" height="18" rx="3" fill={tone.ink} />
      <circle
        className="fx-broken story-blink"
        cx="560"
        cy="379"
        r="2.6"
        fill={tone.coral}
        stroke="none"
      />
      <circle
        className="fx-fixed"
        cx="560"
        cy="379"
        r="2.6"
        fill={tone.green}
        stroke="none"
      />
      <path d="M548 370q-6-16 10-30" fill="none" />
      {/* The television. */}
      <path d="M626 372h40l8 16h-56z" fill={tone.white} />
      <rect x="540" y="248" width="212" height="126" rx="8" fill={tone.ink} />
      <rect x="549" y="257" width="194" height="108" rx="3" fill={tone.sky} />
      <g className="fx-broken">
        <g className="story-static">
          {[268, 280, 292, 304, 316, 328, 340, 352].map((y, i) => (
            <path
              key={y}
              d={`M${560 + (i % 3) * 8} ${y}h${40 + (i % 2) * 26}m14 0h${30 + (i % 3) * 18}m12 0h24`}
              fill="none"
              stroke={tone.steel}
              strokeWidth="3"
            />
          ))}
        </g>
      </g>
      <g className="fx-fixed">
        <rect
          x="549"
          y="257"
          width="194"
          height="108"
          rx="3"
          fill={tone.mist}
          stroke="none"
        />
        <circle
          className="story-glow"
          cx="700"
          cy="292"
          r="15"
          fill={tone.amber}
        />
        <path d="M549 336q44-36 92-8t102-6v43H549z" fill={tone.blue} />
        <path d="M600 365q40-30 90-20t53-2v22z" fill={tone.deep} />
        <path d="M578 290q4-10 14-8 6-8 16-2 10 0 10 10z" fill={tone.white} />
      </g>
      <Badge x={752} y={244} />
      <Plant x={786} s={0.8} />
    </>
  );
}

function Microwave() {
  return (
    <>
      <Specks
        items={[
          [100, 110, "ring"],
          [164, 70, "dot", tone.blue],
          [760, 100, "ring", tone.blue],
          [712, 60, "dot", tone.coral],
        ]}
      />
      {/* A spice shelf and a hanging rail. */}
      <path d="M560 192h150M574 192v8M696 192v8" fill="none" />
      <rect x="578" y="170" width="16" height="22" rx="3" fill={tone.coral} />
      <rect x="600" y="164" width="16" height="28" rx="3" fill={tone.amber} />
      <rect x="622" y="172" width="16" height="20" rx="3" fill={tone.green} />
      <path d="M220 150h120" fill="none" />
      <path d="M244 150v30a8 8 0 0 0 16 0" fill="none" />
      <path d="M286 150v26" fill="none" />
      <ellipse cx="286" cy="186" rx="9" ry="11" fill={tone.steel} />
      <path d="M318 150v40" fill="none" />
      <path d="M312 190h12l-2 12h-8z" fill={tone.amber} />
      {/* The counter. */}
      <rect x="520" y="328" width="262" height="12" rx="3" fill={tone.wood} />
      <rect x="528" y="340" width="246" height="106" rx="4" fill={tone.white} />
      <path d="M651 340v106" fill="none" />
      <path d="M640 362v24M662 362v24" fill="none" strokeWidth="4" />
      <path d="M534 446v4M768 446v4" fill="none" strokeWidth="4" />
      {/* The microwave. */}
      <g className="fx-broken">
        {[0, 1].map((i) => (
          <path
            key={i}
            className="story-rise"
            style={{ animationDelay: `${-i * 0.9}s` }}
            d={`M${640 + i * 34} 236q-6-8 0-14t0-14`}
            fill="none"
            stroke={tone.steel}
            strokeWidth="3"
          />
        ))}
      </g>
      <rect x="556" y="242" width="170" height="86" rx="10" fill={tone.white} />
      <rect x="568" y="254" width="104" height="62" rx="5" fill={tone.sky} />
      <rect
        className="fx-fixed"
        x="568"
        y="254"
        width="104"
        height="62"
        rx="5"
        fill={tone.amber}
        fillOpacity=".45"
      />
      <path d="M582 306h76" fill="none" />
      <path d="M604 306a16 10 0 0 0 32 0z" fill={tone.coral} />
      <path
        className="fx-fixed story-rise anim-fixed"
        d="M614 296q-4-6 0-11t0-11M626 296q-4-6 0-11t0-11"
        fill="none"
        stroke={tone.white}
      />
      <rect x="682" y="254" width="34" height="62" rx="4" fill={tone.mist} />
      <rect x="686" y="259" width="26" height="14" rx="2" fill={tone.ink} />
      <Label
        x={699}
        y={270}
        colour={tone.coral}
        size={9}
        className="fx-broken story-blink"
      >
        E1
      </Label>
      <Label x={699} y={270} colour={tone.green} size={9} className="fx-fixed">
        0:30
      </Label>
      <circle cx="692" cy="284" r="3" fill={tone.white} />
      <circle cx="706" cy="284" r="3" fill={tone.white} />
      <circle cx="692" cy="298" r="3" fill={tone.white} />
      <circle cx="706" cy="298" r="3" fill={tone.amber} />
      <Badge x={728} y={238} />
      <g className="fx-fixed">
        <g className="story-pop">
          <Label x={612} y={226} colour={tone.amber} size={16}>
            ding!
          </Label>
        </g>
      </g>
    </>
  );
}

function Purifier() {
  return (
    <>
      <Specks
        items={[
          [100, 90, "ring", tone.blue],
          [170, 140, "dot", tone.amber],
          [770, 110, "ring"],
          [740, 60, "dot", tone.coral],
        ]}
      />
      <Frame x={176} y={150} />
      {/* The counter under the purifier. */}
      <rect x="540" y="352" width="246" height="12" rx="3" fill={tone.wood} />
      <rect x="548" y="364" width="230" height="82" rx="4" fill={tone.white} />
      <path d="M663 364v82" fill="none" />
      <path d="M652 384v22M674 384v22" fill="none" strokeWidth="4" />
      <path d="M554 446v4M772 446v4" fill="none" strokeWidth="4" />
      <g transform="translate(0 -18)">
        {/* The old filter comes up out of the top while the lid is off. */}
        <g style={{ transform: "translateY(calc(var(--part) * -48px))" }}>
          <rect x="618" y="178" width="40" height="48" rx="6" fill={tone.sky} />
          <path
            d="M622 190h32M622 200h32M622 210h32"
            fill="none"
            strokeWidth="1.4"
          />
        </g>
        <rect
          x="594"
          y="176"
          width="88"
          height="148"
          rx="14"
          fill={tone.white}
        />
        <rect x="608" y="218" width="60" height="62" rx="6" fill={tone.mist} />
        <path
          d="M608 250q15-6 30 0t30 0v24a6 6 0 0 1-6 6h-48a6 6 0 0 1-6-6z"
          fill={tone.sky}
        />
        <path d="M638 294q-6 8 0 12 6-4 0-12z" fill={tone.blue} />
        <circle
          className="fx-broken story-blink"
          cx="662"
          cy="300"
          r="3.5"
          fill={tone.coral}
          stroke="none"
        />
        <circle
          className="fx-fixed"
          cx="662"
          cy="300"
          r="3.5"
          fill={tone.green}
          stroke="none"
        />
        <g style={{ transform: "translateY(calc(var(--open) * -34px))" }}>
          <rect
            x="590"
            y="170"
            width="96"
            height="26"
            rx="12"
            fill={tone.blue}
          />
        </g>
        <Badge x={690} y={168} />
        <path d="M632 324v8h14v4" fill="none" strokeWidth="5" />
      </g>
      {/* The drops, and the glass filling up. */}
      <g className="fx-fixed">
        {[0, 1].map((i) => (
          <path
            key={i}
            className="story-drip anim-fixed"
            style={{ animationDelay: `${-i * 0.5}s` }}
            d="M646 320q-3 5 0 7 3-2 0-7z"
            fill={tone.blue}
            stroke="none"
          />
        ))}
      </g>
      <path d="M634 352l-3-24h30l-3 24z" fill={tone.white} />
      <path
        style={about(646, 350.5, "scaleY(var(--fill))")}
        d="M635.4 350.5l-2-18.5h25.2l-2 18.5z"
        fill={tone.sky}
        stroke="none"
      />
      <Plant x={756} y={352} s={0.7} />
    </>
  );
}

const scenes: Record<StationKind, () => ReactNode> = {
  home: Home,
  washer: Washer,
  fridge: Fridge,
  ac: AirConditioner,
  tv: Television,
  oven: Microwave,
  purifier: Purifier,
};

/**
 * Where each scene's drawing starts, in scene units from the top, over every
 * move its crew makes and with room for the loops that float upwards. On
 * phones the scene sits below its text, and the empty sky above this line is
 * trimmed off (see the stacked layout in globals.css).
 */
export const sceneTop: Record<StationKind, number> = {
  home: 88,
  washer: 136,
  fridge: 116,
  ac: 58,
  tv: 152,
  oven: 136,
  purifier: 98,
};

export function RoomScene({
  kind,
  flipped = false,
}: {
  kind: StationKind;
  /** Mirrored, so the crew comes in from the right-hand screen edge. */
  flipped?: boolean;
}) {
  const Scene = scenes[kind];
  return (
    <svg
      className={`story-scene${flipped ? " is-flipped" : ""}`}
      viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
      focusable="false"
    >
      {/* The floor runs on past the scene to the screen edge the crew
          comes from: the left, or the right at the front door. */}
      <path
        d={
          kind === "home"
            ? `M20 ${FLOOR}H${SCENE_WIDTH + 3000}`
            : `M-3000 ${FLOOR}H${SCENE_WIDTH - 20}`
        }
        fill="none"
      />
      <Scene />
      <Crew kind={kind} />
    </svg>
  );
}
