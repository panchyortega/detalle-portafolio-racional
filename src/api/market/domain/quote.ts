import { MARKET_PERIOD, MARKET_PHASE } from "./schemas";
import type {
  MarketAssetQuoteRaw,
  MarketOverview,
  MarketOverviewRaw,
  MarketQuote,
  MarketTrend,
} from "./types";

export function toMarketQuote(quote: MarketAssetQuoteRaw): MarketQuote {
  const points = quote.intraday.map((point) => point.price);
  const returnOf = (period: string) =>
    quote.returns.find((item) => item.periodType === period)?.returnPercent ?? null;
  return {
    ticker: quote.ticker,
    name: quote.name,
    type: quote.type,
    currency: quote.currency,
    iconUrl: quote.profile?.iconUrl ?? null,
    price: quote.live?.price ?? points.at(-1) ?? null,
    dayPercent: returnOf(MARKET_PERIOD.ONE_DAY),
    ytdPercent: returnOf(MARKET_PERIOD.YEAR_TO_DATE),
    points,
  };
}

function toFxTrend(fx: MarketOverviewRaw["fx"]): MarketTrend {
  return {
    price: fx.last?.price ?? null,
    dayPercent: fx.change?.changePercent ?? null,
    points: fx.intraday.map((point) => point.price),
  };
}

export function toMarketOverview(raw: MarketOverviewRaw): MarketOverview {
  return {
    quotes: raw.assets.map((asset) => toMarketQuote(asset)),
    fx: toFxTrend(raw.fx),
    isOpen: raw.marketStatus?.isOpen ?? false,
    opensAt:
      raw.marketStatus?.nextSessions.find((session) => session.phase === MARKET_PHASE.REGULAR)
        ?.opensAt ?? null,
  };
}
