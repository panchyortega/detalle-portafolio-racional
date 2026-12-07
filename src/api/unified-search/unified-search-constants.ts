export const SEARCH_ASSET_TYPE = {
  EQUITY: "EQUITY",
  ETF: "ETF",
} as const;

export type SearchAssetType = (typeof SEARCH_ASSET_TYPE)[keyof typeof SEARCH_ASSET_TYPE];

export const SEARCH_RESULT_KIND = {
  STOCK: "stock",
} as const;

export const SEARCH_MARKET = {
  US: "US",
  CL: "CL",
} as const;

export type SearchMarket = (typeof SEARCH_MARKET)[keyof typeof SEARCH_MARKET];

const CLP_CURRENCY = "CLP";

export function marketForCurrency(currency: string): SearchMarket {
  return currency === CLP_CURRENCY ? SEARCH_MARKET.CL : SEARCH_MARKET.US;
}

export const SEARCH_PAGE_SIZE = 20;

export const RECOMMENDED_ASSETS_STALE_TIME_MS = 300_000;

export const ASSETS_BY_IDS_STALE_TIME_MS = 300_000;

export const ASSETS_BY_IDS_MAX_IDS = 100;

export const unifiedSearchQueryKey = (
  q: string | undefined,
  type: string | undefined,
  market: string | undefined,
  isNew?: boolean,
) => ["unified-search", "results", q ?? "", type ?? "", market ?? "", isNew ?? false] as const;

export const RECOMMENDED_ASSETS_QUERY_KEY = ["unified-search", "recommended"] as const;

export const assetsByIdsQueryKey = (ids: readonly string[]) =>
  ["unified-search", "by-ids", ...ids] as const;
