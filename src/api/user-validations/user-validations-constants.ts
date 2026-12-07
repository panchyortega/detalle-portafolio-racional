export const USER_OPERATION = {
  BUY_USD: "buyUSD",
  SELL_USD: "sellUSD",
  BUY_STOCKS: "buyStocks",
  SELL_STOCKS: "sellStocks",
  BUY_PORTFOLIO: "buyPortfolio",
  SELL_PORTFOLIO: "sellPortfolio",
  TRANSFER_STOCKS: "transferStocks",
  DEPOSIT: "deposit",
  TRANSFER_FROM_STOCKS_TO_PORTFOLIO: "transferFromStocksToPortfolio",
  TRANSFER_FROM_PORTFOLIO_TO_STOCKS: "transferFromPortfolioToStocks",
  TRANSFER_FROM_PORTFOLIO_TO_PORTFOLIO: "transferFromPortfolioToPortfolio",
} as const;

export type UserOperation = (typeof USER_OPERATION)[keyof typeof USER_OPERATION];

export const USER_OPERATION_VALUES = [
  USER_OPERATION.BUY_USD,
  USER_OPERATION.SELL_USD,
  USER_OPERATION.BUY_STOCKS,
  USER_OPERATION.SELL_STOCKS,
  USER_OPERATION.BUY_PORTFOLIO,
  USER_OPERATION.SELL_PORTFOLIO,
  USER_OPERATION.TRANSFER_STOCKS,
  USER_OPERATION.DEPOSIT,
  USER_OPERATION.TRANSFER_FROM_STOCKS_TO_PORTFOLIO,
  USER_OPERATION.TRANSFER_FROM_PORTFOLIO_TO_STOCKS,
  USER_OPERATION.TRANSFER_FROM_PORTFOLIO_TO_PORTFOLIO,
] as const;

export const TRANSACTION_OPERATION = {
  BUY: "buy",
  SELL: "sell",
} as const;

export type TransactionOperation =
  (typeof TRANSACTION_OPERATION)[keyof typeof TRANSACTION_OPERATION];

export const CAN_OPERATE_QUERY_KEY = ["user-validations", "can-operate"] as const;

export const canOperateQueryKey = (operation: UserOperation) =>
  [...CAN_OPERATE_QUERY_KEY, operation] as const;

export const CAN_OPERATE_STALE_TIME_MS = 30_000;

export const TRANSACTION_LIMIT_QUERY_KEY = ["user-validations", "transaction-limit"] as const;

export const transactionLimitQueryKey = (operation: TransactionOperation) =>
  [...TRANSACTION_LIMIT_QUERY_KEY, operation] as const;

export const TRANSACTION_LIMIT_STALE_TIME_MS = 30_000;
