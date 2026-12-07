export const KHIPU_STATUS = {
  CREATED: "created",
  READY_FOR_PAYMENT: "ready_for_payment",
  INVALID: "invalid",
  PAID: "paid",
  FAILED: "failed",
} as const;

export type KhipuStatus = (typeof KHIPU_STATUS)[keyof typeof KHIPU_STATUS];

export const DEPOSIT_CURRENCY = {
  CLP: "CLP",
  USD: "USD",
} as const;

export type DepositCurrency =
  (typeof DEPOSIT_CURRENCY)[keyof typeof DEPOSIT_CURRENCY];

export const MIN_DEPOSIT_AMOUNT_CLP = 5000;

export const RACIONAL_BANK_ACCOUNT_QUERY_KEY = [
  "deposit",
  "racional-bank-account",
] as const;

export const RACIONAL_BANK_ACCOUNT_STALE_TIME_MS = 60 * 60_000;

export const FULL_CONTRIBUTION = 1;
