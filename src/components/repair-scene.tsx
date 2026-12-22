/**
 * The scene behind the repair story: a row of rooms, one per station, and the
 * crew in front. Each appliance has a broken layer (fx-broken) and a fixed
 * layer (fx-fixed) that CSS fades with the repair's progress.
 */
import { Crew } from "./repair-crew";
import { STATION_WIDTH, type StationKind } from "@/lib/story-motion";

const FLOOR = 432;

const walls: Record<StationKind, string> = {
  home: "#f4eee6",
  washer: "#eaf1fa",
  fridge: "#eff4f1",
  ac: "#eef1fa",
  tv: "#f3efe9",
  oven: "#edf3f9",
  purifier: "#eef5f6",
};

function Room({ kind }: { kind: StationKind }) {
  return (
    <>
      <rect width={STATION_WIDTH} height={FLOOR} fill={walls[kind]} />
      <rect y={FLOOR} width={STATION_WIDTH} height="68" fill="#eee5d8" />
      <rect y={FLOOR - 9} width={STATION_WIDTH} height="9" fill="#fff" />
      <path
        d={`M0 ${FLOOR + 30}H${STATION_WIDTH}`}
        stroke="#e3d7c7"
        strokeWidth="2"
      />
      {kind !== "home" && (
        <>
          <rect
            x="-30"
            y="118"
            width="60"
            height={FLOOR - 118}
            fill="#dfe6ef"
          />
          <path
            d={`M-36 ${FLOOR}V112h72V${FLOOR}`}
            fill="none"
            stroke="#fff"
            strokeWidth="9"
          />
        </>
      )}
    </>
  );
}

function Window({
  x,
  y,
  w = 130,
  h = 120,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#dcebfb" />
      <path
        d={`M${x + 12} ${y + h - 12}l${w * 0.55} ${-(h - 24)}`}
        stroke="#fff"
        strokeWidth="10"
        opacity=".5"
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="4"
        fill="none"
        stroke="#fff"
        strokeWidth="8"
      />
      <path
        d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`}
        stroke="#fff"
        strokeWidth="6"
      />
      <rect x={x - 10} y={y + h} width={w + 20} height="9" rx="3" fill="#fff" />
    </g>
  );
}

function Plant({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${FLOOR}) scale(${scale})`}>
      <path d="M-30-92c-26-20-22-52-4-62 4 26 12 42 4 62z" fill="#6f9b78" />
      <path d="M26-90c26-22 18-54 0-62-4 28-12 44 0 62z" fill="#5d8a68" />
      <path d="M0-100c-16-30-4-62 14-70 6 30 2 52-14 70z" fill="#7fab86" />
      <path d="M-4-96c-30-8-44-36-36-52 20 14 30 30 36 52z" fill="#8bb592" />
      <path d="M-24-50h48l-6 50h-36z" fill="#d9c1a3" />
      <rect x="-27" y="-56" width="54" height="10" rx="3" fill="#cdb393" />
    </g>
  );
}

