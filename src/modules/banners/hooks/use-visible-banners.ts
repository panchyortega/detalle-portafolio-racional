import { useBanners, type Banner, type BannerPlacement } from "@racional/api/banners";
import {
  isBannerDismissed,
  useDismissedBanners,
} from "@/modules/banners/store/dismissed-banners.store";

export function useVisibleBanners(
  placement: BannerPlacement,
  excludeIds?: readonly string[],
): Banner[] {
  const { data: banners } = useBanners(placement);
  const dismissedAt = useDismissedBanners();

  return banners.filter(
    (banner) => !excludeIds?.includes(banner.id) && !isBannerDismissed(dismissedAt, banner.id),
  );
}
