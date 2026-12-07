import type { PortfolioSummary } from "@racional/api/portfolios";

export function panelPortfolios(
  portfolios: readonly PortfolioSummary[],
  selectedId: string,
): PortfolioSummary[] {
  return portfolios
    .filter((portfolio) => portfolio.totalAmount > 0 || portfolio.id === selectedId)
    .sort((left, right) => right.totalAmount - left.totalAmount);
}
