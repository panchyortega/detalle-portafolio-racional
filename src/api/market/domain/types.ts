import type { z } from "zod";
import type {
  assetQuoteSchema,
  marketOverviewResponseSchema,
  marketThemeAssetSchema,
  marketThemeSchema,
  assetHoldingSchema,
  assetMarketSchema,
  assetProfileSchema,
  companySnapshotSchema,
  dayBarSchema,
  dividendSchema,
  etfAlternativePickSchema,
  etfAlternativeSegmentSchema,
  etfBreakdownItemSchema,
  etfHoldingSchema,
  etfVitalsSchema,
  financialLineItemSchema,
  financialReportSchema,
  historyPointSchema,
  intradayPointSchema,
  livePriceSchema,
  newsItemSchema,
  periodReturnSchema,
  priceBarSchema,
  priceQuoteSchema,
  quoteReturnSchema,
  extendedQuoteSchema,
  assetChartSchema,
  chartPointSchema,
  assetQuoteResponseSchema,
  assetLiveResponseSchema,
  quotePointSchema,
  ratioValueSchema,
  splitSchema,
  shortInterestSchema,
  shortVolumeSchema,
  ipoSchema,
  tickerEventSchema,
  ETF_PICK,
  ETF_TAXONOMY,
  MARKET_CURRENCY,
  MARKET_PERIOD,
  MARKET_PHASE,
} from "./schemas";

export type MarketCurrency = (typeof MARKET_CURRENCY)[keyof typeof MARKET_CURRENCY];
export type MarketPhase = (typeof MARKET_PHASE)[keyof typeof MARKET_PHASE];
export type EtfTaxonomy = (typeof ETF_TAXONOMY)[keyof typeof ETF_TAXONOMY];
export type EtfPick = (typeof ETF_PICK)[keyof typeof ETF_PICK];
export type MarketPeriod = (typeof MARKET_PERIOD)[keyof typeof MARKET_PERIOD];

export type MarketPriceBar = z.infer<typeof priceBarSchema>;
export type MarketLivePrice = z.infer<typeof livePriceSchema>;
export type MarketDayBar = z.infer<typeof dayBarSchema>;
export type MarketIntradayPoint = z.infer<typeof intradayPointSchema>;
export type MarketQuotePoint = z.infer<typeof quotePointSchema>;
export type MarketHistoryPoint = z.infer<typeof historyPointSchema>;
export type MarketPeriodReturn = z.infer<typeof periodReturnSchema>;
export type MarketQuoteReturn = z.infer<typeof quoteReturnSchema>;
export type MarketExtendedQuote = z.infer<typeof extendedQuoteSchema>;
export type MarketPriceQuote = z.infer<typeof priceQuoteSchema>;
export type MarketChartPoint = z.infer<typeof chartPointSchema>;
export type MarketAssetChart = z.infer<typeof assetChartSchema>;
export type MarketAssetQuote = NonNullable<z.infer<typeof assetQuoteResponseSchema>["asset"]>;
export type MarketAssetLive = NonNullable<z.infer<typeof assetLiveResponseSchema>["asset"]>;
export type MarketProfile = z.infer<typeof assetProfileSchema>;
export type MarketHolding = z.infer<typeof assetHoldingSchema>;
export type MarketSnapshot = z.infer<typeof companySnapshotSchema>;
export type MarketRatio = z.infer<typeof ratioValueSchema>;
export type MarketDividend = z.infer<typeof dividendSchema>;
export type MarketNewsItem = z.infer<typeof newsItemSchema>;
export type MarketFinancialLineItem = z.infer<typeof financialLineItemSchema>;
export type MarketFinancialReport = z.infer<typeof financialReportSchema>;
export type MarketSplit = z.infer<typeof splitSchema>;
export type MarketShortInterest = z.infer<typeof shortInterestSchema>;
export type MarketShortVolume = z.infer<typeof shortVolumeSchema>;
export type MarketIpo = z.infer<typeof ipoSchema>;
export type MarketTickerEvent = z.infer<typeof tickerEventSchema>;
export type AssetMarket = z.infer<typeof assetMarketSchema> & {
  sessionPhase: MarketPhase | null;
  sessionDate: string | null;
};

export type MarketAssetQuoteRaw = z.infer<typeof assetQuoteSchema>;
export type MarketOverviewRaw = z.infer<typeof marketOverviewResponseSchema>;

export interface MarketTrend {
  price: number | null;
  dayPercent: number | null;
  points: number[];
}

export interface MarketQuote extends MarketTrend {
  ticker: string;
  name: string;
  type: string;
  currency: MarketCurrency;
  iconUrl: string | null;
  ytdPercent: number | null;
}

export interface MarketRecentlyAddedQuote extends MarketQuote {
  addedAt: string | null;
}

export type MarketTheme = z.infer<typeof marketThemeSchema>;
export type MarketThemeAsset = z.infer<typeof marketThemeAssetSchema>;
export type MarketThemeDetail = MarketTheme & { assets: MarketThemeAsset[] };

export interface MarketOverview {
  quotes: MarketQuote[];
  fx: MarketTrend;
  isOpen: boolean;
  opensAt: string | null;
}

export type MarketEtfVitals = z.infer<typeof etfVitalsSchema>;
export type MarketEtfHolding = z.infer<typeof etfHoldingSchema>;
export type MarketEtfBreakdownItem = z.infer<typeof etfBreakdownItemSchema>;
export type MarketEtfAlternativePick = z.infer<typeof etfAlternativePickSchema>;
export type MarketEtfAlternativeSegment = z.infer<typeof etfAlternativeSegmentSchema>;
export interface MarketEtf {
  vitals: MarketEtfVitals | null;
  holdings: MarketEtfHolding[];
  countries: MarketEtfBreakdownItem[];
  sectors: MarketEtfBreakdownItem[];
  regions: MarketEtfBreakdownItem[];
  marketCaps: MarketEtfBreakdownItem[];
  assetAllocation: MarketEtfBreakdownItem[];
  alternatives: MarketEtfAlternativeSegment[];
}
