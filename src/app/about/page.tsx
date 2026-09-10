import Image from "next/image";
import { Icon } from "@/components/icons";
import { CareCTA, HowItWorks } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "The Smart Care Way",
  "Get to know Smart Care's thoughtful approach to home appliance repair: clear explanations, careful work and care for your everyday.",
  "/about",
);
export default function AboutPage() {
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">HELLO, WE’RE SMART CARE.</p>
        <h1>
          For appliances.
          <br />
          For people. For home.
        </h1>
        <p>
          We believe good service should leave you with
          <br />
          something working better — and one less thing to worry about.
        </p>
      </section>
      <div className="container">
        <div className="about-image">
          <Image
            src="/images/home-appliances.webp"
            alt="A warm, sunlit home with everyday appliances"
            fill
            priority
            sizes="100vw"
          />
          <span>SMART SERVICE. BETTER CARE.</span>
        </div>
        <section className="about-story">
          <p className="eyebrow">A SIMPLE IDEA</p>
          <div>
            <h2>Your everyday matters to us.</h2>
            <p>
              A broken appliance can turn a perfectly normal day upside down.
              Laundry piles up. Dinner plans change. A comfortable room suddenly
              isn’t.
            </p>
            <p>
              Smart Care exists to make that moment easier. We start by
              listening, explain what we find, and help you decide on the next
              step. It’s a straightforward way of doing things, with care built
              in.
            </p>
          </div>
        </section>
        <div className="values-grid">
          {[
            {
              icon: "chat" as const,
              title: "Keep it clear.",
              text: "Plain explanations, a repair estimate you can understand, and your approval before work begins.",
            },
            {
              icon: "home" as const,
              title: "Respect the home.",
              text: "Thoughtful work around your space, your time, and the little routines that matter to you.",
            },
            {
              icon: "leaf" as const,
              title: "Make care count.",
              text: "Explore practical repair options and share everyday care advice to help appliances last.",
            },
          ].map((v) => (
            <article key={v.title}>
              <Icon name={v.icon} size={30} />
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </div>
      <HowItWorks />
      <CareCTA />
    </>
  );
}
