import { CareGuides, CareCTA } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Appliance Care Guides",
  "Simple, practical care guides for washing machines, refrigerators and air conditioners. A little know-how for your everyday appliances.",
  "/guides",
);
export default function GuidesPage() {
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">THE CARE COLLECTION</p>
        <h1>
          Appliance care guides.
          <br />
          Happier appliances.
        </h1>
        <p>
          Helpful reads for the everyday things that
          <br />
          keep your home running.
        </p>
      </section>
      <CareGuides />
      <CareCTA />
    </>
  );
}
