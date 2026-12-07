import { z } from "zod";
import {
  DEPOSIT_PAYMENT_METHOD,
  HORIZON_BUCKET,
  INVESTMENT_OBJECTIVE_BY_ID,
  INVESTMENT_OBJECTIVE_KEY,
  PORTFOLIO_HORIZON_YEARS,
  PORTFOLIO_NAME_MAX_LENGTH,
} from "../portfolios-constants";

const RISK_LEVEL = { MIN: 1, MAX: 10 } as const;

const PERCENTAGE_MAX = 100;

const investmentObjectiveKeySchema = z.union([
  z.string(),
  z.number().transform((id) => INVESTMENT_OBJECTIVE_BY_ID[id] ?? String(id)),
]);

const childInfoSchema = z.object({ name: z.string().optional(), icon: z.number() });

export const portfolioSummarySchema = z.object({
  id: z.string(),
  portfolioName: z.string().optional(),
  investmentObjective: investmentObjectiveKeySchema.optional(),
  childInfo: childInfoSchema.optional(),
  totalAmount: z.number(),
  totalAmountFormatted: z.string(),
  profitAmount: z.number(),
  profitAmountFormatted: z.string(),
  profitPercentage: z.number(),
  dailyProfitAmount: z.number(),
  dailyProfitPercentage: z.number(),
  goalProgress: z.number().optional(),
});

export const portfoliosListSchema = z.object({
  portfolios: z.array(portfolioSummarySchema),
  totalCashExcessFormatted: z.string().optional(),
});

const portfolioChartPointSchema = z.object({
  value: z.number(),
  contributions: z.number().optional(),
  timestamp: z.string(),
  isProjected: z.boolean().optional(),
});

const projectionScenariosSchema = z.object({
  pessimistic: z.array(portfolioChartPointSchema),
  optimistic: z.array(portfolioChartPointSchema),
});

export const portfolioChartSchema = z.object({
  data: z.array(portfolioChartPointSchema),
  scenarios: projectionScenariosSchema.optional(),
});

const portfolioProjectionSchema = z.object({
  data: z.array(portfolioChartPointSchema),
  scenarios: projectionScenariosSchema,
  projectionSummary: z.object({
    expectedTotalReturnPercent: z.number(),
  }),
});

export const recommendedPreviewParamsSchema = z.object({
  investmentObjective: z.enum(INVESTMENT_OBJECTIVE_KEY),
  investmentHorizon: z
    .number()
    .int()
    .min(PORTFOLIO_HORIZON_YEARS.MIN)
    .max(PORTFOLIO_HORIZON_YEARS.MAX),
  initialInvestmentAmount: z.number().min(0),
  monthlyInvestmentAmount: z.number().min(0).optional(),
});

export const portfolioPreviewParamsSchema = z.object({
  financialData: recommendedPreviewParamsSchema,
  riskLevel: z.number().int().min(RISK_LEVEL.MIN).max(RISK_LEVEL.MAX).nullable(),
});

export const recommendedAssetSchema = z.object({
  assetId: z.string(),
  assetName: z.string().optional(),
  assetClass: z.string().optional(),
  percentage: z.number(),
  displayIcon: z.string().optional(),
});

export const strategyPreviewSchema = z.object({
  composition: z.array(recommendedAssetSchema),
  expectedReturn: z.number(),
  standardDeviation: z.number(),
  horizonBucket: z.enum(HORIZON_BUCKET),
  riskLevel: z.number(),
  projection: portfolioProjectionSchema.optional(),
});

export const createRecommendedPortfolioInputSchema = z.object({
  financialData: recommendedPreviewParamsSchema,
  portfolioName: z.string().optional(),
  riskLevel: z.number().int().min(RISK_LEVEL.MIN).max(RISK_LEVEL.MAX).optional(),
  goalAmount: z.number().int().min(1).optional(),
});

export const compositionAssetInputSchema = z.object({
  assetId: z.string(),
  percentage: z.number().min(0),
});

export const createPersonalizedPortfolioInputSchema = z.object({
  financialData: recommendedPreviewParamsSchema,
  composition: z.array(compositionAssetInputSchema).min(1),
  portfolioName: z.string().optional(),
  goalAmount: z.number().int().min(1).optional(),
});

