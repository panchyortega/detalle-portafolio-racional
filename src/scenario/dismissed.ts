import { clearDismissedBannersLocally } from "@/modules/banners/store/dismissed-banners.store";
import { clearDismissedBenefits } from "@/modules/banners/store/dismissed-benefits.store";

// Al cambiar los toggles de banners, vuelven a aparecer los que se hayan cerrado con la X.
export function clearDismissedBanners(): void {
  clearDismissedBannersLocally();
  clearDismissedBenefits();
}
