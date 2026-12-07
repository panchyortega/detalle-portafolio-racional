import { BannerAlert, type BannerAlertProps } from "./banner-alert";
import { BannerCampaign, type BannerCampaignProps } from "./banner-campaign";
import { BannerDropdown, type BannerDropdownProps } from "./banner-dropdown";
import { BannerPro, type BannerProProps } from "./banner-pro";

export type BannerProps =
  | BannerAlertProps
  | BannerDropdownProps
  | BannerProProps
  | BannerCampaignProps;

export function Banner(props: BannerProps) {
  switch (props.variant) {
    case "alert":
      return <BannerAlert {...props} />;
    case "dropdown":
      return <BannerDropdown {...props} />;
    case "pro":
      return <BannerPro {...props} />;
    case "campaign":
      return <BannerCampaign {...props} />;
  }
}
