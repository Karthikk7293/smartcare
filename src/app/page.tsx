import Image from "next/image";
import Link from "next/link";
import { BookButton } from "@/components/booking-provider";
import {
  CareCTA,
  CareGuides,
  FaqSection,
  HowItWorks,
  ServiceGrid,
} from "@/components/sections";
import { Icon } from "@/components/icons";
import { InstagramFeed } from "@/components/instagram-feed";
import { JsonLd } from "@/components/json-ld";
import { getInstagramFeed } from "@/lib/instagram";
import { businessSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const revalidate = 900;
export const metadata = pageMetadata(
  `Home Appliance Repair & Service${site.city ? ` in ${site.city}` : ""}`,
  site.description,
  "/",
);

export default async function Home() {
  const feed = await getInstagramFeed();
  return (
    <>
      <JsonLd data={businessSchema()} />
      <section className="hero">
        <div className="container hero-grid">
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
              Life runs better when your appliances do.
              <br className="desktop-only" /> Thoughtful repairs, reliable
              service, and a little
              <br className="desktop-only" /> peace of mind — right at your
              doorstep.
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
          </div>
          <div className="hero-visual">
            <div className="hero-image">
              <Image
                src="/images/home-appliances.webp"
                alt="A sunlit home with a washing machine, refrigerator and air conditioner"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 52vw"
              />
            </div>
            <div className="hero-circle" aria-hidden="true">
              <Icon name="wrench" size={26} />
              <span>
                YOUR HOME.
                <br />
                OUR CARE.
              </span>
            </div>
            <div className="hero-image-note">
              <span>
                <Icon name="home" size={24} />
              </span>
              <div>
                Back to your happy place.
                <small>We take care of the little things.</small>
              </div>
              <Icon name="check" size={19} />
            </div>
            <div className="hero-caption">
              <span className="status-dot" /> MAKING EVERYDAY WORK BETTER{" "}
              <span>01 / HOME, SWEET HOME</span>
            </div>
          </div>
        </div>
      </section>
      <div className="care-strip">
        <div className="container">
          {[
            {
              icon: "home" as const,
              title: "Care at your doorstep",
              text: "Less running around for you",
            },
            {
              icon: "wrench" as const,
              title: "A repair-first approach",
              text: "More life for your appliances",
            },
            {
              icon: "check" as const,
              title: "Clear, upfront estimates",
              text: "You approve before we begin",
            },
            {
              icon: "heart" as const,
              title: "Service with a human touch",
              text: "Real help, from real people",
            },
          ].map((i) => (
            <div key={i.title}>
              <Icon name={i.icon} size={25} />
              <span>
                <strong>{i.title}</strong>
                <small>{i.text}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow">ONE HOME. SO MANY WAYS TO CARE.</p>
              <h2>Whatever needs a little help.</h2>
              <p>From the first load of laundry to the last cup of the day.</p>
            </div>
            <Link className="text-link" href="/services">
              Explore all services <Icon name="diagonal" size={18} />
            </Link>
          </div>
          <ServiceGrid />
          <div className="service-help">
            <Icon name="chat" size={18} />
            <p>Not sure what’s wrong? That’s what we’re here for.</p>
            <BookButton className="text-link">
              Let’s figure it out <Icon name="arrow" size={17} />
            </BookButton>
          </div>
        </div>
      </section>
      <section className="why-section" id="why-smart-care">
        <div className="container why-grid">
          <div className="why-visual">
            <Image
              src="/images/home-appliances.webp"
              alt="Well-cared-for appliances in a calm, comfortable home"
              fill
              sizes="(max-width: 760px) 100vw, 44vw"
            />
            <div className="why-note">
              <Icon name="leaf" size={29} />
              <span>
                A longer life.
                <br />A lighter footprint.
              </span>
            </div>
          </div>
          <div className="why-copy">
            <p className="eyebrow">THE SMART CARE WAY</p>
            <h2>
              It’s more than a repair.
              <br />
              It’s your everyday.
            </h2>
            <p>
              That washing machine knows your Monday mornings. That fridge holds
              your family’s favourites. We know these aren’t just appliances —
              they’re part of your home.
            </p>
            <p>
              So we bring a little more thought, a little more care, and a
              straightforward approach to every service.
            </p>
            <div className="why-points">
              <span>
                <Icon name="success" size={19} /> We listen before we fix.
              </span>
              <span>
                <Icon name="success" size={19} /> We explain before we begin.
              </span>
              <span>
                <Icon name="success" size={19} /> We treat your home like a
                home.
              </span>
            </div>
            <Link href="/about" className="text-link">
              Get to know Smart Care <Icon name="diagonal" size={18} />
            </Link>
          </div>
        </div>
      </section>
      <HowItWorks />
      <section className="section instagram-section" id="our-work">
        <div className="container">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow">
                <Icon name="instagram" size={15} /> FROM OUR WORKBENCH TO YOUR
                FEED
              </p>
              <h2>A little behind the scenes.</h2>
              <p>Real repairs, useful tips, and everyday moments of care.</p>
            </div>
            <Link href="/our-work" className="button button-outline">
              Explore our work <Icon name="diagonal" size={18} />
            </Link>
          </div>
          <InstagramFeed initial={feed} username={site.instagram} preview />
          <p className="social-footnote">
            <Icon name="instagram" size={15} />{" "}
            {feed.status === "connected"
              ? "Fresh from our Instagram. More stories, as we share them."
              : "A space for our service stories, straight from Instagram."}
          </p>
        </div>
      </section>
      <CareGuides />
      <FaqSection />
      <CareCTA />
    </>
  );
}
