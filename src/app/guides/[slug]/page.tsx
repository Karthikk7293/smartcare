import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/lib/content";
import { pageMetadata, breadcrumbSchema, articleSchema } from "@/lib/seo";
import { serviceContent } from "@/lib/service-content";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { ApplianceArt } from "@/components/appliance-art";
import { Icon } from "@/components/icons";
import { BookButton } from "@/components/booking-provider";
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = guides.find((g) => g.slug === slug);
  if (!g) return {};
  const metadata = pageMetadata(g.title, g.description, `/guides/${slug}`);
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      modifiedTime: g.updatedAt,
      authors: [`${site.url}/about`],
    },
  };
}
export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = guides.find((g) => g.slug === slug);
  if (!g) notFound();
  return (
    <>
      <JsonLd data={articleSchema(g)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Care guides", path: "/guides" },
          { name: g.title, path: `/guides/${slug}` },
        ])}
      />
      <article className="container article">
        <Link className="text-link" href="/guides">
          <Icon name="left" size={16} /> All care guides
        </Link>
        <p className="eyebrow">{g.category} · 2 MIN READ</p>
        <h1>{g.title}</h1>
        <p className="article-lead">{g.description}</p>
        <p className="article-byline">
          By <Link href="/about">Smart Care</Link> · Updated{" "}
          <time dateTime={g.updatedAt}>
            {new Intl.DateTimeFormat("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            }).format(new Date(g.updatedAt))}
          </time>
        </p>
        <div className={`article-art guide-${g.icon}`}>
          <ApplianceArt kind={g.icon} />
          <span>
            A LITTLE CARE.
            <br />A LOT MORE LIFE.
          </span>
        </div>
        <div className="article-body">
          {g.paragraphs.map((p, i) => (
            <section key={p}>
              <h2>{g.headings[i]}</h2>
              <p>{p}</p>
            </section>
          ))}
          <aside className="article-cta">
            <Icon name="heart" size={28} />
            <h2>Need a little more help?</h2>
            <p>
              Need help in {site.city}? Read about our{" "}
              <Link href={`/services/${g.service}`}>
                {serviceContent[g.service].linkLabel.toLowerCase()}
              </Link>{" "}
              service, or tell us what you’ve noticed so we can help you work
              out the next step.
            </p>
            <BookButton service={g.service}>
              Request a service <Icon name="diagonal" size={18} />
            </BookButton>
          </aside>
        </div>
      </article>
    </>
  );
}
