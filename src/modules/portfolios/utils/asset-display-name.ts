import type { StrategicAsset } from "@racional/api/portfolios";
import { CASH_ASSET_ID, CASH_LABEL } from "@/modules/portfolios/constants/portfolios";

export function assetDisplayName(asset: Pick<StrategicAsset, "assetId" | "assetName">): string {
  return asset.assetId === CASH_ASSET_ID ? CASH_LABEL : (asset.assetName ?? asset.assetId);
}
