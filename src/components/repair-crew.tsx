/**
 * The Smart Care crew: two technicians drawn facing right, feet at (0, 0).
 * Each limb is drawn hanging from its joint at its own (0, 0) so CSS can
 * rotate it from there; the story sets the angles as custom properties.
 */

const FLOOR = 432;

const colours = {
  shirt: "#1155aa",
  shirtBack: "#0c4589",
  trousers: "#24364d",
  trousersBack: "#1a283a",
  shoe: "#1c2632",
  hair: "#1d1918",
};

const people = {
  lead: { skin: "#b97a52", shade: "#9c6441" },
  helper: { skin: "#8e5a3b", shade: "#764a30" },
};

function Leg({ trousers }: { trousers: string }) {
  return (
    <>
      <rect x="-8" y="-6" width="16" height="82" rx="8" fill={trousers} />
      <path d="M-9 74h15a11 11 0 0 1 11 11v1H-9z" fill={colours.shoe} />
      <path
        d="M-8 85h24"
        stroke="#fff"
        strokeOpacity=".45"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  );
}

function Arm({
  sleeve,
  skin,
  children,
}: {
  sleeve: string;
  skin: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <rect x="-6" y="26" width="12" height="30" rx="6" fill={skin} />
      <rect x="-8" y="-7" width="16" height="40" rx="8" fill={sleeve} />
      {children}
      <circle cy="58" r="7.5" fill={skin} />
    </>
  );
}

function Wrench() {
  return (
    <g transform="translate(0 58)">
      <g className="crew-tool">
        <rect x="-3" y="-2" width="6" height="36" rx="3" fill="#97a6b9" />
        <path
          d="M-6 33a9 9 0 1 0 12 0"
          fill="none"
          stroke="#97a6b9"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <g className="crew-sparks" transform="translate(0 50)">
          <path
            d="M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2z"
            fill="#ffc94d"
            className="crew-spark"
          />
          <path
            d="M11-13l1 4 4 1-4 1-1 4-1-4-4-1 4-1z"
            fill="#ffe08a"
            className="crew-spark crew-spark-late"
          />
          <path
            d="M-12 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"
            fill="#ffb23f"
            className="crew-spark crew-spark-late"
          />
        </g>
      </g>
    </g>
  );
}

