import { z } from "zod";
import { WITHDRAWAL_SCOPE_VALUES } from "../../withdrawals/withdrawals-constants";

export const ORDER_TYPE_VALUES = [
  "MARKET",
  "LIMIT",
  "STOP",
  "MARKET_IF_TOUCHED",
  "RECURRING",
] as const;

export const ORDER_PERIODICITY_VALUES = ["daily", "weekly", "monthly"] as const;

export const buyOrderInputSchema = z.object({
  assetId: z.string(),
  assetName: z.string(),
  amountUSD: z.number(),
  amountShares: z.number(),
  orderType: z.enum(ORDER_TYPE_VALUES),
  extendedHours: z.boolean().optional(),
  recurrentType: z.enum(ORDER_PERIODICITY_VALUES).optional(),
  startDate: z.string().optional(),
});

export const sellOrderInputSchema = z.object({
  assetId: z.string(),
  amountUSD: z.number().optional(),
  amountShares: z.number().optional(),
  orderType: z.enum(ORDER_TYPE_VALUES),
  extendedHours: z.boolean().optional(),
  scope: z.enum(WITHDRAWAL_SCOPE_VALUES),
});

export const CANCELLABLE_MOVEMENT_TYPE_VALUES = [
  "stock_buy",
  "stock_sell",
  "portfolio_sell",
  "usd_sell",
] as const;

export const cancelOrderInputSchema = z.object({
  movementId: z.string(),
  movementType: z.enum(CANCELLABLE_MOVEMENT_TYPE_VALUES),
});

export const CANCEL_ORDER_STATUS_VALUES = ["created", "complete", "failed"] as const;

export const cancelOrderResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  errorCode: z.string().optional(),
});

export const cancelOrderStatusResponseSchema = z.object({
  status: z.enum(CANCEL_ORDER_STATUS_VALUES),
  errorCode: z.string().optional(),
  errorMessage: z.string().optional(),
});

export const buyingPowerSchema = z.object({
  buyingPower: z.number(),
  buyingPowerFormatted: z.string(),
});

export const buyingPowerResponseSchema = z.object({ data: buyingPowerSchema });

export const buyOrderResponseSchema = z.object({
  data: z.object({ id: z.string(), message: z.string().optional(), currency: z.string().optional() }),
});

export const sellOrderResponseSchema = z.object({
  data: z.object({
    withdrawalId: z.string(),
    status: z.string().optional(),
    amount: z.number().optional(),
  }),
});

export const stockSellPreviewSchema = z.object({
  assetId: z.string(),
  amountUSD: z.number(),
  placedInShares: z.boolean(),
  shares: z.number(),
  sharesFormatted: z.string(),
  price: z.number(),
  priceFormatted: z.string(),
  priceSource: z.enum(["market", "mktPrice"]),
  availableShares: z.number(),
  notice: z.string().nullable(),
});
