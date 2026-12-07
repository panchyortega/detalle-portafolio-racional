import { Icon, IconButton, Text } from "@racional/ui";
import { BENEFIT_BANNER_COPY } from "@/modules/banners/constants/benefit-banner";
import { dismissBenefit, useDismissedBenefits } from "@/modules/banners/store/dismissed-benefits.store";

export interface BenefitBannersProps {
  benefits: { iconUrl: string; text: string; url: string }[];
}

export function BenefitBanners({ benefits }: BenefitBannersProps) {
  const isDismissed = useDismissedBenefits();
  const visible = benefits.filter((benefit) => !isDismissed(benefit.url));
  if (visible.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      {visible.map((benefit) => (
        <div
          key={benefit.url}
          className="flex items-center gap-1 rounded-xl bg-background-secondary py-1 pr-1 pl-3"
        >
          <a
            href={benefit.url}
            target="_blank"
            rel="noreferrer"
            className="group flex min-w-0 flex-1 items-center gap-3 py-1.5 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
          >
            <img src={benefit.iconUrl} alt="" className="size-8 shrink-0 object-contain" />
            <span className="min-w-0 flex-1">
              <Text as="span" size="small" variant="secondary" clamp={2}>
                {benefit.text}
              </Text>
            </span>
            <span className="flex shrink-0 items-center gap-0.5 text-content-secondary transition-colors group-hover:text-content-primary">
              <Text as="span" size="small" variant="inherit">
                {BENEFIT_BANNER_COPY.learnMore}
              </Text>
              <Icon name="chevronRight" size="sm" tone="secondary" />
            </span>
          </a>
          <IconButton
            icon="close"
            variant="plain"
            size="sm"
            iconSize="sm"
            aria-label={BENEFIT_BANNER_COPY.close}
            onClick={() => dismissBenefit(benefit.url)}
          />
        </div>
      ))}
    </div>
  );
}
