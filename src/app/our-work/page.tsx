import { InstagramFeed } from "@/components/instagram-feed";
import { CareGuides, CareCTA } from "@/components/sections";
import { getInstagramFeed } from "@/lib/instagram";
import { site, instagramUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { Icon } from "@/components/icons";
export const revalidate = 900;
export const metadata = pageMetadata(
  "Our Work & Service Stories",
  "See Smart Care's appliance service videos, behind-the-scenes moments and practical care tips, fresh from our Instagram account.",
  "/our-work",
);
export default async function WorkPage() {
  const feed = await getInstagramFeed();
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">
          <Icon name="instagram" size={16} /> LIFE AT SMART CARE
        </p>
        <h1>
          From our workbench.
          <br />
          With a little care.
        </h1>
        <p>
          A closer look at the repairs, routines, and people
          <br />
          behind happier appliances.
        </p>
        {instagramUrl && (
          <a
            className="button button-outline"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            Follow @{site.instagram}
            <Icon name="diagonal" size={18} />
          </a>
        )}
      </section>
      <section className="container work-feed">
        <InstagramFeed initial={feed} username={site.instagram} />
      </section>
      <CareGuides />
      <CareCTA />
    </>
  );
}
