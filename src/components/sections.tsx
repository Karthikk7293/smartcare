import Link from "next/link";
import { services, faqs, guides } from "@/lib/content";
import { Icon } from "./icons";
import { ApplianceArt } from "./appliance-art";
import { BookButton } from "./booking-provider";
import { serviceContent } from "@/lib/service-content";
import { site, fullLocationLabel } from "@/lib/site";
export function ServiceGrid() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <Link
          href={`/services/${s.slug}`}
          className={`service-card service-color-${i}`}
          key={s.slug}
        >
          <div className="service-art">
            <span className="service-number">0{i + 1}</span>
            <ApplianceArt kind={s.icon} />
            <span className="service-card-arrow">
              <Icon name="diagonal" size={19} />
            </span>
          </div>
          <div className="service-card-copy">
            <h3>{serviceContent[s.slug].linkLabel}</h3>
            <p>{s.short}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function HowItWorks() {
  return (
    <section className="section how-section" id="how-it-works">
      <div className="container">
        <div className="section-heading centered">
          <p className="eyebrow">LESS HASSLE. MORE PEACE OF MIND.</p>
          <h2>Back to normal, in three simple steps.</h2>
          <p>We make getting things fixed feel a little less like a chore.</p>
        </div>
        <div className="steps">
          {[
            {
              number: "01",
              icon: "calendar" as const,
              title: "Tell us what’s wrong",
              copy: "Choose your appliance and share a few details. Pick a day that works for you.",
            },
            {
              number: "02",
              icon: "wrench" as const,
              title: "We take a closer look",
              copy: "We confirm your visit, find the issue and walk you through a clear repair estimate.",
            },
            {
              number: "03",
              icon: "heart" as const,
              title: "Get back to your everyday",
              copy: "Approve the work, let us handle the repair, and enjoy a little less worry at home.",
            },
          ].map((step) => (
            <div className="step" key={step.number}>
              <div className="step-top">
                <span className="step-icon">
                  <Icon name={step.icon} size={27} />
                </span>
                <span className="step-number">{step.number}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FaqSection({
  items = faqs,
  title = "Good questions. Clear answers.",
}: {
  items?: readonly { question: string; answer: string }[];
  title?: string;
}) {
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <div>
          <p className="eyebrow">A LITTLE CLARITY</p>
          <h2>{title}</h2>
          <p>
            Everything you’d like to know
            <br className="desktop-only" /> before we knock on your door.
          </p>
          <Link href="/contact" className="text-link">
            Still have a question? Let’s talk <Icon name="diagonal" size={17} />
          </Link>
        </div>
        <div className="faq-list">
          {items.map((f, i) => (
            <details key={f.question} name="faqs">
              <summary>
                <span className="faq-number">0{i + 1}</span>
                {f.question}
                <Icon name="plus" size={18} />
              </summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CareGuides() {
  return (
    <section className="section guides-section">
      <div className="container">
        <div className="section-heading heading-row">
          <div>
            <p className="eyebrow">LITTLE THINGS, LONGER LIFE</p>
            <h2>A little know-how goes a long way.</h2>
          </div>
          <Link className="text-link" href="/guides">
            More care tips <Icon name="diagonal" size={18} />
          </Link>
        </div>
        <div className="guide-grid">
          {guides.map((g) => (
            <Link
              className="guide-card"
              href={`/guides/${g.slug}`}
              key={g.slug}
            >
              <div className={`guide-art guide-${g.icon}`}>
                <ApplianceArt kind={g.icon} />
                <span>
                  THE CARE
                  <br />
                  COLLECTION <Icon name="sparkle" size={23} />
                </span>
              </div>
              <div className="guide-copy">
                <p className="eyebrow">
                  {g.category} <span>· 2 MIN READ</span>
                </p>
                <h3>{g.title}</h3>
                <span className="text-link">
                  Read the guide <Icon name="arrow" size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CareCTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="care-cta">
          <div className="cta-decoration" aria-hidden="true">
            <Icon name="heart" size={170} />
          </div>
          <div>
            <p className="eyebrow">YOUR EVERYDAY DESERVES GOOD CARE</p>
            <h2>
              Let’s get your home
              <br />
              back to happy.
            </h2>
            <p>One less thing on your mind. One more thing working right.</p>
          </div>
          <BookButton className="button button-soft">
            Book a service <Icon name="diagonal" size={20} />
          </BookButton>
        </div>
      </div>
    </section>
  );
}

export function ServiceAreaSection() {
  return (
    <section className="section local-section">
      <div className="container local-panel">
        <div>
          <p className="eyebrow">
            <Icon name="pin" size={16} /> CARE, CLOSER TO HOME
          </p>
          <h2>Appliance service in {site.city}.</h2>
          <p>
            Smart Care serves homes in {fullLocationLabel}. Share your locality,
            appliance model and the problem you’re noticing so we can confirm
            the service options and visit availability.
          </p>
          <Link href="/service-areas" className="text-link">
            Check our service area <Icon name="arrow" size={17} />
          </Link>
        </div>
        <div className="local-details">
          <span className="step-icon">
            <Icon name="home" size={28} />
          </span>
          <h3>Good care starts with a few details.</h3>
          <p>
            Tell us your area and a nearby landmark when you request a visit.
            We’ll confirm the timing and any inspection or travel charges before
            booking.
          </p>
          <BookButton>
            Request a service <Icon name="diagonal" size={18} />
          </BookButton>
        </div>
      </div>
    </section>
  );
}
