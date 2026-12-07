import { INVESTMENT_VIEW, useInvestmentSummary } from "@racional/api/investments";
import { TimestampLabel } from "@racional/ui";
import { MarketStatusLabel } from "@/modules/investments/components/investments-summary/market-status-label";
import { MARKET_DETAIL_COPY } from "@/modules/assets/constants/market-detail";

export function PortfolioUpdatedAt({ date = "shown" }: { date?: "shown" | "hidden" }) {
  const { data: summary } = useInvestmentSummary();
  const view = summary.views[INVESTMENT_VIEW.PORTFOLIOS];
  if (!view) return null;

  // Prototipo: sin saldo no hay fecha de actualización que mostrar, solo el estado del mercado.
  if (date === "hidden") {
    return (
      <TimestampLabel>
        {view.isMarketOpen ? MARKET_DETAIL_COPY.marketOpen : MARKET_DETAIL_COPY.marketClosed}
      </TimestampLabel>
    );
  }

  return (
    <MarketStatusLabel
      label={view.updatedAtLabel}
      marketStatus={view.isMarketOpen ? "open" : "closed"}
    />
  );
}
