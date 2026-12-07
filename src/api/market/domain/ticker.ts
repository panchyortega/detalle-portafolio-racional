import { MARKET_SUFFIX, type MarketSuffix } from "../market-constants";

const CLP_CURRENCY = "CLP";
const SUFFIXES = Object.values(MARKET_SUFFIX);

export function marketSuffixFor(market: string | undefined, currency?: string): MarketSuffix {
  if (market === MARKET_SUFFIX.CL || currency === CLP_CURRENCY) return MARKET_SUFFIX.CL;
  return MARKET_SUFFIX.US;
}

export function marketSymbol(ticker: string): string {
  const upper = ticker.toUpperCase();
  const separator = upper.lastIndexOf(".");
  if (separator <= 0) return upper;

  const tail = upper.slice(separator + 1);
  return SUFFIXES.some((suffix) => suffix === tail) ? upper.slice(0, separator) : upper;
}

export function tickerMarket(ticker: string): string {
  return ticker.slice(ticker.lastIndexOf(".") + 1);
}

export function marketTicker(assetId: string, suffix: MarketSuffix): string {
  return `${marketSymbol(assetId)}.${suffix}`;
}
