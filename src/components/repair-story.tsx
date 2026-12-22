import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { BookButton } from "./booking-provider";
import { Icon } from "./icons";
import { RoomScene, sceneTop } from "./repair-scene";
import { RepairStoryMotion } from "./repair-story-motion";
import { services } from "@/lib/content";
import { serviceContent } from "@/lib/service-content";
import { locationLabel } from "@/lib/site";
import { roomFrame, type StationKind } from "@/lib/story-motion";

/** Each panel's background: rich brand blue, or a light tint between them. */
const panelTone: Record<StationKind, "rich" | "mist" | "sky"> = {
  home: "rich",
  washer: "mist",
  fridge: "sky",
  ac: "rich",
  tv: "mist",
  oven: "sky",
  purifier: "rich",
};

/**
 * One chapter of the story: a panel with its text beside its scene. The
 * panels overlap as they scroll, and each scene plays as its panel passes.
 */
function Panel({
  kind,
  sceneSide,
  flipped = false,
  id,
  children,
}: {
  kind: StationKind;
  sceneSide: "left" | "right";
  /** Mirror the scene so the crew comes in from the right-hand screen edge. */
  flipped?: boolean;
  id?: string;
  children: ReactNode;
}) {
  // The crew comes and goes on the side of the scene facing the screen edge.
  const outer =
    kind === "home" ? (flipped ? "left" : "right") : flipped ? "right" : "left";
  // Until the script takes over (or without it), the front door shows the
  // crew ready and every room its finished repair.
  const initial =
    kind === "home"
      ? roomFrame(kind, 0)
      : roomFrame(kind, 1, { reducedMotion: true });
  return (
    <div
      className={`panel panel-${panelTone[kind]} panel-scene-${sceneSide}`}
      data-room={kind}
      data-status={initial.status}
      id={id}
    >
      <div className="container panel-inner">
        <div className="panel-copy">{children}</div>
        <div
          className="panel-scene"
          data-room-scene
          data-outer={outer}
          aria-hidden="true"
          style={
            { ...initial.vars, "--scene-top": sceneTop[kind] } as CSSProperties
          }
        >
          <RoomScene kind={kind} flipped={flipped} />
        </div>
      </div>
    </div>
  );
}

/** Where the crew is with this room's repair; follows the scene. */
function Status() {
  return (
    <p className="story-status" aria-hidden="true">
      <i />
      <span data-label="arriving">On our way</span>
      <span data-label="repairing">Taking a closer look</span>
      <span data-label="fixed">Back to happy</span>
    </p>
  );
}

/**
 * The homepage's opening: the crew's day, room by room. Each chapter is a
 * panel with its text beside a scene that plays as the panel scrolls past.
 */
export function RepairStory() {
  return (
    <RepairStoryMotion>
      <Panel kind="home" sceneSide="right">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" /> HOME APPLIANCE REPAIR & SERVICE
          </p>
          <h1>
            Smart service.
            <br />
            Better care.
            <br />
            <span className="highlight-word">
              Right at home.
              <svg
                viewBox="0 0 390 16"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 11Q180-3 387 8M40 15Q210 4 365 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="hero-description">
            Home appliance repair and service in {locationLabel}. From a washing
            machine that won’t spin to an AC that won’t cool, we help get your
            everyday back on track.
          </p>
          <div className="hero-actions">
            <BookButton>
              Book a service <Icon name="diagonal" size={20} />
            </BookButton>
            <Link href="/services" className="hero-secondary">
              Explore our services <Icon name="arrow" size={17} />
            </Link>
          </div>
          <div className="hero-reassurance">
            <span className="reassurance-icon">
              <Icon name="shield" size={20} />
            </span>
            <p>
              Your appliances. In caring hands.
              <small>Clear estimates. Careful repairs. No surprises.</small>
            </p>
          </div>
          <p className="story-cue">
            <Icon name="down" size={15} /> Scroll to follow our crew from room
            to room
          </p>
        </div>
      </Panel>
      {services.map((s, i) => {
        const sceneLeft = i % 2 === 0;
        return (
          <Panel
            key={s.slug}
            kind={s.icon}
            sceneSide={sceneLeft ? "left" : "right"}
            flipped={!sceneLeft}
            id={i === 0 ? "services" : undefined}
          >
            <Status />
            <p className="eyebrow">
              <span className="story-number">0{i + 1}</span>
              {s.name.toUpperCase()} · {s.tag.toUpperCase()}
            </p>
            <h2>{s.short}</h2>
            <p className="panel-description">{s.description}</p>
            <ul className="story-issues">
              {s.issues.map((issue) => (
                <li key={issue}>
                  <Icon name="success" size={17} />
                  {issue}
                </li>
              ))}
            </ul>
            <div className="story-actions">
              <BookButton service={s.slug}>
                Book {s.name.toLowerCase()} service{" "}
                <Icon name="diagonal" size={18} />
              </BookButton>
              <Link href={`/services/${s.slug}`} className="text-link">
                {serviceContent[s.slug].linkLabel}{" "}
                <Icon name="arrow" size={17} />
              </Link>
            </div>
          </Panel>
        );
      })}
      <div className="story-end">
        <div className="container service-help story-help">
          <Icon name="chat" size={18} />
          <p>Not sure what’s wrong? That’s what we’re here for.</p>
          <BookButton className="text-link">
            Let’s figure it out <Icon name="arrow" size={17} />
          </BookButton>
          <Link href="/how-we-work" className="text-link">
            See how we work <Icon name="arrow" size={17} />
          </Link>
        </div>
      </div>
    </RepairStoryMotion>
  );
}
