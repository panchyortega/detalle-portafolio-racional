import type { MarketQuote } from "@racional/api/market";
import type { PortfolioDetail, StrategicAsset } from "@racional/api/portfolios";
import { Currency, formatCurrency } from "@racional/ui";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import {
  POSITIONS_SORT_COLUMN,
  type PositionsSort,
  type PositionsSortColumn,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { sortRows } from "@/modules/table-sort/utils/sort-rows";

export interface PositionsTableRow {
  assetId: string;
  assetName?: string;
  displayIcon?: string;
  amount: number;
  amountFormatted: string;
  sharesCount?: number;
  percentage?: number;
  targetPercentage: number;
  benefits: NonNullable<StrategicAsset["benefits"]>;
  quote?: MarketQuote;
}

function compareRows(a: PositionsTableRow, b: PositionsTableRow): number {
  if (a.assetId === CASH_ASSET_ID) return 1;
  if (b.assetId === CASH_ASSET_ID) return -1;
  return b.amount - a.amount || b.targetPercentage - a.targetPercentage;
}

export function positionsTableRowsFor(portfolio: PortfolioDetail): PositionsTableRow[] {
  const strategy = portfolio.strategicPortfolioComposition?.portfolio ?? [];
  const invested = portfolio.composition.filter((position) => position.amount > 0);
  const strategyById = new Map(strategy.map((asset) => [asset.assetId, asset]));
  const investedIds = new Set(invested.map((position) => position.assetId));
  const hasInvestments = invested.length > 0;

  const positionRows = invested.map((position): PositionsTableRow => {
    const target = strategyById.get(position.assetId);
    return {
      assetId: position.assetId,
      assetName: position.assetName,
      displayIcon: position.displayIcon,
      amount: position.amount,
      amountFormatted: position.amountFormatted,
      sharesCount: position.assetId === CASH_ASSET_ID ? undefined : position.amountOfShares,
      percentage: position.percentage,
      targetPercentage: target?.percentage ?? 0,
      benefits: target?.benefits ?? [],
    };
  });

  const strategyOnlyRows = strategy
    .filter((asset) => asset.percentage > 0 && !investedIds.has(asset.assetId))
    .map((asset): PositionsTableRow => ({
      assetId: asset.assetId,
      assetName: asset.assetName,
      displayIcon: asset.displayIcon,
      amount: 0,
      amountFormatted: formatCurrency(0, Currency.CLP),
      sharesCount: hasInvestments && asset.assetId !== CASH_ASSET_ID ? 0 : undefined,
      percentage: hasInvestments ? 0 : undefined,
      targetPercentage: asset.percentage,
      benefits: asset.benefits ?? [],
    }));

  return [...positionRows, ...strategyOnlyRows].sort(compareRows);
}

function sortValueOf(row: PositionsTableRow, column: PositionsSortColumn): number | undefined {
  switch (column) {
    case POSITIONS_SORT_COLUMN.VALUE:
      return row.amount;
    case POSITIONS_SORT_COLUMN.DISTRIBUTION:
      return row.percentage ?? row.targetPercentage;
    case POSITIONS_SORT_COLUMN.PRICE:
      return row.quote?.price ?? undefined;
  }
}

export function sortPositionsTableRows(rows: PositionsTableRow[], sort: PositionsSort): PositionsTableRow[] {
  const assets = rows.filter((row) => row.assetId !== CASH_ASSET_ID);
  const cash = rows.filter((row) => row.assetId === CASH_ASSET_ID);
  return [...sortRows(assets, sort, sortValueOf), ...cash];
}
