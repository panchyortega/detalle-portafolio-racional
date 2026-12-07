import { z } from "zod";

export const MARKET_CURRENCY = {
  USD: "USD",
  CLP: "CLP",
} as const;

export const MARKET_PHASE = {
  PRE: "pre",
  REGULAR: "regular",
  POST: "post",
} as const;

export const BROKER_STATUS = {
  ACTIVE: "ACTIVE",
  HALTED: "HALTED",
  CLOSE_ONLY: "CLOSE_ONLY",
  INACTIVE: "INACTIVE",
  EXPIRED: "EXPIRED",
} as const;

export const MARKET_PERIOD = {
  ONE_DAY: "1D",
  MONTH_TO_DATE: "MTD",
  ONE_MONTH: "1M",
  YEAR_TO_DATE: "YTD",
  ONE_YEAR: "1Y",
  FIVE_YEARS: "5Y",
} as const;

export const ETF_TAXONOMY = {
  ETFDB_CATEGORY: "ETFDB_CATEGORY",
  FACTSET_SEGMENT: "FACTSET_SEGMENT",
} as const;

export const ETF_PICK = {
  CHEAPEST: "CHEAPEST",
  LARGEST_AUM: "LARGEST_AUM",
  MOST_LIQUID: "MOST_LIQUID",
  TOP_YTD: "TOP_YTD",
} as const;

const marketCurrencySchema = z.enum(MARKET_CURRENCY);

export const priceBarSchema = z.object({
  ts: z.string(),
  open: z.number(),
  high: z.number(),
  low: z.number(),
  close: z.number(),
  adjustedClose: z.number().nullable(),
  previousClose: z.number().nullable(),
  change: z.number().nullable(),
  changePercent: z.number().nullable(),
  volume: z.number().nullable(),
});

export const livePriceSchema = z.object({
  price: z.number(),
  ts: z.string(),
  bid: z.number().nullable(),
  ask: z.number().nullable(),
  bidSize: z.number().nullable(),
  askSize: z.number().nullable(),
  volume: z.number().nullable(),
  amount: z.number().nullable(),
  vwap: z.number().nullable(),
  refPrice: z.number().nullable(),
});

export const quotePointSchema = z.object({
  ts: z.string(),
  bid: z.number(),
  ask: z.number(),
  bidSize: z.number().nullable(),
  askSize: z.number().nullable(),
});

export const dayBarSchema = z.object({
  open: z.number().nullable(),
  high: z.number().nullable(),
  low: z.number().nullable(),
  close: z.number(),
  volume: z.number().nullable(),
  previousClose: z.number().nullable(),
  change: z.number().nullable(),
  changePercent: z.number().nullable(),
  ts: z.string(),
});

export const intradayPointSchema = z.object({
  ts: z.string(),
  price: z.number(),
  phase: z.enum(MARKET_PHASE),
});

export const historyPointSchema = z.object({
  ts: z.string(),
  close: z.number(),
  adjustedClose: z.number().nullable(),
});

export const periodReturnSchema = z.object({
  periodType: z.string(),
  returnPercent: z.number(),
  baselinePrice: z.number(),
  baselineDate: z.string(),
});

export const quoteReturnSchema = periodReturnSchema.extend({ returnAmount: z.number() });

export const extendedQuoteSchema = z.object({
  phase: z.enum(MARKET_PHASE),
  price: z.number(),
  change: z.number(),
  changePercent: z.number(),
});

export const priceQuoteSchema = z.object({
  price: z.number(),
  phase: z.enum(MARKET_PHASE).nullable(),
  previousClose: z.number().nullable(),
  returns: z.array(quoteReturnSchema),
  extended: extendedQuoteSchema.nullable(),
});

export const chartPointSchema = z.object({
  ts: z.string(),
  price: z.number(),
  phase: z.enum(MARKET_PHASE).nullable(),
  offset: z.number().nullable(),
  listing: z.boolean().nullable(),
});

export const assetChartSchema = z.object({
  range: z.string(),
  from: z.string().nullable(),
  points: z.array(chartPointSchema),
  baseline: z.number().nullable(),
  change: z.number(),
  changePercent: z.number(),
  since: z.string().nullable(),
});

export const assetHoldingSchema = z.object({
  title: z.string(),
  percentage: z.number(),
  iconUrl: z.string().nullable(),
});

export const assetProfileSchema = z.object({
  description: z.string().nullable(),
  spanishDescription: z.string().nullable(),
  homepageUrl: z.string().nullable(),
  logoUrl: z.string().nullable(),
  sicDescription: z.string().nullable(),
  themes: z.array(z.object({ code: z.string(), title: z.string(), iconUrl: z.string().nullable() })),
  brochureUrl: z.string().nullable(),
  taxBenefit: z.string().nullable(),
  administrator: z.string().nullable(),
  administratorCommission: z.number().nullable(),
  expenseRatio: z.number().nullable(),
  holdingsCount: z.number().nullable(),
  companyHoldings: z.array(assetHoldingSchema),
  countryHoldings: z.array(assetHoldingSchema),
});

