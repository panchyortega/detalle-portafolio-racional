export const MIN_ORDER_AMOUNT_USD = 5;

export const ORDER_TYPE = {
  MARKET: "MARKET",
  LIMIT: "LIMIT",
  STOP: "STOP",
  MARKET_IF_TOUCHED: "MARKET_IF_TOUCHED",
  RECURRING: "RECURRING",
} as const;

export const ORDER_PERIODICITY = {
  DAILY: "daily",
  WEEKLY: "weekly",
  MONTHLY: "monthly",
} as const;

export const BUYING_POWER_STALE_TIME_MS = 30_000;

export const buyingPowerQueryKey = () => ["orders", "buying-power"] as const;

export const stockSellPreviewQueryKey = (assetId: string, amountUSD: number) =>
  ["orders", "sell-preview", assetId, amountUSD] as const;

export const CANCEL_ORDER_STATUS = {
  CREATED: "created",
  COMPLETE: "complete",
  FAILED: "failed",
} as const;

export const CANCEL_ORDER_POLLING_INTERVAL_MS = 2_000;

export const CANCEL_ORDER_POLLING_MAX_INTERVAL_MS = 10_000;

export const CANCEL_ORDER_POLLING_BACKOFF_FACTOR = 2;

export const CANCEL_ORDER_MAX_CONSECUTIVE_ERRORS = 5;

export const CANCEL_ORDER_POLLING_TIMEOUT_MS = 60_000;

export const cancelOrderStatusQueryKey = (movementId: string, movementType: string) =>
  ["orders", "cancel-status", movementType, movementId] as const;

export const CANCEL_ORDER_OUTCOME = {
  CANCELLED: "cancelled",
  REJECTED: "rejected",
  FAILED: "failed",
  TIMEOUT: "timeout",
} as const;
