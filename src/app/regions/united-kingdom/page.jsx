import RegionOverview from "@/components/learning/region-overview";
import { buildPageMetadata } from "@/lib/page-metadata";
import { regionPath } from "@/lib/regions/catalog";
import region from "@/lib/regions/united-kingdom";

export const metadata = buildPageMetadata({
  title: region.title,
  description: region.description,
  path: regionPath(region),
});

export default function RegionPage() {
  return <RegionOverview region={region} />;
}
