import type { z } from "zod";
import type {
  canOperateInputSchema,
  canOperateResultSchema,
  transactionLimitInputSchema,
  transactionLimitSchema,
} from "./schemas";

export type CanOperateInput = z.infer<typeof canOperateInputSchema>;

export type CanOperateResult = z.infer<typeof canOperateResultSchema>;

export type TransactionLimitInput = z.infer<typeof transactionLimitInputSchema>;

export type TransactionLimit = z.infer<typeof transactionLimitSchema>;
