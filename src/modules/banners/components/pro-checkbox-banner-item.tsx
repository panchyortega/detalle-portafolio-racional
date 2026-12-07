import { useState } from "react";
import type { BannerPlacement, ProCheckboxBanner } from "@racional/api/banners";
import { Banner, cn, Icon } from "@racional/ui";
import { PRO_BANNER_BADGE } from "@/modules/banners/constants/banners";
import { useBannerActions } from "@/modules/banners/hooks/use-banner-actions";

export interface ProCheckboxBannerItemProps {
  banner: ProCheckboxBanner;
  placement: BannerPlacement;
}

export function ProCheckboxBannerItem({ banner, placement }: ProCheckboxBannerItemProps) {
  const { press } = useBannerActions(banner, placement);
  const [checked, setChecked] = useState(false);

  return (
    <Banner
      variant="pro"
      badgeSrc={PRO_BANNER_BADGE}
      title={banner.content.title ?? banner.content.label}
      message={banner.content.message}
      onPress={() => {
        setChecked(!checked);
        if (!checked) press();
      }}
      trailing={
        <span className="flex items-center pr-3">
          <span
            aria-hidden
            className={cn(
              "flex size-6 items-center justify-center rounded border border-border-primary",
              checked && "border-background-brand bg-background-brand text-content-brand",
            )}
          >
            {checked ? <Icon name="check" size="sm" strokeWidth={3} /> : null}
          </span>
        </span>
      }
    />
  );
}
