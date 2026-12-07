import type { BannerPlacement } from "@racional/api/banners";
import { QueryBoundary } from "@/lib/query-boundary";
import { BannersSectionContent, type BannerTypesFilter } from "./banners-section-content";

export function BannersSection({
  placement,
  excludeIds,
  types = "all",
}: {
  placement: BannerPlacement;
  excludeIds?: readonly string[];
  /** Prototipo: separa los alert (arriba del hero) del resto (abajo del gráfico). */
  types?: BannerTypesFilter;
}) {
  return (
    <QueryBoundary fallback={null}>
      <BannersSectionContent placement={placement} excludeIds={excludeIds} types={types} />
    </QueryBoundary>
  );
}
