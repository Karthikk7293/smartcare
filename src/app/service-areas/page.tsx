import Link from "next/link";
import { BookButton } from "@/components/booking-provider";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { FaqSection } from "@/components/sections";
import { services } from "@/lib/content";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { serviceContent } from "@/lib/service-content";
import { fullLocationLabel, locationLabel, site } from "@/lib/site";

export const metadata = pageMetadata(
  `Appliance Service Area: ${locationLabel}`,
  `Smart Care serves ${fullLocationLabel}. Check appliance repair coverage and the details to share when requesting a home service visit.`,
  "/service-areas",
);

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service area", path: "/service-areas" },
        ])}
      />
      <section className="page-intro container">
        <p className="eyebrow">CARE, CLOSER TO HOME</p>
        <h1>
          Appliance service.
          <br />
          At home in {site.city}.
        </h1>
        <p>
          Smart Care serves {fullLocationLabel}. A little local help for the
          appliances you use every day.
        </p>
      </section>
      <section className="container coverage-layout">
        <div className="coverage-card">
          <span className="step-icon">
            <Icon name="pin" size={28} />
          </span>
          <h2>Where we provide service</h2>
          <ul className="coverage-areas">
            {site.areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <p>
            {site.district} district, {site.region}
            {site.country === "IN" ? ", India" : ""}.
          </p>
          <p>
            Share your locality and a nearby landmark when you request a visit.
            The team will confirm coverage for your address, appointment
            availability and any visit or travel charges before you book.
          </p>
          <BookButton>
            Request a home service <Icon name="diagonal" size={18} />
          </BookButton>
        </div>
        <div>
          <p className="eyebrow">FIND THE RIGHT HELP</p>
          <h2>What needs a little care?</h2>
          <p>
            Choose your appliance to see the faults we can assess and what to
            prepare for a visit.
          </p>
          <div className="service-link-list">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                {serviceContent[service.slug].linkLabel}
                <Icon name="arrow" size={16} />
              </Link>
            ))}
          </div>
          <p className="coverage-note">
            Smart Care is an independent service provider. Appliance support and
            parts availability are confirmed for your specific brand and model.
          </p>
        </div>
      </section>
      <FaqSection
        title="Planning a service visit?"
        items={[
          {
            question: `Do you serve all of ${site.district} district?`,
            answer: `Our listed service area is ${site.areas.join(", ")}. If your address is outside these areas, contact the team to check availability before planning a visit. We do not currently promise district-wide coverage.`,
          },
          {
            question: "What details should I share when booking?",
            answer:
              "Include your locality, a nearby landmark, appliance type, brand and model, the issue you have noticed and your preferred date. The team confirms the appointment and any inspection or travel charges with you.",
          },
          {
            question: "Can I get a same-day repair?",
            answer:
              "Visit timing depends on technician availability, your location and the appliance issue. Repairs may also depend on replacement parts. Share your preferred date and wait for the team to confirm a suitable appointment.",
          },
        ]}
      />
    </>
  );
}
