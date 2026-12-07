import { INVESTMENT_VIEW, useInvestmentSummary } from "@racional/api/investments";
import { MarketStatusLabel } from "@/modules/investments/components/investments-summary/market-status-label";

export function PortfolioUpdatedAt() {
  const { data: summary } = useInvestmentSummary();
  const view = summary.views[INVESTMENT_VIEW.PORTFOLIOS];
  if (!view) return null;

  return (
    <MarketStatusLabel
      label={view.updatedAtLabel}
      marketStatus={view.isMarketOpen ? "open" : "closed"}
    />
  );
}
