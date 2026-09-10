import Link from "next/link";
import { notFound } from "next/navigation";
import { services, faqs, guides } from "@/lib/content";
import { serviceContent } from "@/lib/service-content";
import { site, locationLabel } from "@/lib/site";
import { breadcrumbSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { ApplianceArt } from "@/components/appliance-art";
import { BookButton } from "@/components/booking-provider";
import { Icon } from "@/components/icons";
import { CareCTA, FaqSection, HowItWorks } from "@/components/sections";
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const content = serviceContent[service.slug];
  return pageMetadata(
    `${content.searchTitle} in ${site.city}`,
    `${content.searchTitle} in ${locationLabel}. ${content.description}`,
    `/services/${slug}`,
  );
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  if (!s) notFound();
  const content = serviceContent[s.slug];
  const guide = guides.find((g) => g.service === s.slug);
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: s.name, path: `/services/${slug}` },
        ])}
      />
      <JsonLd data={serviceSchema(s)} />
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <Icon name="right" size={13} />
          <Link href="/services">Services</Link>
          <Icon name="right" size={13} />
          <span>{s.name}</span>
        </nav>
        <section className="service-detail-hero">
          <div>
            <p className="eyebrow">{s.tag.toUpperCase()}</p>
            <h1>
              {content.heading}.
              <br />
              <span>In {site.city}.</span>
            </h1>
            <p>{s.description}</p>
            <BookButton service={s.slug}>
              Book {s.name.toLowerCase()} service{" "}
              <Icon name="diagonal" size={18} />
            </BookButton>
            <p className="detail-reassurance">
              <Icon name="shield" size={17} /> An assessment first. An estimate
              before we start.
            </p>
          </div>
          <div className="detail-art">
            <ApplianceArt kind={s.icon} />
            <span className="pill">{s.short}</span>
          </div>
        </section>
        <section className="detail-content">
          <div>
            <p className="eyebrow">SOUND FAMILIAR?</p>
            <h2>Common {s.name.toLowerCase()} problems.</h2>
            <p>
              Share what you’re noticing. These are some common issues we can
              help assess.
            </p>
            <ul className="issue-list">
              {s.issues.map((issue) => (
                <li key={issue}>
                  <Icon name="success" size={21} />
                  {issue}
                </li>
              ))}
            </ul>
          </div>
          <aside className="care-tip">
            <Icon name="leaf" size={34} />
            <p className="eyebrow">A LITTLE EVERYDAY CARE</p>
            <h3>Good habits go a long way.</h3>
            <p>{s.care}</p>
            <Link
              href={guide ? `/guides/${guide.slug}` : "/guides"}
              className="text-link"
            >
              {guide
                ? `Read our ${s.name.toLowerCase()} care guide`
                : "Explore our care guides"}{" "}
              <Icon name="arrow" size={17} />
            </Link>
          </aside>
        </section>
        <section className="service-assessment">
          <div>
            <p className="eyebrow">UNDERSTAND THE NEXT STEP</p>
            <h2>What an assessment helps establish.</h2>
            <p>{content.overview}</p>
          </div>
          <div>
            <h2>Before your service visit.</h2>
            <p>{content.preparation}</p>
            <p>
              Request service in {locationLabel}. Include your locality and a
              nearby landmark; we’ll confirm timing and applicable visit
              charges.
            </p>
            <Link href="/service-areas" className="text-link">
              View service coverage <Icon name="arrow" size={17} />
            </Link>
          </div>
        </section>
        <div className="brands-note">
          <Icon name="wrench" size={21} />
          <p>
            Have your brand and model handy? Add them to your request so we can
            confirm support and parts availability. Smart Care is an independent
            service provider.
          </p>
        </div>
      </div>
      <HowItWorks />
      <FaqSection
        items={[...content.faq, faqs[2], faqs[4]]}
        title={`${s.name} service questions.`}
      />
      <section className="section container related-services">
        <p className="eyebrow">MORE WAYS TO CARE</p>
        <h2>Help with another appliance?</h2>
        <div className="service-link-list">
          {services
            .filter((service) => service.slug !== s.slug)
            .map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                {serviceContent[service.slug].linkLabel}
                <Icon name="arrow" size={16} />
              </Link>
            ))}
        </div>
      </section>
      <CareCTA />
    </>
  );
}
