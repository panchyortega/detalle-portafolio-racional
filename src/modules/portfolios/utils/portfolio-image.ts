import type { PortfolioDetail } from "@racional/api/portfolios";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import { objectiveImageFor } from "@/modules/portfolios/utils/objective-image";

export function portfolioImageFor(portfolio: PortfolioDetail): string | null {
  if (portfolio.investmentObjective) return objectiveImageFor(portfolio.investmentObjective);
  const assets = (portfolio.strategicPortfolioComposition?.portfolio ?? []).filter(
    (asset) => asset.assetId !== CASH_ASSET_ID && asset.percentage > 0,
  );
  const single = assets.length === 1 ? assets[0] : undefined;
  return single?.displayIcon ?? objectiveImageFor(portfolio.investmentObjective);
}
