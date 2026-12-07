import type { DataResponse } from "../../lib/http/data-response";
import type { z } from "zod";
import type { WithdrawalIntent, WithdrawalScope } from "../withdrawals-constants";
import type {
  amountClpInputSchema,
  createWithdrawalDataSchema,
  createWithdrawalInputSchema,
  dismissWithdrawalErrorInputSchema,
  dismissWithdrawalErrorResultSchema,
  portfolioAssetAvailabilitySchema,
  portfolioAvailabilitySchema,
  portfolioIdInputSchema,
  preWithdrawalCopySchema,
  preWithdrawalVariantCopySchema,
  withdrawalConfirmationSchema,
  withdrawalErrorStatusSchema,
} from "./schemas";

export type CreateWithdrawalInput = z.infer<typeof createWithdrawalInputSchema>;

export type CreateWithdrawalData = z.infer<typeof createWithdrawalDataSchema>;

export interface CreateWithdrawalRequest {
  amountUSD?: number;
  reason?: string;
  amount?: number;
  portfolioId?: string;
  product?: string;
  orderType?: string;
  assetId?: string;
  intent: WithdrawalIntent;
  scope: WithdrawalScope;
}

export interface CreateWithdrawalResponse {
  message: string;
  data: CreateWithdrawalData;
}

export type PortfolioIdInput = z.infer<typeof portfolioIdInputSchema>;

export type AmountClpInput = z.infer<typeof amountClpInputSchema>;

export type PortfolioAssetAvailability = z.infer<typeof portfolioAssetAvailabilitySchema>;

export type PortfolioAvailability = z.infer<typeof portfolioAvailabilitySchema>;

export type PortfolioAvailabilityResponse = DataResponse<PortfolioAvailability>;

export type WithdrawalConfirmation = z.infer<typeof withdrawalConfirmationSchema>;

export type PreWithdrawalVariantCopy = z.infer<typeof preWithdrawalVariantCopySchema>;

export type PreWithdrawalCopy = z.infer<typeof preWithdrawalCopySchema>;

export type WithdrawalErrorStatus = z.infer<typeof withdrawalErrorStatusSchema>;

export type DismissWithdrawalErrorInput = z.infer<typeof dismissWithdrawalErrorInputSchema>;

export type DismissWithdrawalErrorResult = z.infer<typeof dismissWithdrawalErrorResultSchema>;
