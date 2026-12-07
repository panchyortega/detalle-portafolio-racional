import { BANNER_TYPE, type BannerPlacement } from "@racional/api/banners";
import { useVisibleBanners } from "@/modules/banners/hooks/use-visible-banners";
import { BannerItem } from "./banner-item";

export type BannerTypesFilter = "all" | "alerts" | "non-alerts";

export function BannersSectionContent({
  placement,
  excludeIds,
  types = "all",
}: {
  placement: BannerPlacement;
  excludeIds?: readonly string[];
  /** Prototipo: separa los alert (arriba del hero) del resto (abajo del gráfico). */
  types?: BannerTypesFilter;
}) {
  const visible = useVisibleBanners(placement, excludeIds).filter((banner) => {
    if (types === "alerts") return banner.type === BANNER_TYPE.ALERT;
    if (types === "non-alerts") return banner.type !== BANNER_TYPE.ALERT;
    return true;
  });

  if (visible.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {visible.map((banner) => (
        <BannerItem key={banner.id} banner={banner} placement={placement} />
      ))}
    </div>
  );
}
