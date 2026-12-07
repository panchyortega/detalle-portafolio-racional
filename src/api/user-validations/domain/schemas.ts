import { z } from "zod";
import { TRANSACTION_OPERATION, USER_OPERATION_VALUES } from "../user-validations-constants";

export const canOperateInputSchema = z.object({
  operation: z.enum(USER_OPERATION_VALUES),
});

export const canOperateResultSchema = z.object({
  canOperate: z.boolean(),
  reason: z.string().optional(),
});

export const transactionLimitInputSchema = z.object({
  operation: z.enum([TRANSACTION_OPERATION.BUY, TRANSACTION_OPERATION.SELL]),
});

export const transactionLimitSchema = z.object({
  subscription: z.string(),
  maxTrades: z.number(),
  currentTrades: z.number(),
  tradesLeft: z.number(),
  isUnlimited: z.boolean(),
  canPerformOperation: z.boolean(),
  periodStart: z.string().optional(),
  periodEnd: z.string().optional(),
});
