import type { DataResponse } from "../../lib/http/data-response";
import type { z } from "zod";
import type {
  createDepositDataSchema,
  createDepositInputSchema,
  racionalBankAccountSchema,
  updateKhipuStatusDataSchema,
  updateKhipuStatusInputSchema,
} from "./schemas";

export type CreateDepositInput = z.infer<typeof createDepositInputSchema>;

export type CreateDepositData = z.infer<typeof createDepositDataSchema>;

export interface CreateDepositRequest {
  amount: number;
  currency?: CreateDepositInput["currency"];
  portfolioId?: string;
  assetId?: string;
  quoteId?: string;
  contributionStrategy?: CreateDepositInput["contributionStrategy"];
}

export interface CreateDepositResponse {
  message: string;
  data: CreateDepositData;
}

export type UpdateKhipuStatusInput = z.infer<
  typeof updateKhipuStatusInputSchema
>;

export type UpdateKhipuStatusData = z.infer<
  typeof updateKhipuStatusDataSchema
>;

export interface UpdateKhipuStatusResponse {
  message: string;
  data: UpdateKhipuStatusData;
}

export type RacionalBankAccount = z.infer<typeof racionalBankAccountSchema>;

export type RacionalBankAccountResponse = DataResponse<RacionalBankAccount>;
