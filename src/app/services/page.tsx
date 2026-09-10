import {
  ServiceGrid,
  HowItWorks,
  FaqSection,
  CareCTA,
} from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { site, locationLabel } from "@/lib/site";
export const metadata = pageMetadata(
  `Home Appliance Services in ${site.city}`,
  `Explore washing machine, refrigerator, AC, TV, microwave and water purifier repair in ${locationLabel}. Find common faults and request a service.`,
  "/services",
);
export default function ServicesPage() {
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">ONE HOME. SO MANY WAYS TO CARE.</p>
        <h1>
          Home appliance services.
          <br />
          Here in {site.city}.
        </h1>
        <p>
          Repair, regular maintenance, or a fresh installation.
          <br />
          Find the right care for your everyday essentials.
        </p>
      </section>
      <section className="container services-directory">
        <ServiceGrid />
      </section>
      <HowItWorks />
      <FaqSection />
      <CareCTA />
    </>
  );
}
