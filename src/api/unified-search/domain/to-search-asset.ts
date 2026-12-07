import type { SearchAsset, UnifiedStockResult } from "./types";

export function toSearchAsset(stock: UnifiedStockResult): SearchAsset {
  return {
    id: stock.symbol,
    name: stock.name,
    type: stock.type ?? "",
    market: stock.market,
    iconUrl: stock.logoUrl ?? "",
    isNew: stock.isNew,
    benefits: stock.benefits,
  };
}
