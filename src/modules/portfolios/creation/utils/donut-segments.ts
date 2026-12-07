import type { RecommendedAsset } from "@racional/api/portfolios";
import { Currency, formatCurrency, type DonutSegment } from "@racional/ui";

import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import { GOAL_PREFIX } from "@/modules/portfolios/creation/constants/creation";
import { assetDisplayName } from "@/modules/portfolios/utils/asset-display-name";

export type SegmentSource = Pick<RecommendedAsset, "assetId" | "assetName" | "percentage">;

export function toDonutSegment(asset: SegmentSource): DonutSegment {
  const isCash = asset.assetId === CASH_ASSET_ID;

  return {
    id: asset.assetId,
    label: assetDisplayName(asset),
    sublabel: isCash ? "" : asset.assetId,
    percentage: asset.percentage,
  };
}

export function goalLabel(goalAmount: number | null, years: number): string {
  const target = goalAmount
    ? formatCurrency(goalAmount, Currency.CLP)
    : String(new Date().getFullYear() + years);

  return `${GOAL_PREFIX} ${target}`;
}
