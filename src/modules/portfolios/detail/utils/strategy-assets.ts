import type { PortfolioDetail, PortfolioPosition, StrategicAsset } from "@racional/api/portfolios";
import { sortAssetsCashLast } from "@/modules/portfolios/utils/sort-assets";

export function toStrategicAsset(position: PortfolioPosition): StrategicAsset {
  return {
    assetId: position.assetId,
    assetName: position.assetName,
    displayIcon: position.displayIcon,
    percentage: position.percentage,
  };
}

export function strategySourceFor(portfolio: PortfolioDetail): StrategicAsset[] {
  const strategic = portfolio.strategicPortfolioComposition?.portfolio;
  return strategic && strategic.length > 0
    ? strategic
    : portfolio.composition.map(toStrategicAsset);
}

export function strategyAssetsFor(portfolio: PortfolioDetail): StrategicAsset[] {
  return sortAssetsCashLast(strategySourceFor(portfolio));
}