export const createPersonalizedPortfolioResultSchema = z.object({
  portfolioId: z.string(),
});

export const assetPortfoliosSchema = z.object({
  portfolios: z.array(
    z.object({
      portfolioId: z.string(),
      portfolioName: z.string(),
      investmentObjective: investmentObjectiveKeySchema.optional(),
      childInfo: childInfoSchema.optional(),
      amountFormatted: z.string().optional(),
      amountOfSharesFormatted: z.string().optional(),
    }),
  ),
  position: z
    .object({
      amount: z.number(),
      amountFormatted: z.string(),
      amountOfShares: z.number(),
      amountOfSharesFormatted: z.string(),
    })
    .nullable(),
});

export const createRecommendedPortfolioResultSchema = z.object({
  portfolioId: z.string(),
  riskLevel: z.number(),
  investmentHorizon: z.number(),
  horizonBucket: z.enum(HORIZON_BUCKET),
  recommendedPortfolio: z.object({
    composition: z.array(recommendedAssetSchema),
    expectedReturn: z.number(),
    standardDeviation: z.number(),
  }),
});

const portfolioPositionSchema = z.object({
  assetId: z.string(),
  assetName: z.string().optional(),
  displayIcon: z.string().optional(),
  amount: z.number(),
  amountFormatted: z.string(),
  amountOfShares: z.number(),
  sharePrice: z.number(),
  sharePriceFormatted: z.string(),
  percentage: z.number(),
  unrealizedPL: z.number().optional(),
});

export const portfolioDetailSchema = z.object({
  id: z.string(),
  portfolioName: z.string().optional(),
  investmentObjective: investmentObjectiveKeySchema.optional(),
  totalAmount: z.number(),
  totalAmountFormatted: z.string(),
  profitAmount: z.number(),
  profitAmountFormatted: z.string(),
  profitPercentage: z.number(),
  dailyProfitAmount: z.number(),
  dailyProfitAmountFormatted: z.string(),
  dailyProfitPercentage: z.number(),
  accumulatedInputAmount: z.number(),
  accumulatedInputAmountFormatted: z.string(),
  composition: z.array(portfolioPositionSchema),
  investmentHorizon: z.number().optional(),
  initialInvestmentAmount: z.number().optional(),
  monthlyInvestmentAmount: z.number().optional(),
  riskLevel: z.number().optional(),
  weekProfitAmountFormatted: z.string().optional(),
  weekProfitPercentage: z.number().optional(),
  monthProfitAmountFormatted: z.string().optional(),
  monthProfitPercentage: z.number().optional(),
  ytdProfitAmountFormatted: z.string().optional(),
  ytdProfitPercentage: z.number().optional(),
  mtdProfitAmountFormatted: z.string().optional(),
  mtdProfitPercentage: z.number().optional(),
  yearProfitAmountFormatted: z.string().optional(),
  yearProfitPercentage: z.number().optional(),
  lastUpdated: z.string().optional(),
  goalAmount: z.number().optional(),
  goalAmountFormatted: z.string().optional(),
  goalProgress: z.number().optional(),
  goalYear: z.number().optional(),
  createdAtYear: z.number().optional(),
  benefits: z
    .array(z.object({ iconUrl: z.string(), text: z.string(), url: z.string() }))
    .optional(),
  canArchive: z.boolean().optional(),
  canDelete: z.boolean().optional(),
  restartEmpty: z.boolean().optional(),
  cashExcessInProgress: z.number().optional(),
  withdrawalProgressAmount: z.number().optional(),
  isPersonalizedPortfolio: z.boolean().optional(),
  goalProgressLabel: z.string().optional(),
  strategicPortfolioComposition: z
    .object({
      portfolio: z
        .array(
          z.object({
            assetId: z.string(),
            assetName: z.string().optional(),
            displayIcon: z.string().optional(),
            percentage: z.number(),
            benefits: z.array(z.object({ id: z.string(), label: z.string() })).optional(),
          }),
        )
        .optional(),
    })
    .optional(),
});

