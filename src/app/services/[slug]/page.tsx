import Link from "next/link";
import { notFound } from "next/navigation";
import { services, faqs } from "@/lib/content";
import { site } from "@/lib/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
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
  return pageMetadata(
    `${service.name} Repair & Service${site.city ? ` in ${site.city}` : ""}`,
    service.description,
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
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: s.name, path: `/services/${slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${s.name} repair and service`,
          description: s.description,
          url: `${site.url}/services/${slug}`,
          provider: {
            "@type": "Organization",
            name: site.name,
            "@id": `${site.url}/#business`,
          },
          ...(site.areas.length ? { areaServed: site.areas } : {}),
        }}
      />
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
              {s.name} care.
              <br />
              <span>One less worry.</span>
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
            <h2>Let’s get to the bottom of it.</h2>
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
            <Link href="/guides" className="text-link">
              Explore our care guides <Icon name="arrow" size={17} />
            </Link>
          </aside>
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
      <FaqSection items={faqs.slice(1, 5)} />
      <CareCTA />
    </>
  );
}
