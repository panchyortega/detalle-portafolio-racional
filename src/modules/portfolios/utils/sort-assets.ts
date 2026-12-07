import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";

export interface SortableAsset {
  assetId: string;
  percentage: number;
}

export function sortAssetsCashLast<T extends SortableAsset>(assets: T[]): T[] {
  return [...assets].sort((a, b) => {
    if (a.assetId === CASH_ASSET_ID) return 1;
    if (b.assetId === CASH_ASSET_ID) return -1;
    return b.percentage - a.percentage;
  });
}
