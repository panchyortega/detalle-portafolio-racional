import { USER_OPERATION } from "@racional/api/user-validations";

export const API_ERROR_CODE = {
  USER_OPERATION_RESTRICTED: "USER_OPERATION_RESTRICTED",
  DRIVEWEALTH_ACCESS_DENIED: "DRIVEWEALTH_ACCESS_DENIED",
  ONBOARDING_INCOMPLETE: "ONBOARDING_INCOMPLETE",
  PORTFOLIO_WITHDRAWAL_EXCEEDS_AVAILABLE: "PORTFOLIO_WITHDRAWAL_EXCEEDS_AVAILABLE",
  TRANSFER_EXCEEDS_AVAILABLE: "TRANSFER_EXCEEDS_AVAILABLE",
  PORTFOLIO_COMPLETE_WITHDRAWAL_IN_PROGRESS: "PORTFOLIO_COMPLETE_WITHDRAWAL_IN_PROGRESS",
  PORTFOLIO_SALE_PENDING_VALUATION: "PORTFOLIO_SALE_PENDING_VALUATION",
  PORTFOLIO_OPERATION_IN_PROGRESS: "PORTFOLIO_OPERATION_IN_PROGRESS",
  PORTFOLIO_NOT_FOUND: "PORTFOLIO_NOT_FOUND",
  TRANSFER_BELOW_MINIMUM: "TRANSFER_BELOW_MINIMUM",
  OPERATION_IN_PROGRESS: "OPERATION_IN_PROGRESS",
} as const;

export const API_ERROR_COPY = {
  network: "No estás conectado. Comprueba tu conexión e inténtalo nuevamente.",
  networkTitle: "Conéctate a internet",
  validation: "Hubo un problema al procesar tu solicitud. Por favor, inténtalo nuevamente.",
  validationTitle: "¡Ups! Algo salió mal",
  insufficientFundsTitle: "Fondos insuficientes",
  insufficientFunds: "No tienes suficiente saldo para completar esta operación.",
  restricted:
    "Tu cuenta está restringida. Para resolver esto contáctate con Soporte.",
  drivewealthDenied:
    "Tu cuenta no tiene acceso a stocks. Contáctate con Soporte para más información",
  restrictedDeposit:
    "No se pudo crear el depósito porque tu cuenta está restringida, para resolver esto contáctate con Soporte",
  restrictedWithdrawal:
    "No se pudo crear el retiro porque tu cuenta está restringida, para resolver esto contáctate con Soporte",
  restrictedStockSale:
    "No se pudo crear la venta porque tu cuenta está restringida, para resolver esto contáctate con Soporte",
  restrictedStockPurchase:
    "No se pudo crear la orden porque tu cuenta está restringida, para resolver esto contáctate con Soporte",
} as const;

export const HTTP_STATUS = {
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
} as const;

export const RESTRICTED_ERROR_COPY: ReadonlyMap<string, string> = new Map([
  [API_ERROR_CODE.USER_OPERATION_RESTRICTED, API_ERROR_COPY.restricted],
  [API_ERROR_CODE.DRIVEWEALTH_ACCESS_DENIED, API_ERROR_COPY.drivewealthDenied],
]);

export const RESTRICTED_OPERATION_COPY: ReadonlyMap<string, string> = new Map([
  [USER_OPERATION.BUY_STOCKS, API_ERROR_COPY.restrictedStockPurchase],
  [USER_OPERATION.SELL_STOCKS, API_ERROR_COPY.restrictedStockSale],
  [USER_OPERATION.BUY_USD, API_ERROR_COPY.restrictedDeposit],
  [USER_OPERATION.SELL_USD, API_ERROR_COPY.restrictedWithdrawal],
  [USER_OPERATION.BUY_PORTFOLIO, API_ERROR_COPY.restrictedDeposit],
  [USER_OPERATION.SELL_PORTFOLIO, API_ERROR_COPY.restrictedWithdrawal],
  [USER_OPERATION.TRANSFER_STOCKS, API_ERROR_COPY.restrictedStockSale],
  [USER_OPERATION.DEPOSIT, API_ERROR_COPY.restrictedDeposit],
  [USER_OPERATION.TRANSFER_FROM_STOCKS_TO_PORTFOLIO, API_ERROR_COPY.restrictedDeposit],
  [USER_OPERATION.TRANSFER_FROM_PORTFOLIO_TO_STOCKS, API_ERROR_COPY.restrictedStockPurchase],
  [USER_OPERATION.TRANSFER_FROM_PORTFOLIO_TO_PORTFOLIO, API_ERROR_COPY.restrictedDeposit],
]);

export const INSUFFICIENT_FUNDS_ERROR_CODES: ReadonlySet<string> = new Set([
  API_ERROR_CODE.PORTFOLIO_WITHDRAWAL_EXCEEDS_AVAILABLE,
  API_ERROR_CODE.TRANSFER_EXCEEDS_AVAILABLE,
]);

export const API_MESSAGE_ERROR_CODES: ReadonlySet<string> = new Set([
  API_ERROR_CODE.PORTFOLIO_COMPLETE_WITHDRAWAL_IN_PROGRESS,
  API_ERROR_CODE.PORTFOLIO_SALE_PENDING_VALUATION,
  API_ERROR_CODE.PORTFOLIO_OPERATION_IN_PROGRESS,
  API_ERROR_CODE.PORTFOLIO_NOT_FOUND,
  API_ERROR_CODE.TRANSFER_BELOW_MINIMUM,
  API_ERROR_CODE.OPERATION_IN_PROGRESS,
]);
