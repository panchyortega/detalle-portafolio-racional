import { z } from "zod";
import {
  PORTFOLIO_WITHDRAWAL_SOURCE_VALUES,
  WITHDRAWAL_ERROR_SCREEN,
  WITHDRAWAL_KIND,
  WITHDRAWAL_SCOPE_VALUES,
} from "../withdrawals-constants";

const walletWithdrawalInputSchema = z.object({
  kind: z.literal(WITHDRAWAL_KIND.WALLET),
  amountUSD: z.number().positive(),
  scope: z.enum(WITHDRAWAL_SCOPE_VALUES),
});

const portfolioWithdrawalInputSchema = z.object({
  kind: z.literal(WITHDRAWAL_KIND.PORTFOLIO),
  portfolioId: z.string().min(1),
  amount: z.number().int().positive(),
  source: z.enum(PORTFOLIO_WITHDRAWAL_SOURCE_VALUES),
  assetId: z.string().min(1).optional(),
  scope: z.enum(WITHDRAWAL_SCOPE_VALUES),
});

export const createWithdrawalInputSchema = z.discriminatedUnion("kind", [
  walletWithdrawalInputSchema,
  portfolioWithdrawalInputSchema,
]);

export const createWithdrawalDataSchema = z.object({
  withdrawalId: z.string(),
  status: z.string().optional(),
  amount: z.number().optional(),
  amountUSD: z.number().optional(),
});

export const portfolioIdInputSchema = z.object({ portfolioId: z.string().min(1) });

export const amountClpInputSchema = z.object({ amountCLP: z.number().int().min(1) });

export const portfolioAssetAvailabilitySchema = z.object({
  assetId: z.string(),
  availableForWithdrawal: z.number(),
  availableForWithdrawalFormatted: z.string(),
});

export const portfolioAvailabilitySchema = z.object({
  availableForWithdrawal: z.number(),
  availableForWithdrawalFormatted: z.string(),
  availableForTransfer: z.number().optional(),
  availableCashExcess: z.number(),
  availableCashExcessFormatted: z.string(),
  perAsset: z.array(portfolioAssetAvailabilitySchema),
});

export const withdrawalConfirmationSchema = z.object({
  message: z.string(),
  hasPrizeInRestriction: z.boolean().optional(),
});

export const preWithdrawalVariantCopySchema = z.object({
  title: z.string(),
  description: z.string(),
  confirmLabel: z.string(),
});

export const preWithdrawalCopySchema = z.object({
  portfolioPartial: preWithdrawalVariantCopySchema,
  portfolioTotal: preWithdrawalVariantCopySchema,
  walletUsd: preWithdrawalVariantCopySchema,
  cancelLabel: z.string(),
});

export const withdrawalErrorStatusSchema = z.object({
  showInHome: z.boolean(),
  showInMovements: z.boolean(),
  title: z.string(),
  description: z.string(),
});

export const dismissWithdrawalErrorInputSchema = z.object({
  screen: z.enum([WITHDRAWAL_ERROR_SCREEN.HOME, WITHDRAWAL_ERROR_SCREEN.MOVEMENTS]),
});

export const dismissWithdrawalErrorResultSchema = z.object({ success: z.boolean() });
