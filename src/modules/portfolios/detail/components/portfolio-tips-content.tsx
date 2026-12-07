import { usePortfolioTips } from "@racional/api/portfolios";
import { Heading, Text } from "@racional/ui";
import { PORTFOLIO_DETAIL_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";

const CARD_CLASS =
  "flex w-56 shrink-0 flex-col gap-3 rounded-2xl bg-background-secondary p-4 transition-colors hover:bg-background-hover";

export function PortfolioTipsContent() {
  const { data } = usePortfolioTips();
  const tips = [...data.tips].sort((a, b) => a.displayOrder - b.displayOrder);
  if (tips.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <Heading as="h3">
        {PORTFOLIO_DETAIL_COPY.tips}
      </Heading>
      <div className="flex gap-3 overflow-x-auto [scrollbar-width:none] pb-2">
        {tips.map((tip) => {
          const body = (
            <>
              <img src={tip.icon} alt="" className="size-8 object-contain" />
              <div className="flex flex-col gap-1">
                <Text as="p" size="small" weight="medium">
                  {tip.title}
                </Text>
                <Text size="xsmall" variant="secondary">
                  {tip.subtitle}
                </Text>
              </div>
            </>
          );
          return tip.actionUrl ? (
            <a key={tip.id} href={tip.actionUrl} target="_blank" rel="noreferrer" className={CARD_CLASS}>
              {body}
            </a>
          ) : (
            <div key={tip.id} className={CARD_CLASS}>
              {body}
            </div>
          );
        })}
      </div>
    </section>
  );
}