export const companySnapshotSchema = z.object({
  asOf: z.string(),
  marketCap: z.number().nullable(),
  sharesOutstanding: z.number().nullable(),
  floatShares: z.number().nullable(),
  totalEmployees: z.number().nullable(),
});

export const ratioValueSchema = z.object({
  metric: z.string(),
  value: z.number().nullable(),
  asOf: z.string(),
});

export const dividendSchema = z.object({
  exDividendDate: z.string(),
  cashAmount: z.number(),
  currency: z.string(),
  payDate: z.string().nullable(),
});

export const newsItemSchema = z.object({
  title: z.string(),
  publishedAt: z.string(),
  publisher: z.string().nullable(),
  articleUrl: z.string().nullable(),
  imageUrl: z.string().nullable(),
  description: z.string().nullable(),
  sentiment: z.string().nullable(),
});

export const splitSchema = z.object({
  executionDate: z.string(),
  splitFrom: z.number(),
  splitTo: z.number(),
});

export const financialLineItemSchema = z.object({
  metric: z.string(),
  statement: z.string().nullable(),
  orderIndex: z.number().nullable(),
  value: z.number().nullable(),
  unit: z.string().nullable(),
});

export const financialReportSchema = z.object({
  fiscalYear: z.number(),
  fiscalPeriod: z.string(),
  endDate: z.string().nullable(),
  filingDate: z.string().nullable(),
  sourceUrl: z.string().nullable(),
  lineItems: z.array(financialLineItemSchema),
});

export const shortInterestSchema = z.object({
  settlementDate: z.string(),
  shortInterest: z.number().nullable(),
  avgDailyVolume: z.number().nullable(),
  daysToCover: z.number().nullable(),
});

export const shortVolumeSchema = z.object({
  tradeDate: z.string(),
  shortVolume: z.number().nullable(),
  totalVolume: z.number().nullable(),
});

export const tickerEventSchema = z.object({
  eventDate: z.string(),
  type: z.string(),
  ticker: z.string().nullable(),
});

export const ipoSchema = z.object({
  ipoDate: z.string().nullable(),
  status: z.string(),
  offeringPrice: z.number().nullable(),
});

export const assetMarketSchema = z.object({
  ticker: z.string(),
  name: z.string(),
  type: z.string(),
  status: z.string(),
  currency: marketCurrencySchema,
  brokerStatus: z.string().nullable(),
  hasTraded: z.boolean().nullish(),
  brokerExtendedHours: z.boolean().nullable(),
  exchange: z.string().nullable(),
  delistedAt: z.string().nullable(),
  latestPrice: priceBarSchema.nullable(),
  live: livePriceSchema.nullable(),
  day: dayBarSchema.nullable(),
  intraday: z.array(intradayPointSchema),
  quotes: z.array(quotePointSchema),
  quote: priceQuoteSchema.nullable(),
  charts: z.array(assetChartSchema),
  profile: assetProfileSchema.nullable(),
  latestSnapshot: companySnapshotSchema.nullable(),
  ratios: z.array(ratioValueSchema),
  dividends: z.array(dividendSchema),
  splits: z.array(splitSchema),
  shortInterest: z.array(shortInterestSchema),
  shortVolume: z.array(shortVolumeSchema),
  ipos: z.array(ipoSchema),
  tickerEvents: z.array(tickerEventSchema),
  news: z.array(newsItemSchema),
  financials: z.array(financialReportSchema),
});

export const assetMarketResponseSchema = z.object({
  asset: assetMarketSchema.nullable(),
  marketStatus: z.object({ phase: z.enum(MARKET_PHASE).nullable(), date: z.string() }).nullable(),
});

export const assetLiveResponseSchema = z.object({
  asset: z
    .object({
      brokerStatus: z.string().nullable(),
      hasTraded: z.boolean().nullish(),
      live: livePriceSchema.nullable(),
    })
    .nullable(),
});

export const assetQuoteResponseSchema = z.object({
  asset: z
    .object({
      live: livePriceSchema.nullable(),
      quote: priceQuoteSchema.nullable(),
      chart: assetChartSchema.nullable(),
    })
    .nullable(),
});

export const assetQuoteSchema = z.object({
  ticker: z.string(),
  name: z.string(),
  type: z.string(),
  currency: marketCurrencySchema,
  live: z.object({ price: z.number() }).nullable(),
  intraday: z.array(z.object({ price: z.number() })),
  returns: z.array(z.object({ periodType: z.string(), returnPercent: z.number() })),
  profile: z.object({ iconUrl: z.string().nullable() }).nullable(),
});