/** A warning bubble while broken, a check once fixed. */
function Badge({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="fx-unpop">
        <g className="anim story-float">
          <circle r="14" fill="#ef6b5b" />
          <path
            d="M0-7v8"
            stroke="#fff"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle cy="6.5" r="2" fill="#fff" />
        </g>
      </g>
      <g className="fx-pop">
        <circle r="15" fill="#22a06b" />
        <path
          d="M-6.5 0l4.5 4.5 8.5-9"
          fill="none"
          stroke="#fff"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

/** A small red light that blinks while broken and turns green when fixed. */
function Light({ x, y, r = 3.5 }: { x: number; y: number; r?: number }) {
  return (
    <>
      <g className="fx-broken">
        <circle
          cx={x}
          cy={y}
          r={r}
          fill="#ef6b5b"
          className="anim story-blink"
        />
      </g>
      <circle cx={x} cy={y} r={r} fill="#22a06b" className="fx-fixed" />
    </>
  );
}

function Drips({ x, y }: { x: number; y: number }) {
  return (
    <g className="fx-broken">
      <path
        className="anim story-drip"
        d={`M${x} ${y}q4 6 0 9q-4-3 0-9z`}
        fill="#8ec5f0"
      />
      <path
        className="anim story-drip story-late"
        d={`M${x + 12} ${y}q4 6 0 9q-4-3 0-9z`}
        fill="#8ec5f0"
      />
    </g>
  );
}

function Home() {
  return (
    <>
      <path
        d="M0 140h800M0 200h800M0 260h800M0 320h800M0 380h800"
        stroke="#ebe2d5"
        strokeWidth="2"
      />
      <Window x={78} y={160} w={126} h={112} />
      <rect x="70" y="281" width="142" height="22" rx="4" fill="#c99a6b" />
      <circle cx="92" cy="278" r="9" fill="#ef8a7a" />
      <circle cx="116" cy="276" r="8" fill="#f2c14e" />
      <circle cx="166" cy="278" r="9" fill="#ef8a7a" />
      <circle cx="190" cy="276" r="7" fill="#f2c14e" />
      <path d="M80 281q20-16 40 0q20-16 40 0q20-16 44 0" fill="#7fab86" />
      <rect x="536" y="226" width="148" height={FLOOR - 226} fill="#fff" />
      <rect
        x="550"
        y="240"
        width="120"
        height={FLOOR - 240}
        rx="3"
        fill="#1155aa"
      />
      <rect x="566" y="318" width="38" height="92" rx="4" fill="#2766b8" />
      <rect x="616" y="318" width="38" height="92" rx="4" fill="#2766b8" />
      <circle
        cx="610"
        cy="280"
        r="17"
        fill="#cfe2f8"
        stroke="#2766b8"
        strokeWidth="5"
      />
      <circle cx="654" cy="348" r="5" fill="#f2c14e" />
      <rect x="544" y="427" width="132" height="12" rx="4" fill="#c49a6c" />
      <g transform="translate(712 262)">
        <rect x="-3" y="-30" width="6" height="18" fill="#2b3a4f" />
        <path d="M-14-12h28l-5 26h-18z" fill="#f2c14e" />
        <path
          d="M-9 14h18"
          stroke="#2b3a4f"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cy="2" r="22" fill="#ffd77a" opacity=".22" />
      </g>
      <Plant x={742} scale={0.85} />
      <text
        x="610"
        y="438"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fill="#8a6440"
        letterSpacing="2"
      >
        WELCOME
      </text>
    </>
  );
}

function Washer() {
  return (
    <>
      <Window x={82} y={112} />
      <rect x="652" y="262" width="132" height="8" rx="3" fill="#c9a77f" />
      <rect x="664" y="238" width="44" height="12" rx="4" fill="#f2d9b8" />
      <rect x="660" y="250" width="52" height="12" rx="4" fill="#cfe0f3" />
      <rect x="724" y="226" width="20" height="36" rx="5" fill="#7fb0e0" />
      <rect x="729" y="218" width="10" height="10" rx="2" fill="#1155aa" />
      <path d="M676 380h92l-8 52h-76z" fill="#d8b98f" />
      <path d="M682 396h80M686 412h72" stroke="#c09e73" strokeWidth="3" />
      <path d="M684 380q20-16 40-4q16-10 36 4" fill="#f4f7fb" />
      <ellipse
        className="fx-unpop"
        cx="556"
        cy={FLOOR + 6}
        rx="60"
        ry="7"
        fill="#8ec5f0"
        opacity=".75"
      />
      <rect
        x="497"
        y="316"
        width="122"
        height="116"
        rx="10"
        fill="#f9fbfd"
        stroke="#bcc8d7"
        strokeWidth="2"
      />
      <path d="M498 342h120" stroke="#bccde3" strokeWidth="2" />
      <rect x="509" y="326" width="34" height="8" rx="2" fill="#d0dceb" />
      <circle cx="598" cy="329" r="7" fill="#bdc9d8" stroke="#5f7b9f" />
      <Light x={556} y={330} />
      <circle cx="557" cy="388" r="36" fill="#bbc7d6" />
      <circle cx="557" cy="388" r="29" fill="#21334b" />
      <g className="anim anim-fixed story-spin">
        <circle cx="557" cy="388" r="23" fill="#324053" />
        <path
          d="M541 380q16 12 32 0q-4 20-16 20t-16-20z"
          fill="#f2a868"
          opacity=".9"
        />
        <path
          d="M545 372q12-8 24 0"
          stroke="#7fb0e0"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <circle
          cx="557"
          cy="388"
          r="23"
          fill="none"
          stroke="#99abc2"
          strokeWidth="2"
          strokeDasharray="6 8"
        />
      </g>
      <path
        d="M538 371a24 24 0 0 1 22-9"
        stroke="#aab9cc"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <Drips x={548} y={424} />
      <g className="fx-fixed">
        <circle
          className="anim anim-fixed story-bubble"
          cx="530"
          cy="306"
          r="5"
          fill="none"
          stroke="#9cc8f0"
          strokeWidth="2"
        />
        <circle
          className="anim anim-fixed story-bubble story-late"
          cx="586"
          cy="300"
          r="4"
          fill="none"
          stroke="#9cc8f0"
          strokeWidth="2"
        />
      </g>
      <Badge x={624} y={304} />
    </>
  );
}

function Fridge() {
  return (
    <>
      <g transform="translate(140 168)">
        <circle r="28" fill="#fff" stroke="#c9d6e6" strokeWidth="5" />
        <path
          d="M0 0V-17M0 0l12 7"
          stroke="#23354d"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <rect
        x="652"
        y="118"
        width="148"
        height="92"
        rx="6"
        fill="#fff"
        stroke="#d5dfeb"
        strokeWidth="2"
      />
      <path d="M726 118v92" stroke="#d5dfeb" strokeWidth="2" />
      <path
        d="M714 150v24M738 150v24"
        stroke="#9fb0c6"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="652" y="340" width="148" height="10" fill="#cdb89c" />
      <rect
        x="656"
        y="350"
        width="144"
        height={FLOOR - 350}
        fill="#f6f8fb"
        stroke="#d5dfeb"
        strokeWidth="2"
      />
      <path
        d="M690 310a20 12 0 0 0 40 0z"
        fill="#fff"
        stroke="#d5dfeb"
        strokeWidth="2"
      />
      <circle cx="700" cy="304" r="7" fill="#ef8a7a" />
      <circle cx="714" cy="300" r="8" fill="#f2c14e" />
      <circle cx="724" cy="306" r="6" fill="#8bb592" />
      <g className="fx-broken">
        <path
          className="anim story-rise"
          d="M548 212q6-8 0-16t0-16"
          stroke="#f2a36b"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          className="anim story-rise story-late"
          d="M572 210q6-8 0-16t0-16"
          stroke="#f2a36b"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          className="anim story-rise"
          d="M596 212q6-8 0-16t0-16"
          stroke="#f2a36b"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <rect
        x="512"
        y="220"
        width="114"
        height="212"
        rx="11"
        fill="#e2e9f2"
        stroke="#a4b4c9"
        strokeWidth="2"
      />
      <path d="M513 290h112" stroke="#a4b4c9" strokeWidth="2" />
      <path
        d="M528 240v32M528 306v52"
        stroke="#4a607c"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M610 232v188" stroke="#fff" strokeWidth="4" opacity=".7" />
      <rect x="560" y="238" width="38" height="22" rx="4" fill="#23354d" />
      <text
        className="fx-broken"
        x="579"
        y="254"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#ff8f80"
      >
        18°
      </text>
      <text
        className="fx-fixed"
        x="579"
        y="254"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#9fd3ff"
      >
        4°
      </text>
      <g className="fx-fixed">
        <path
          className="anim anim-fixed story-twinkle"
          d="M500 250l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"
          fill="#9fd3ff"
        />
        <path
          className="anim anim-fixed story-twinkle story-late"
          d="M640 300l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"
          fill="#9fd3ff"
        />
        <path
          className="anim anim-fixed story-twinkle"
          d="M644 380l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z"
          fill="#bfe3ff"
        />
      </g>
      <Badge x={630} y={214} />
    </>
  );
}

function AirConditioner() {
  return (
    <>
      <rect x="70" y="112" width="138" height="152" rx="4" fill="#dcebfb" />
      <path d="M139 112v152M70 188h138" stroke="#fff" strokeWidth="6" />
      <rect
        x="70"
        y="112"
        width="138"
        height="152"
        rx="4"
        fill="none"
        stroke="#fff"
        strokeWidth="8"
      />
      <path
        d="M58 104h162"
        stroke="#9fb0c6"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M62 104q-6 90 10 170h26q-20-80-14-170z" fill="#bcd3ef" />
      <path d="M216 104q6 90-10 170h-26q20-80 14-170z" fill="#bcd3ef" />
      <rect
        x="660"
        y="230"
        width="96"
        height="70"
        rx="4"
        fill="#fff"
        stroke="#d5dfeb"
        strokeWidth="4"
      />
      <path d="M668 290l26-30 20 18 14-12 20 24z" fill="#9fc0a8" />
      <rect
        x="766"
        y="300"
        width="26"
        height={FLOOR - 300}
        rx="4"
        fill="#c9a77f"
      />
      <rect
        x="620"
        y="372"
        width="172"
        height="34"
        rx="6"
        fill="#fff"
        stroke="#d5dfeb"
        strokeWidth="2"
      />
      <rect x="616" y="362" width="148" height="46" rx="10" fill="#bcd3ef" />
      <ellipse cx="740" cy="360" rx="22" ry="10" fill="#fff" />
      <path d="M628 408v24M780 408v24" stroke="#c9a77f" strokeWidth="6" />
      {/* The stepladder the lead climbs. */}
      <path
        d="M384 432l14-46h20l14 46"
        fill="none"
        stroke="#8fa3bd"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M392 410h32"
        stroke="#8fa3bd"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="390" y="382" width="36" height="7" rx="2" fill="#c9d4e2" />
      <rect
        x="492"
        y="140"
        width="182"
        height="74"
        rx="15"
        fill="#f9fbfd"
        stroke="#bec9d8"
        strokeWidth="2"
      />
      <path d="M502 188h162v13H502z" fill="#c2d1e5" />
      <path d="M506 193h154m-150 5h146" stroke="#738bab" strokeWidth="2" />
      <path
        d="M508 156h104"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <Light x={650} y={168} r={3} />
      <g className="fx-flap">
        <rect
          x="506"
          y="203"
          width="156"
          height="7"
          rx="3.5"
          fill="#dfe7f1"
          stroke="#a9b8cb"
        />
      </g>
      <Drips x={640} y={216} />
      <g className="fx-fixed">
        <path
          className="anim anim-fixed story-flow"
          d="M528 228c-8 12 8 16 0 27s8 16 0 27"
          stroke="#9fc8f0"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="10 7"
        />
        <path
          className="anim anim-fixed story-flow"
          d="M578 228c-8 12 8 16 0 27s8 16 0 27"
          stroke="#9fc8f0"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="10 7"
        />
        <path
          className="anim anim-fixed story-flow"
          d="M628 228c-8 12 8 16 0 27s8 16 0 27"
          stroke="#9fc8f0"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="10 7"
        />
      </g>
      <Badge x={680} y={134} />
    </>
  );
}

function Television() {
  return (
    <>
      <rect
        x="92"
        y="128"
        width="116"
        height="84"
        rx="3"
        fill="#fff"
        stroke="#d6c7b2"
        strokeWidth="5"
      />
      <path d="M100 204l30-38 22 22 16-14 32 30z" fill="#c9b08f" />
      <circle cx="180" cy="148" r="9" fill="#f2c14e" />
      <path d="M736 260v172" stroke="#2b3a4f" strokeWidth="4" />
      <path d="M712 214h48l12 48h-72z" fill="#f2d9b8" />
      <ellipse cx="736" cy="290" rx="44" ry="34" fill="#ffd77a" opacity=".2" />
      <rect x="716" y="426" width="40" height="8" rx="3" fill="#2b3a4f" />
      <rect x="466" y="372" width="218" height="60" rx="6" fill="#d7c3a5" />
      <path d="M476 400h96m10 0h92" stroke="#c4ad8b" strokeWidth="2" />
      <circle cx="526" cy="390" r="3" fill="#a58c69" />
      <circle cx="628" cy="390" r="3" fill="#a58c69" />
      <rect x="569" y="362" width="14" height="10" fill="#23354d" />
      <rect x="548" y="368" width="56" height="5" rx="2" fill="#23354d" />
      <rect x="502" y="266" width="148" height="98" rx="7" fill="#23354d" />
      <rect x="508" y="272" width="136" height="84" rx="3" fill="#0f1a28" />
      <g className="fx-fixed">
        <rect x="508" y="272" width="136" height="84" rx="3" fill="#a9cdf2" />
        <circle cx="612" cy="294" r="11" fill="#ffd27a" />
        <path d="M508 340l34-34 26 24 22-18 54 44H508z" fill="#7fb08f" />
        <path d="M508 356v-12l40-14 50 10 46-8v24z" fill="#5c9474" />
        <path
          className="anim anim-fixed story-float"
          d="M546 290q4-4 8 0q4-4 8 0"
          stroke="#2b3a4f"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <g className="fx-broken">
        <g className="anim story-static">
          <path
            d="M512 282h128M512 296h96M528 310h112M512 324h120M520 338h96M512 350h128"
            stroke="#9aaac0"
            strokeWidth="3"
            opacity=".55"
          />
        </g>
        <path
          d="M560 300l14 12-10 6 16 14"
          stroke="#ef6b5b"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Light x={576} y={360} r={2.2} />
      <Badge x={652} y={262} />
    </>
  );
}

function Microwave() {
  return (
    <>
      <rect x="84" y="250" width="120" height="8" rx="3" fill="#c9a77f" />
      <rect x="96" y="222" width="20" height="28" rx="4" fill="#f2d9b8" />
      <rect x="124" y="214" width="22" height="36" rx="4" fill="#cfe0f3" />
      <rect x="154" y="226" width="20" height="24" rx="4" fill="#e7c3a0" />
      <rect
        x="440"
        y="112"
        width="360"
        height="94"
        rx="6"
        fill="#fff"
        stroke="#d5dfeb"
        strokeWidth="2"
      />
      <path d="M560 112v94M680 112v94" stroke="#d5dfeb" strokeWidth="2" />
      <path
        d="M548 180v14M572 180v14M668 180v14M692 180v14"
        stroke="#9fb0c6"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M440 236h360M440 276h360M440 316h360M500 206v134M580 206v134M660 206v134M740 206v134"
        stroke="#dde6f0"
        strokeWidth="2"
      />
      <rect x="440" y="340" width="360" height="11" fill="#cdb89c" />
      <rect
        x="446"
        y="351"
        width="354"
        height={FLOOR - 351}
        fill="#f6f8fb"
        stroke="#d5dfeb"
        strokeWidth="2"
      />
      <path d="M560 351v81M680 351v81" stroke="#d5dfeb" strokeWidth="2" />
      <path
        d="M548 372v16M572 372v16M668 372v16M692 372v16"
        stroke="#9fb0c6"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M690 340v-24a18 18 0 0 1 36 0v24z" fill="#9fb0c6" />
      <path
        d="M726 318q12 0 12 12"
        stroke="#9fb0c6"
        strokeWidth="4"
        fill="none"
      />
      <g className="fx-broken">
        <circle
          className="anim story-rise"
          cx="512"
          cy="258"
          r="9"
          fill="#b9c3cf"
        />
        <circle
          className="anim story-rise story-late"
          cx="530"
          cy="252"
          r="7"
          fill="#c9d2dc"
        />
        <circle
          className="anim story-rise"
          cx="548"
          cy="260"
          r="6"
          fill="#b9c3cf"
        />
      </g>
      <rect
        x="488"
        y="268"
        width="138"
        height="72"
        rx="8"
        fill="#e6edf6"
        stroke="#b0bed0"
        strokeWidth="2"
      />
      <rect x="497" y="277" width="92" height="54" rx="4" fill="#23354d" />
      <g className="fx-fixed">
        <rect
          x="497"
          y="277"
          width="92"
          height="54"
          rx="4"
          fill="#ffb35c"
          opacity=".85"
        />
        <ellipse cx="543" cy="322" rx="26" ry="5" fill="#ffe1b0" />
        <path d="M530 318q13 9 26 0z" fill="#fff" />
        <path
          className="anim anim-fixed story-rise"
          d="M536 310q4-6 0-12M548 310q4-6 0-12"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <path
        d="M582 284v40"
        stroke="#bacbe1"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="596" y="279" width="22" height="12" rx="2" fill="#3f526a" />
      <text
        className="fx-broken"
        x="607"
        y="288.5"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#ff8f80"
      >
        Err
      </text>
      <text
        className="fx-fixed"
        x="607"
        y="288.5"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#9fe0bd"
      >
        OK
      </text>
      <circle cx="607" cy="304" r="5.5" fill="#b7c4d4" stroke="#8096b3" />
      <circle cx="607" cy="322" r="5.5" fill="#b7c4d4" stroke="#8096b3" />
      <Badge x={630} y={262} />
    </>
  );
}

function Purifier() {
  return (
    <>
      <Window x={82} y={118} />
      <Plant x={724} />
      <rect x="474" y="372" width="148" height="9" rx="3" fill="#d7c3a5" />
      <path d="M488 381v51M608 381v51" stroke="#c4ad8b" strokeWidth="6" />
      <rect
        x="506"
        y="206"
        width="78"
        height="118"
        rx="18"
        fill="#f4f7fb"
        stroke="#b0bdcf"
        strokeWidth="2"
      />
      <path
        d="M507 268h76v30a24 24 0 0 1-24 24h-28a24 24 0 0 1-24-24z"
        fill="#d2ddeb"
      />
      <rect x="531" y="228" width="28" height="7" rx="3" fill="#aebcce" />
      <Light x={545} y={250} r={3} />
      <path d="M540 322h12v10h-4v4h-4v-4h-4z" fill="#788fae" />
      <path
        d="M532 342h28l-3 30h-22z"
        fill="#eef6ff"
        stroke="#9fb7d4"
        strokeWidth="2"
      />
      <path
        className="fx-fill-y"
        d="M534.5 352h23l-2 18.5h-19z"
        fill="#8fc8f2"
        opacity=".85"
      />
      <g className="fx-broken">
        <path
          className="anim story-drip"
          d="M546 337q3 5 0 7q-3-2 0-7z"
          fill="#8ec5f0"
        />
      </g>
      <g className="fx-fixed">
        <path
          className="anim anim-fixed story-flow"
          d="M546 336v32"
          stroke="#8fc8f2"
          strokeWidth="3"
          strokeDasharray="10 7"
        />
      </g>
      <Badge x={590} y={202} />
    </>
  );
}

const scenes: Record<StationKind, () => React.ReactNode> = {
  home: Home,
  washer: Washer,
  fridge: Fridge,
  ac: AirConditioner,
  tv: Television,
  oven: Microwave,
  purifier: Purifier,
};

export function RepairScene({
  kinds,
  active,
}: {
  kinds: readonly StationKind[];
  active: number;
}) {
  return (
    <svg
      className="story-scene"
      viewBox={`0 0 ${STATION_WIDTH} 500`}
      focusable="false"
    >
      <g className="story-world">
        {kinds.map((kind, i) => {
          const Scene = scenes[kind];
          const state =
            i < active ? "is-done" : i === active ? "is-current" : "is-ahead";
          return (
            <g key={kind} transform={`translate(${i * STATION_WIDTH} 0)`}>
              <g className={`station station-${kind} ${state}`}>
                <Room kind={kind} />
                <Scene />
              </g>
            </g>
          );
        })}
      </g>
      <Crew />
    </svg>
  );
}
