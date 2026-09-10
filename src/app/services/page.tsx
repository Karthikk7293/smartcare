import {
  ServiceGrid,
  HowItWorks,
  FaqSection,
  CareCTA,
} from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Our Appliance Services",
  "Explore washing machine, refrigerator, AC, television, microwave and water purifier repair and service with Smart Care.",
  "/services",
);
export default function ServicesPage() {
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">ONE HOME. SO MANY WAYS TO CARE.</p>
        <h1>
          A little help.
          <br />
          For every corner of home.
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