export const assetQuotesResponseSchema = z.object({
  assets: z.array(assetQuoteSchema),
});

export const marketMoversResponseSchema = z.object({
  movers: z.array(z.object({ changePercent: z.number(), asset: assetQuoteSchema })),
});

export const marketRecentlyAddedResponseSchema = z.object({
  recentlyAdded: z.array(assetQuoteSchema.extend({ activatedAt: z.string().nullable() })),
});

export const marketThemeSchema = z.object({
  code: z.string(),
  title: z.string(),
  iconUrl: z.string().nullable(),
  description: z.string().nullable(),
  order: z.number(),
});

export const marketThemeAssetSchema = z.object({
  ticker: z.string(),
  name: z.string(),
  type: z.string(),
  iconUrl: z.string().nullable(),
});

export const marketThemesResponseSchema = z.object({
  themes: z.array(marketThemeSchema),
});

export const marketThemeResponseSchema = z.object({
  theme: marketThemeSchema.extend({ assets: z.array(marketThemeAssetSchema) }).nullable(),
});

export const marketOverviewResponseSchema = z.object({
  assets: z.array(assetQuoteSchema),
  fx: z.object({
    last: z.object({ price: z.number() }).nullable(),
    intraday: z.array(z.object({ price: z.number() })),
    change: z.object({ changePercent: z.number() }).nullable(),
  }),
  marketStatus: z
    .object({
      isOpen: z.boolean(),
      nextSessions: z.array(z.object({ phase: z.string(), opensAt: z.string() })),
    })
    .nullable(),
});

const assetLogoProfileSchema = z.object({
  iconUrl: z.string().nullable(),
  logoUrl: z.string().nullable(),
});

export const etfVitalsSchema = z.object({
  issuer: z.string().nullable(),
  brand: z.string().nullable(),
  structure: z.string().nullable(),
  indexTracked: z.string().nullable(),
  assetClass: z.string().nullable(),
  assetClassSize: z.string().nullable(),
  assetClassStyle: z.string().nullable(),
  regionGeneral: z.string().nullable(),
  regionSpecific: z.string().nullable(),
  factsetSegment: z.string().nullable(),
  factsetWeightingScheme: z.string().nullable(),
  inceptionDate: z.string().nullable(),
  homePageUrl: z.string().nullable(),
  aum: z.number().nullable(),
  sharesOutstanding: z.number().nullable(),
  avgVolume1m: z.number().nullable(),
  avgVolume3m: z.number().nullable(),
  beta: z.number().nullable(),
  standardDeviation: z.number().nullable(),
  trackingDifferenceMedian: z.number().nullable(),
  medianPremiumDiscount: z.number().nullable(),
  annualDividendRate: z.number().nullable(),
  annualDividendYield: z.number().nullable(),
  taxOnDistributions: z.string().nullable(),
  scrapedAt: z.string(),
});

export const etfHoldingSchema = z.object({
  rank: z.number(),
  weight: z.number(),
  symbol: z.string().nullable(),
  name: z.string().nullable(),
  asset: z
    .object({ ticker: z.string(), name: z.string(), profile: assetLogoProfileSchema.nullable() })
    .nullable(),
});

export const etfBreakdownItemSchema = z.object({
  label: z.string(),
  weight: z.number(),
});

export const etfAlternativePickSchema = z.object({
  pick: z.enum(ETF_PICK),
  symbol: z.string().nullable(),
  expenseRatio: z.number().nullable(),
  aum: z.number().nullable(),
  avgDailyVolume: z.number().nullable(),
  ytdReturn: z.number().nullable(),
  asset: z.object({ ticker: z.string(), name: z.string() }).nullable(),
});

export const etfAlternativeSegmentSchema = z.object({
  taxonomy: z.enum(ETF_TAXONOMY),
  name: z.string(),
  picks: z.array(etfAlternativePickSchema),
});

export const assetEtfSchema = z.object({
  etfVitals: etfVitalsSchema.nullable(),
  etfHoldings: z.array(etfHoldingSchema),
  etfBreakdowns: z
    .object({
      country: z.array(etfBreakdownItemSchema),
      sector: z.array(etfBreakdownItemSchema),
      region: z.array(etfBreakdownItemSchema),
      marketCap: z.array(etfBreakdownItemSchema),
      assetAllocation: z.array(etfBreakdownItemSchema),
    })
    .nullable(),
  etfAlternatives: z.array(etfAlternativeSegmentSchema),
});

export const assetEtfResponseSchema = z.object({
  asset: assetEtfSchema.nullable(),
});


export const graphqlErrorSchema = z.object({
  message: z.string(),
  path: z.array(z.union([z.string(), z.number()])).optional(),
});
