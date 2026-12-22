import { RepairStory } from "@/components/repair-story";
import { pageMetadata } from "@/lib/seo";
import { site, locationLabel } from "@/lib/site";

export const metadata = pageMetadata(
  `Appliance Repair in ${locationLabel}`,
  site.description,
  "/",
);

export default function Home() {
  return <RepairStory />;
}
