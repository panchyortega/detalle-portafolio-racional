const MARKET_API_URL_FALLBACK = "https://market.dev.racional.cl";

const MARKET_GRAPHQL_PATH = "/graphql";

export function marketGraphqlUrl(): string {
  const base = process.env.MARKET_API_URL ?? MARKET_API_URL_FALLBACK;
  return new URL(MARKET_GRAPHQL_PATH, base).toString();
}

export const MARKET_DETAIL_STALE_TIME_MS = 60 * 1000;

export const MARKET_DETAIL_POLL_MS = 5 * 60 * 1000;

export const MARKET_LIVE_POLL_MS = 60 * 1000;

export const MARKET_LIVE_IDLE_POLL_MS = MARKET_DETAIL_POLL_MS;

export const MARKET_LIVE_FRESH_MS = 15 * 60 * 1000;

export const MARKET_ETF_STALE_TIME_MS = 30 * 60 * 1000;

export const MARKET_ICONS_STALE_TIME_MS = 60 * 60 * 1000;

export const MARKET_TIMEOUT_MS = 10 * 1000;

export const MARKET_MOVER_SIDE = {
  GAINERS: "GAINERS",
  LOSERS: "LOSERS",
} as const;

export type MarketMoverSide = (typeof MARKET_MOVER_SIDE)[keyof typeof MARKET_MOVER_SIDE];

export const MARKET_DISCOVER_LIMIT = 10;

export const MARKET_RECENTLY_ADDED_DAYS = 30;

export const MARKET_THEMES_STALE_TIME_MS = 5 * 60 * 1000;

export const MARKET_FINANCIALS_TIMEFRAME = "quarterly";

export const MARKET_SUFFIX = {
  US: "US",
  CL: "CL",
} as const;

export type MarketSuffix = (typeof MARKET_SUFFIX)[keyof typeof MARKET_SUFFIX];

export const MARKET_FUND_TYPES: readonly string[] = ["ETF", "ETN", "ETV", "ETS"];

export const marketAssetQueryKey = (ticker: string) =>
  ["market", "asset", ticker] as const;

export const marketLiveQueryKey = (ticker: string) =>
  ["market", "live", ticker] as const;

export const marketQuoteQueryKey = (ticker: string, range: string) =>
  ["market", "quote", ticker, range] as const;

export const marketQuotesQueryKey = (tickers: string[]) =>
  ["market", "quotes", tickers] as const;

export const marketOverviewQueryKey = (tickers: string[], market: string) =>
  ["market", "overview", market, tickers] as const;

export const marketMoversQueryKey = (side: MarketMoverSide) =>
  ["market", "movers", side] as const;

export const marketRecentlyAddedQueryKey = ["market", "recently-added"] as const;

export const marketThemesQueryKey = ["market", "themes"] as const;

export const marketThemeQueryKey = (code: string) =>
  ["market", "themes", code] as const;

export const marketEtfQueryKey = (ticker: string) =>
  ["market", "etf", ticker] as const;
