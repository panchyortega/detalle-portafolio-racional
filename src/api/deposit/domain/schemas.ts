import { z } from "zod";
import {
  DEPOSIT_CURRENCY,
  FULL_CONTRIBUTION,
  KHIPU_STATUS,
  MIN_DEPOSIT_AMOUNT_CLP,
} from "../deposit-constants";

const depositContributionSchema = z.object({
  portfolios: z
    .array(
      z.object({
        portfolioId: z.string().min(1),
        percentage: z.number().min(0).max(FULL_CONTRIBUTION),
        portfolioName: z.string().optional(),
        isDrivewealth: z.boolean().optional(),
        isCashInBuyingPower: z.boolean().optional(),
      }),
    )
    .min(1),
});

export const createDepositInputSchema = z.object({
  amount: z.number().int().gte(MIN_DEPOSIT_AMOUNT_CLP),
  currency: z.enum([DEPOSIT_CURRENCY.CLP, DEPOSIT_CURRENCY.USD]).optional(),
  portfolioId: z.string().min(1).optional(),
  assetId: z.string().min(1).optional(),
  quoteId: z.string().min(1).optional(),
  contributionStrategy: depositContributionSchema.optional(),
});

export const createDepositDataSchema = z.object({
  khipuTransferId: z.string(),
  paymentId: z.string(),
});

export const updateKhipuStatusInputSchema = z.object({
  id: z.string().min(1),
  status: z.enum([
    KHIPU_STATUS.CREATED,
    KHIPU_STATUS.READY_FOR_PAYMENT,
    KHIPU_STATUS.INVALID,
    KHIPU_STATUS.PAID,
    KHIPU_STATUS.FAILED,
  ]),
});

export const updateKhipuStatusDataSchema = z.object({
  id: z.string(),
  status: z.string(),
  updatedAt: z.string(),
});

export const racionalBankAccountSchema = z.object({
  beneficiaryName: z.string(),
  rut: z.string(),
  email: z.string(),
  bankName: z.string(),
  accountType: z.string(),
  accountNumber: z.string(),
});
