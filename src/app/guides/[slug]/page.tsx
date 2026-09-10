import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/lib/content";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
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
  return g ? pageMetadata(g.title, g.description, `/guides/${slug}`) : {};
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
              <h2>
                {
                  [
                    "Start with the little things.",
                    "Make a little room for care.",
                    "Build a helpful routine.",
                    "Know when to call for help.",
                  ][i]
                }
              </h2>
              <p>{p}</p>
            </section>
          ))}
          <aside className="article-cta">
            <Icon name="heart" size={28} />
            <h2>Need a little more help?</h2>
            <p>
              Tell us what you’ve noticed. We’ll help you work out the next
              step.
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
