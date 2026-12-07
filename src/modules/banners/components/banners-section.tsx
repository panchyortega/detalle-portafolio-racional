import type { BannerPlacement } from "@racional/api/banners";
import { QueryBoundary } from "@/lib/query-boundary";
import { BannersSectionContent } from "./banners-section-content";

export function BannersSection({
  placement,
  excludeIds,
}: {
  placement: BannerPlacement;
  excludeIds?: readonly string[];
}) {
  return (
    <QueryBoundary fallback={null}>
      <BannersSectionContent placement={placement} excludeIds={excludeIds} />
    </QueryBoundary>
  );
}
