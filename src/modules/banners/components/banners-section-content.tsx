import type { BannerPlacement } from "@racional/api/banners";
import { useVisibleBanners } from "@/modules/banners/hooks/use-visible-banners";
import { BannerItem } from "./banner-item";

export function BannersSectionContent({
  placement,
  excludeIds,
}: {
  placement: BannerPlacement;
  excludeIds?: readonly string[];
}) {
  const visible = useVisibleBanners(placement, excludeIds);

  if (visible.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {visible.map((banner) => (
        <BannerItem key={banner.id} banner={banner} placement={placement} />
      ))}
    </div>
  );
}
