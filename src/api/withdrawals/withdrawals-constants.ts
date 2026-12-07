export const WITHDRAWAL_KIND = {
  WALLET: "wallet",
  PORTFOLIO: "portfolio",
} as const;

export type WithdrawalKind = (typeof WITHDRAWAL_KIND)[keyof typeof WITHDRAWAL_KIND];

export const PORTFOLIO_WITHDRAWAL_SOURCE = {
  WHOLE: "whole",
  ASSET: "asset",
  CASH: "cash",
} as const;

export type PortfolioWithdrawalSource =
  (typeof PORTFOLIO_WITHDRAWAL_SOURCE)[keyof typeof PORTFOLIO_WITHDRAWAL_SOURCE];

export const PORTFOLIO_WITHDRAWAL_SOURCE_VALUES = [
  PORTFOLIO_WITHDRAWAL_SOURCE.WHOLE,
  PORTFOLIO_WITHDRAWAL_SOURCE.ASSET,
  PORTFOLIO_WITHDRAWAL_SOURCE.CASH,
] as const;

export const WITHDRAWAL_INTENT = {
  PORTFOLIO_WITHDRAWAL: "portfolioWithdrawal",
  STOCK_SELL: "stockSell",
  USD_WITHDRAWAL: "usdWithdrawal",
  PORTFOLIO_TO_PORTFOLIO_TRANSFER: "portfolioToPortfolioTransfer",
  PORTFOLIO_TO_STOCKS_TRANSFER: "portfolioToStocksTransfer",
  STOCKS_TO_PORTFOLIO_TRANSFER: "stocksToPortfolioTransfer",
} as const;

export type WithdrawalIntent = (typeof WITHDRAWAL_INTENT)[keyof typeof WITHDRAWAL_INTENT];

export const WITHDRAWAL_SCOPE = {
  TOTAL: "total",
  PARTIAL: "partial",
} as const;

export type WithdrawalScope = (typeof WITHDRAWAL_SCOPE)[keyof typeof WITHDRAWAL_SCOPE];

export const WITHDRAWAL_SCOPE_VALUES = [WITHDRAWAL_SCOPE.TOTAL, WITHDRAWAL_SCOPE.PARTIAL] as const;

export function withdrawalScopeFor(isTotalSelected: boolean): WithdrawalScope {
  return isTotalSelected ? WITHDRAWAL_SCOPE.TOTAL : WITHDRAWAL_SCOPE.PARTIAL;
}

export const MIN_WITHDRAWAL_USD = 5;

export const MIN_WITHDRAWAL_CLP = 5000;

export const COMPLETE_WITHDRAWAL_MARGIN_CLP = 5000;

export const PRE_WITHDRAWAL_VARIANT = {
  WALLET_USD: "walletUsd",
  PORTFOLIO_PARTIAL: "portfolioPartial",
  PORTFOLIO_TOTAL: "portfolioTotal",
} as const;

export type PreWithdrawalVariant =
  (typeof PRE_WITHDRAWAL_VARIANT)[keyof typeof PRE_WITHDRAWAL_VARIANT];

export const WITHDRAWAL_ERROR_SCREEN = {
  HOME: "home",
  MOVEMENTS: "movements",
} as const;

export type WithdrawalErrorScreen =
  (typeof WITHDRAWAL_ERROR_SCREEN)[keyof typeof WITHDRAWAL_ERROR_SCREEN];

export const CASH_EXCESS_ORDER_TYPE = "CASH_EXCESS";

export const PORTFOLIO_PRODUCT = "portfolio";

export const WALLET_WITHDRAWAL_REASON = "";

export const portfolioAvailabilityQueryKey = (portfolioId: string) =>
  ["withdrawals", "availability", portfolioId] as const;

export const walletWithdrawalConfirmationQueryKey = (amountCLP: number) =>
  ["withdrawals", "confirmation", "wallet", amountCLP] as const;

export const portfolioWithdrawalConfirmationQueryKey = (amountCLP: number) =>
  ["withdrawals", "confirmation", "portfolio", amountCLP] as const;

export const PRE_WITHDRAWAL_COPY_QUERY_KEY = ["withdrawals", "pre-withdrawal-copy"] as const;

export const WITHDRAWAL_ERROR_STATUS_QUERY_KEY = ["withdrawals", "error-status"] as const;

export const PRE_WITHDRAWAL_COPY_STALE_TIME_MS = 60 * 60_000;

export const WITHDRAWAL_ERROR_STATUS_STALE_TIME_MS = 30_000;
