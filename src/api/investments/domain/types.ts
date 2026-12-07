import type { z } from "zod";
import type { investmentSummarySchema } from "./schemas";

export const INVESTMENT_VIEW = {
  TOTAL: "total",
  STOCKS: "stocks",
  PORTFOLIOS: "portfolios",
} as const;

export type InvestmentView = (typeof INVESTMENT_VIEW)[keyof typeof INVESTMENT_VIEW];

export type InvestmentSummary = z.infer<typeof investmentSummarySchema>;

export type ViewSummary = NonNullable<InvestmentSummary["views"]["total"]>;

export type ChartPoint = NonNullable<ViewSummary["charts"]>[string][number];
