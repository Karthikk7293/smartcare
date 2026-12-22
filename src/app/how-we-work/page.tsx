import Image from "next/image";
import Link from "next/link";
import {
  CareCTA,
  CareGuides,
  FaqSection,
  HowItWorks,
  ServiceAreaSection,
} from "@/components/sections";
import { Icon } from "@/components/icons";
import { InstagramFeed } from "@/components/instagram-feed";
import { getInstagramFeed } from "@/lib/instagram";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const revalidate = 900;
export const metadata = pageMetadata(
  "How We Work",
  "How Smart Care works: service at your doorstep, a repair-first approach, clear estimates you approve before we begin, and answers to the questions we hear most.",
  "/how-we-work",
);

export default async function HowWeWorkPage() {
  const feed = await getInstagramFeed();
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">HOW WE WORK</p>
        <h1>
          How we work.
          <br />
          Care, built in.
        </h1>
        <p>
          What we promise, how a visit goes, where we come to,
          <br />
          and answers to the questions we hear most.
        </p>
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
      <ServiceAreaSection />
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