function Tablet() {
  return (
    <g transform="translate(0 58)">
      <g className="crew-tablet">
        <rect x="-6" y="-30" width="38" height="28" rx="4" fill="#23354d" />
        <rect x="-3" y="-27" width="32" height="22" rx="2" fill="#e4effd" />
        <rect x="0" y="-13" width="26" height="4" rx="2" fill="#bccde3" />
        <rect
          className="crew-tablet-bar"
          x="0"
          y="-13"
          width="26"
          height="4"
          rx="2"
          fill="#1155aa"
        />
        <path
          className="crew-tablet-check"
          d="M9-21l3 3 6-6"
          fill="none"
          stroke="#22a06b"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

function Toolbox() {
  return (
    <g transform="translate(0 58)">
      <g className="crew-toolbox">
        <path
          d="M-9 9V3a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6"
          fill="none"
          stroke="#2b3a4f"
          strokeWidth="3"
        />
        <rect x="-21" y="8" width="42" height="26" rx="4" fill="#e0524a" />
        <rect x="-21" y="15" width="42" height="4" fill="#b83d37" />
        <rect x="-4" y="13" width="8" height="8" rx="2" fill="#f4c26b" />
      </g>
    </g>
  );
}

function Face({ variant }: { variant: "lead" | "helper" }) {
  const { skin, shade } = people[variant];
  return (
    <>
      <rect x="-4" y="-164" width="12" height="16" rx="5" fill={shade} />
      <circle cx="3" cy="-179" r="21" fill={skin} />
      <ellipse cx="-8" cy="-177" rx="4.5" ry="6" fill={shade} />
      <g className="crew-eyes">
        <ellipse cx="9" cy="-181" rx="2.3" ry="3" fill="#1c2633" />
        <ellipse cx="18.5" cy="-181" rx="2.3" ry="3" fill="#1c2633" />
      </g>
      <path
        d="M6-187.5q3-2 6 0m4 0q3-2 6 0"
        fill="none"
        stroke={colours.hair}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M23-178q3.5 3 0 6"
        fill="none"
        stroke={shade}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M10-169q5.5 4.5 11 0"
        fill="none"
        stroke="#4f2a20"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <circle cx="20" cy="-173" r="3.6" fill="#e9826b" opacity=".35" />
      {variant === "lead" ? (
        <>
          <path d="M-18-178q-3 13 7 19l3-12z" fill={colours.hair} />
          <path d="M-19-184a21.5 20 0 0 1 43-1z" fill="#0b3e83" />
          <rect x="-19" y="-187" width="43" height="5" rx="2" fill="#082d60" />
          <path d="M20-187h17a5 5 0 0 1 5 5h-22z" fill="#0b3e83" />
          <circle cx="4" cy="-195" r="3.2" fill="#fff" opacity=".9" />
        </>
      ) : (
        <>
          <circle cx="-15" cy="-197" r="9.5" fill={colours.hair} />
          <path
            d="M-17-170c-9-18 2-36 21-35 10 0 17 6 20 13-9-5-20-6-28-1-6 4-9 12-13 23z"
            fill={colours.hair}
          />
          <circle cx="-8" cy="-169" r="2" fill="#f2c14e" />
        </>
      )}
    </>
  );
}

function Technician({ variant, x }: { variant: "lead" | "helper"; x: number }) {
  const { skin } = people[variant];
  return (
    <g
      className={`crew crew-${variant}`}
      transform={`translate(${x} ${FLOOR})`}
    >
      <ellipse cx="4" cy="2" rx="36" ry="6" fill="#1b2a3d" opacity=".13" />
      <g className="crew-lift">
        <g className="crew-bob">
          <g className="crew-breathe">
            <g transform="translate(-6 -141)">
              <g className="crew-arm-back">
                <Arm sleeve={colours.shirtBack} skin={skin}>
                  {variant === "helper" && <Toolbox />}
                </Arm>
              </g>
            </g>
            <g transform="translate(-6 -84)">
              <g className="crew-leg-back">
                <Leg trousers={colours.trousersBack} />
              </g>
            </g>
            <g transform="translate(8 -84)">
              <g className="crew-leg-front">
                <Leg trousers={colours.trousers} />
              </g>
            </g>
            <rect
              x="-23"
              y="-156"
              width="50"
              height="76"
              rx="17"
              fill={colours.shirt}
            />
            <path d="M-7-156l9 13 9-13z" fill="#dbe8fa" />
            <rect x="7" y="-136" width="13" height="10" rx="2.5" fill="#fff" />
            <path d="M10-129.5l3.5-3.5 3.5 3.5v2.5h-7z" fill="#1155aa" />
            {variant === "helper" && (
              <>
                <path
                  d="M-4-153l6 21 6-21"
                  fill="none"
                  stroke="#f2c14e"
                  strokeWidth="1.6"
                />
                <rect
                  x="-3"
                  y="-133"
                  width="10"
                  height="13"
                  rx="2"
                  fill="#fff"
                />
              </>
            )}
            <rect x="-23" y="-90" width="50" height="9" fill="#16263a" />
            <rect x="3" y="-90" width="8" height="9" rx="1.5" fill="#c4d0df" />
            <Face variant={variant} />
            <g transform="translate(9 -141)">
              <g className="crew-arm-front">
                <g className="crew-wave">
                  <Arm sleeve={colours.shirt} skin={skin}>
                    {variant === "lead" ? <Wrench /> : <Tablet />}
                  </Arm>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

export function Crew() {
  return (
    <g className="crew-group">
      <Technician variant="helper" x={258} />
      <Technician variant="lead" x={400} />
    </g>
  );
}
