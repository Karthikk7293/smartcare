import Link from "next/link";
import { BookButton } from "./booking-provider";
import { Icon } from "./icons";
import { RepairStoryStage, type StageStation } from "./repair-story-stage";
import { services } from "@/lib/content";
import { serviceContent } from "@/lib/service-content";
import { locationLabel } from "@/lib/site";

const stations: StageStation[] = [
  { kind: "home", label: "Home, sweet home" },
  ...services.map((s) => ({ kind: s.icon, label: s.name })),
];

/**
 * The homepage's opening: the chapters scroll on one side while the crew
 * repairs each appliance on the sticky stage beside them. The chapters are
 * plain server-rendered content; the stage only illustrates them.
 */
export function RepairStory() {
  return (
    <section className="story" data-story>
      <div className="container story-layout">
        <RepairStoryStage stations={stations} />
        <div className="story-chapters" data-story-chapters>
          <div className="story-chapter story-intro" data-story-chapter>
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-line" /> HOME APPLIANCE REPAIR &
                SERVICE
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
                Home appliance repair and service in {locationLabel}. From a
                washing machine that won’t spin to an AC that won’t cool, we
                help get your everyday back on track.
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
                <Icon name="down" size={15} /> Scroll to follow our crew from
                room to room
              </p>
            </div>
          </div>
          {services.map((s, i) => (
            <div
              className="story-chapter"
              data-story-chapter
              id={i === 0 ? "services" : undefined}
              key={s.slug}
            >
              <div className="story-copy">
                <p className="eyebrow">
                  <span className="story-number">0{i + 1}</span>
                  {s.name.toUpperCase()} · {s.tag.toUpperCase()}
                </p>
                <h2>{s.short}</h2>
                <p>{s.description}</p>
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
              </div>
            </div>
          ))}
          <div className="service-help story-help">
            <Icon name="chat" size={18} />
            <p>Not sure what’s wrong? That’s what we’re here for.</p>
            <BookButton className="text-link">
              Let’s figure it out <Icon name="arrow" size={17} />
            </BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}
