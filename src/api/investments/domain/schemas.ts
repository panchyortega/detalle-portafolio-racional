import { z } from "zod";

const performanceDetailsSchema = z.object({
  percentage: z.number(),
  amount: z.number(),
  amountFormatted: z.string(),
});

const chartPointSchema = z.object({
  amount: z.number(),
  amountUSD: z.number().optional(),
  contributions: z.number().optional(),
  contributionsUSD: z.number().optional(),
  date: z.string().nullish(),
});

const viewSummarySchema = z.object({
  currency: z.string(),
  totals: z.object({
    totalAmount: z.number(),
    totalAmountFormatted: z.string(),
    totalAmountCLP: z.number().optional(),
    performance: z.record(z.string(), performanceDetailsSchema).optional(),
  }),
  charts: z.record(z.string(), z.array(chartPointSchema)).optional(),
  isMarketOpen: z.boolean().optional(),
  updatedAtLabel: z.string().optional(),
  restartEmpty: z.boolean().optional(),
  chartsPending: z.boolean().optional(),
});

export const investmentSummarySchema = z.object({
  views: z.object({
    total: viewSummarySchema.nullable(),
    stocks: viewSummarySchema.nullable(),
    portfolios: viewSummarySchema.nullable(),
  }),
});
