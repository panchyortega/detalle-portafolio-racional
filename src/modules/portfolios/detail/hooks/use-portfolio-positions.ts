import { useNavigate } from "@tanstack/react-router";
import { MARKET_SUFFIX, marketTicker, useAssetQuotesByTicker } from "@racional/api/market";
import type { PortfolioDetail } from "@racional/api/portfolios";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import { usePositionsSort } from "@/modules/portfolios/detail/store/positions-sort.store";
import {
  positionsTableRowsFor,
  sortPositionsTableRows,
} from "@/modules/portfolios/detail/utils/positions-table";

function positionTicker(assetId: string): string {
  return marketTicker(assetId, MARKET_SUFFIX.CL);
}

export function usePortfolioPositions(portfolio: PortfolioDetail) {
  const navigate = useNavigate();
  const sort = usePositionsSort();
  const baseRows = positionsTableRowsFor(portfolio);
  const tickers = baseRows
    .filter((row) => row.assetId !== CASH_ASSET_ID)
    .map((row) => positionTicker(row.assetId))
    .sort();
  const { data: quotes } = useAssetQuotesByTicker(tickers);
  const rows = sortPositionsTableRows(
    baseRows.map((row) => ({ ...row, quote: quotes?.get(positionTicker(row.assetId)) })),
    sort,
  );

  return {
    rows,
    sort,
    invested: rows.some((row) => row.percentage !== undefined),
    goToAsset: (assetId: string) => {
      void navigate({
        to: "/assets/$assetId",
        params: { assetId },
        search: { market: MARKET_SUFFIX.CL },
      });
    },
  };
}
