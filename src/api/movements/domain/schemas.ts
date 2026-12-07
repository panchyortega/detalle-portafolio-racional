import { z } from "zod";
import {
  CASH_REINVESTMENT_NOTICE_KIND_VALUES,
  MOVEMENT_ACTION_TYPE_VALUES,
  MOVEMENT_CATEGORY_VALUES,
  MOVEMENT_CURRENCY_VALUES,
  MOVEMENT_FAILURE_ACTION_VALUES,
  MOVEMENT_FAILURE_KIND_VALUES,
  MOVEMENT_TYPE_VALUES,
} from "../movements-constants";

const corporateActionBreakdownRowSchema = z.object({
  label: z.string(),
  value: z.string(),
  highlight: z.boolean().optional(),
});

export const corporateActionSchema = z.object({
  description: z.string().optional(),
  breakdownRows: z.array(corporateActionBreakdownRowSchema).optional(),
  educationalText: z.string().optional(),
  articleUrlText: z.string().optional(),
  articleUrl: z.string().optional(),
});

export const movementSchema = z.object({
  id: z.string(),
  type: z.enum(MOVEMENT_TYPE_VALUES),
  status: z.string(),
  label: z.string(),
  amount: z.string().nullish(),
  amountFormatted: z.string().nullish(),
  currency: z.enum(MOVEMENT_CURRENCY_VALUES),
  createdAt: z.string(),
  isDWOrder: z.boolean().optional(),
  isPrize: z.boolean().optional(),
  fromRecurring: z.boolean().optional(),
  assetId: z.string().optional(),
  portfolioId: z.string().optional(),
  khipuTransferId: z.string().optional(),
  originalData: corporateActionSchema.optional(),
});

export const recentMovementsResponseSchema = z.object({
  data: z.array(movementSchema),
});

export const pendingMovementsResponseSchema = z.object({
  data: z.array(movementSchema),
});

export const cursorMovementsResponseSchema = z.object({
  data: z.array(movementSchema),
  nextCursor: z.string().optional(),
});

export const movementStepSchema = z.object({
  label: z.string(),
  type: z.string(),
  finished: z.boolean(),
  date: z.string().optional(),
  failed: z.boolean().optional(),
  underReview: z.boolean().optional(),
});

export const movementSectionSchema = z.object({
  title: z.string(),
  value: z.string(),
  copyToClipboard: z.boolean().optional(),
});

export const movementDetailsSchema = z.object({
  title: z.string(),
  sections: z.array(z.array(movementSectionSchema)),
});

export const movementActionSchema = z.object({
  title: z.string(),
  isPrimary: z.boolean(),
  type: z.enum(MOVEMENT_ACTION_TYPE_VALUES).optional(),
});

export const movementFailureSchema = z.object({
  kind: z.enum(MOVEMENT_FAILURE_KIND_VALUES),
  title: z.string(),
  message: z.string(),
  action: z.enum(MOVEMENT_FAILURE_ACTION_VALUES).optional(),
});

export const movementRetryOrderSchema = z.object({
  orderType: z.string(),
  amountUSD: z.number(),
  shares: z.number().optional(),
  limitPrice: z.number().optional(),
});

export const movementPortfolioDistributionSchema = z.object({
  portfolioId: z.string(),
  portfolioName: z.string(),
  percentage: z.number(),
  investmentObjective: z.union([z.string(), z.number()]).optional(),
  childIcon: z.number().optional(),
});

export const movementEstimatedAssetSchema = z.object({
  assetId: z.string(),
  assetName: z.string().optional(),
  shares: z.string().optional(),
  sharesLabel: z.string().optional(),
  amount: z.string(),
  displayIcon: z.string().optional(),
  sharePriceFormatted: z.string().optional(),
});

export const movementCashReinvestmentNoticeSchema = z.object({
  kind: z.enum(CASH_REINVESTMENT_NOTICE_KIND_VALUES),
  message: z.string(),
});

export const movementPortfolioDataSchema = z.object({
  distribution: z.array(movementPortfolioDistributionSchema).optional(),
  estimatedAssets: z.array(movementEstimatedAssetSchema).optional(),
  cashRemainder: z.string().optional(),
  distributionTitle: z.string().optional(),
  redistributeButtonText: z.string().optional(),
  estimatedAssetsTitle: z.string().optional(),
  estimatedAssetsFooter: z.string().optional(),
  cashRemainderLabel: z.string().optional(),
  cashReinvestmentNotice: movementCashReinvestmentNoticeSchema.optional(),
});

export const stockMovementDetailSchema = z.object({
  title: z.string(),
  amountFormatted: z.string(),
  assetId: z.string(),
  type: z.string(),
  heroDescription: z.string(),
  footnote: z.string().optional(),
  movementId: z.string(),
  isAmountEstimated: z.boolean().optional(),
  progressTitle: z.string().optional(),
  progress: z.array(movementStepSchema),
  details: movementDetailsSchema,
  actions: z.array(movementActionSchema),
  isPrize: z.boolean().optional(),
  fromRecurring: z.boolean().optional(),
  transferDepositId: z.string().optional(),
  transferWithdrawalId: z.string().optional(),
  failure: movementFailureSchema.optional(),
  retryOrder: movementRetryOrderSchema.optional(),
  portfolioData: movementPortfolioDataSchema.optional(),
});

export const portfolioDistributionItemSchema = z.object({
  portfolioId: z.string(),
  portfolioName: z.string(),
  amount: z.number(),
  amountFormatted: z.string(),
});

export const passiveMovementDetailSchema = z.object({
  id: z.string(),
  amount: z.number(),
  status: z.string(),
  label: z.string(),
  type: z.enum(MOVEMENT_TYPE_VALUES),
  category: z.enum(MOVEMENT_CATEGORY_VALUES),
  createdAt: z.string(),
  portfolioId: z.string(),
  currency: z.enum(MOVEMENT_CURRENCY_VALUES),
  grossAmount: z.number().optional(),
  grossAmountFormatted: z.string().optional(),
  taxAmount: z.number().optional(),
  taxAmountFormatted: z.string().optional(),
  netAmount: z.number(),
  netAmountFormatted: z.string(),
  assetId: z.string().optional(),
  companyName: z.string().optional(),
  amountBeforeTax: z.number().optional(),
  description: z.string(),
  educationalText: z.string().optional(),
  articleUrlText: z.string().optional(),
  articleUrl: z.string().optional(),
  portfolioDistribution: z.array(portfolioDistributionItemSchema).optional(),
  amountCLP: z.number().optional(),
  amountCLPFormatted: z.string().optional(),
  amountUSDOriginal: z.number().optional(),
  amountUSDOriginalFormatted: z.string().optional(),
  fxRate: z.number().optional(),
  fxRateFormatted: z.string().optional(),
});