const strategicCompositionInputSchema = z.object({
  portfolio: z.array(
    z.object({
      assetId: z.string(),
      percentage: z.number().min(0).max(PERCENTAGE_MAX),
    }),
  ),
  returnAmount: z.number().optional(),
  standardDeviation: z.number().optional(),
});

export const updatePortfolioInputSchema = z
  .object({
    portfolioId: z.string().min(1),
    portfolioName: z.string().min(1).max(PORTFOLIO_NAME_MAX_LENGTH).optional(),
    riskLevel: z.number().int().min(RISK_LEVEL.MIN).max(RISK_LEVEL.MAX).optional(),
    investmentHorizon: z
      .number()
      .int()
      .min(PORTFOLIO_HORIZON_YEARS.MIN)
      .max(PORTFOLIO_HORIZON_YEARS.MAX)
      .optional(),
    investmentObjective: z.enum(INVESTMENT_OBJECTIVE_KEY).optional(),
    monthlyInvestmentAmount: z.number().min(0).optional(),
    isPersonalizedPortfolio: z.boolean().optional(),
    strategicPortfolioComposition: strategicCompositionInputSchema.optional(),
    goalAmount: z.number().int().min(1).optional(),
  })
  .refine(
    (input) =>
      Object.entries(input).some(
        ([key, value]) => key !== "portfolioId" && value !== undefined,
      ),
    { message: "At least one field to update is required" },
  );

export const portfolioIdInputSchema = z.object({ portfolioId: z.string().min(1) });

export const strategyPreviewParamsSchema = z.object({
  riskLevel: z.number().int().min(RISK_LEVEL.MIN).max(RISK_LEVEL.MAX),
  investmentHorizon: z
    .number()
    .int()
    .min(PORTFOLIO_HORIZON_YEARS.MIN)
    .max(PORTFOLIO_HORIZON_YEARS.MAX),
  initialInvestmentAmount: z.number().min(0).optional(),
  monthlyInvestmentAmount: z.number().min(0).optional(),
});

export const portfolioTipSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string(),
  icon: z.string(),
  displayOrder: z.number(),
  actionUrl: z.string().optional(),
});

export const portfolioTipsSchema = z.object({
  tips: z.array(portfolioTipSchema),
});

export const depositPreviewInputSchema = z.object({
  amountCLP: z.number().positive(),
  paymentMethod: z.enum(Object.values(DEPOSIT_PAYMENT_METHOD)),
  portfolios: z.array(z.object({ portfolioId: z.string().min(1), percentage: z.number().positive() })).min(1),
});

const depositPreviewBuyItemSchema = z.object({
  assetId: z.string(),
  assetName: z.string().nullish(),
  displayIcon: z.string().nullish(),
  estimatedAmountFormatted: z.string(),
  estimatedSharesFormatted: z.string().nullable(),
  isPriceUnavailable: z.boolean(),
  priceFormatted: z.string(),
  portfolioWeightFormatted: z.string(),
});

const depositPreviewGoalSchema = z.object({
  progressAfterDeposit: z.number(),
  progressText: z.string(),
  contributionText: z.string(),
});

const depositInfoSheetSchema = z.object({
  title: z.string(),
  paragraphs: z.array(z.string()),
  confirmLabel: z.string(),
});

export const depositPreviewSchema = z.object({
  amountFormatted: z.string(),
  estimatedBuyAmountFormatted: z.string(),
  commissionFormatted: z.string(),
  sendToMarketText: z.string(),
  portfolios: z.array(
    z.object({
      portfolioId: z.string(),
      portfolioName: z.string(),
      riskLabel: z.string().nullable(),
      cashReinvestmentText: z.string().nullable(),
      buyBreakdown: z.array(depositPreviewBuyItemSchema),
      goal: depositPreviewGoalSchema.nullable(),
    }),
  ),
  negativeCash: z.object({ amountFormatted: z.string(), helpUrl: z.string() }).nullable(),
  infoSheets: z.object({ estimatedBuy: depositInfoSheetSchema, zeroShares: depositInfoSheetSchema }),
});
