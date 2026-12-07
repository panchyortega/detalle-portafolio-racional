// Versión del prototipo: sin analítica ni navegación; cerrar un banner sí lo oculta.
import type { Banner, BannerPlacement } from "@racional/api/banners";
import { dismissBannerLocally } from "@/modules/banners/store/dismissed-banners.store";

export function useBannerActions(banner: Banner, _placement: BannerPlacement) {
  return {
    route: null as string | null,
    viewed: (_node: HTMLElement | null) => {},
    trackPress: () => {},
    press: () => {},
    dismiss: () => dismissBannerLocally(banner.id),
  };
}
