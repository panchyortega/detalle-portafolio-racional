import { TimestampLabel } from "@racional/ui";
import { MARKET_DETAIL_COPY } from "@/modules/assets/constants/market-detail";

interface MarketStatusLabelProps {
  label?: string;
  marketStatus: "open" | "closed";
}

export function MarketStatusLabel({ label, marketStatus }: MarketStatusLabelProps) {
  if (!label) return null;

  const status =
    marketStatus === "open" ? MARKET_DETAIL_COPY.marketOpen : MARKET_DETAIL_COPY.marketClosed;

  return (
    <TimestampLabel>{`${label} · ${status}`}</TimestampLabel>
  );
}
