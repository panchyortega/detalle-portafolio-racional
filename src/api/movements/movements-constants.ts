export const MOVEMENT_TYPE = {
  STOCK_BUY: "stock_buy",
  STOCK_SELL: "stock_sell",
  PORTFOLIO_BUY: "portfolio_buy",
  PORTFOLIO_SELL: "portfolio_sell",
  USD_BUY: "usd_buy",
  USD_SELL: "usd_sell",
  USD_DEPOSIT: "usd_deposit",
  USD_WITHDRAWAL: "usd_withdrawal",
  DEPOSIT: "deposit",
  WAITING_DEPOSIT: "waiting_deposit",
  WITHDRAWAL: "withdrawal",
  DIVIDEND: "dividend",
  INTEREST: "interest",
  BOOST_INTEREST: "boost_interest",
  COMMISSION: "commission",
  KHIPU_TRANSFER: "khipu_transfer",
  CORPORATE_ACTION_SPLIT: "corporate_action_split",
  CORPORATE_ACTION_MERGER: "corporate_action_merger",
  CORPORATE_ACTION_SPINOFF: "corporate_action_spinoff",
} as const;

export const MOVEMENT_TYPE_VALUES = [
  MOVEMENT_TYPE.STOCK_BUY,
  MOVEMENT_TYPE.STOCK_SELL,
  MOVEMENT_TYPE.PORTFOLIO_BUY,
  MOVEMENT_TYPE.PORTFOLIO_SELL,
  MOVEMENT_TYPE.USD_BUY,
  MOVEMENT_TYPE.USD_SELL,
  MOVEMENT_TYPE.USD_DEPOSIT,
  MOVEMENT_TYPE.USD_WITHDRAWAL,
  MOVEMENT_TYPE.DEPOSIT,
  MOVEMENT_TYPE.WAITING_DEPOSIT,
  MOVEMENT_TYPE.WITHDRAWAL,
  MOVEMENT_TYPE.DIVIDEND,
  MOVEMENT_TYPE.INTEREST,
  MOVEMENT_TYPE.BOOST_INTEREST,
  MOVEMENT_TYPE.COMMISSION,
  MOVEMENT_TYPE.KHIPU_TRANSFER,
  MOVEMENT_TYPE.CORPORATE_ACTION_SPLIT,
  MOVEMENT_TYPE.CORPORATE_ACTION_MERGER,
  MOVEMENT_TYPE.CORPORATE_ACTION_SPINOFF,
] as const;

export type MovementType = (typeof MOVEMENT_TYPE_VALUES)[number];

export const MOVEMENT_DETAIL_QUERY_TYPE_VALUES: readonly string[] = [
  "stock_buy",
  "stock_sell",
  "usd_deposit",
  "deposit",
  "waiting_deposit",
  "usd_withdrawal",
  "withdrawal",
  "dividend",
  "interest",
  "boost_interest",
  "commission",
  "khipu_transfer",
  "corporate_action_split",
  "corporate_action_merger",
  "corporate_action_spinoff",
];

export const MOVEMENT_CURRENCY_VALUES = ["CLP", "USD"] as const;

export const RECENT_MOVEMENTS_QUERY_KEY = ["movements", "recent"] as const;

export const MOVEMENTS_STALE_TIME_MS = 30_000;

export const RECENT_MOVEMENTS_LIMIT = 5;

export const ASSET_MOVEMENTS_LIMIT = 4;

export const ASSET_MOVEMENTS_QUERY_KEY = ["movements", "asset"] as const;

export const assetMovementsQueryKey = (assetId: string) =>
  [...ASSET_MOVEMENTS_QUERY_KEY, assetId] as const;

export const MOVEMENTS_PAGE_LIMIT = 100;

export const MOVEMENTS_LIST_QUERY_KEY = ["movements", "list"] as const;

export const MOVEMENT_STATUS_FILTER = {
  ALL: "all",
  COMPLETE: "complete",
  PENDING: "pending",
} as const;

export type MovementStatusFilter =
  (typeof MOVEMENT_STATUS_FILTER)[keyof typeof MOVEMENT_STATUS_FILTER];

export interface MovementsListParams {
  types?: readonly string[];
  portfolioId?: string;
  assetId?: string;
  status?: MovementStatusFilter;
  startDate?: string;
  endDate?: string;
}

export function movementsListQueryKey(params: MovementsListParams) {
  return [
    ...MOVEMENTS_LIST_QUERY_KEY,
    params.types ?? [],
    params.portfolioId ?? "",
    params.assetId ?? "",
    params.status ?? MOVEMENT_STATUS_FILTER.ALL,
    params.startDate ?? "",
    params.endDate ?? "",
  ] as const;
}

export const MOVEMENTS_ORDER_BY = "createdAt";

export const MOVEMENTS_ORDER_DIRECTION = "desc";

export const PASSIVE_MOVEMENT_TYPE_VALUES = [
  "dividend",
  "interest",
  "boost_interest",
  "commission",
] as const;

export const CORPORATE_ACTION_MOVEMENT_TYPE_VALUES = [
  "corporate_action_split",
  "corporate_action_merger",
  "corporate_action_spinoff",
] as const;

export type CorporateActionMovementType =
  (typeof CORPORATE_ACTION_MOVEMENT_TYPE_VALUES)[number];

export const MOVEMENT_STEP_TYPE = {
  ORDER_CREATED: "order_created",
  ORDER_SENT: "order_sent",
  STOCK_BOUGHT: "stock_bought",
  STOCK_SOLD: "stock_sold",
  USD_BOUGHT: "usd_bought",
  USD_SOLD: "usd_sold",
  USD_RECEIVED: "usd_received",
  WITHDRAWAL_REQUESTED: "withdrawal_requested",
  TRANSFER_COMPLETED: "transfer_completed",
  DEPOSIT_RECEIVED: "deposit_received",
  PORTFOLIO_BOUGHT: "portfolio_bought",
  PORTFOLIO_SOLD: "portfolio_sold",
} as const;

export const MOVEMENT_STEP_TYPE_VALUES = [
  MOVEMENT_STEP_TYPE.ORDER_CREATED,
  MOVEMENT_STEP_TYPE.ORDER_SENT,
  MOVEMENT_STEP_TYPE.STOCK_BOUGHT,
  MOVEMENT_STEP_TYPE.STOCK_SOLD,
  MOVEMENT_STEP_TYPE.USD_BOUGHT,
  MOVEMENT_STEP_TYPE.USD_SOLD,
  MOVEMENT_STEP_TYPE.USD_RECEIVED,
  MOVEMENT_STEP_TYPE.WITHDRAWAL_REQUESTED,
  MOVEMENT_STEP_TYPE.TRANSFER_COMPLETED,
  MOVEMENT_STEP_TYPE.DEPOSIT_RECEIVED,
  MOVEMENT_STEP_TYPE.PORTFOLIO_BOUGHT,
  MOVEMENT_STEP_TYPE.PORTFOLIO_SOLD,
] as const;

export const MOVEMENT_FAILURE_KIND_VALUES = [
  "order_rejected",
  "transfer_failed",
  "under_review",
  "in_progress",
  "completed",
] as const;

export const MOVEMENT_FAILURE_ACTION_VALUES = [
  "retry_buy",
  "retry_sell",
  "update_bank_data",
  "contact_support",
] as const;

export const MOVEMENT_ACTION_TYPE = {
  CREATE_RECURRING: "create-recurring",
  VIEW_RECURRING: "view-recurring",
  REDISTRIBUTE_DEPOSIT: "redistribute-deposit",
  CANCEL: "cancel",
  DEFAULT: "default",
} as const;

export const MOVEMENT_ACTION_TYPE_VALUES = [
  MOVEMENT_ACTION_TYPE.CREATE_RECURRING,
  MOVEMENT_ACTION_TYPE.VIEW_RECURRING,
  MOVEMENT_ACTION_TYPE.REDISTRIBUTE_DEPOSIT,
  MOVEMENT_ACTION_TYPE.CANCEL,
  MOVEMENT_ACTION_TYPE.DEFAULT,
] as const;

export const CASH_REINVESTMENT_NOTICE_KIND_VALUES = ["reinvestment", "cash-used"] as const;

export const MOVEMENT_CATEGORY = {
  STOCKS: "stocks",
  PORTFOLIO: "portfolio",
} as const;

export const MOVEMENT_CATEGORY_VALUES = [
  MOVEMENT_CATEGORY.STOCKS,
  MOVEMENT_CATEGORY.PORTFOLIO,
] as const;

export const MOVEMENT_DETAIL_STALE_TIME_MS = 10_000;

export const MOVEMENT_DETAIL_RETRIES = 5;

export const MOVEMENT_DETAIL_RETRY_BASE_MS = 1_000;

export const MOVEMENT_DETAIL_RETRY_MAX_MS = 8_000;

export const MOVEMENTS_QUERY_KEY = ["movements"] as const;

export function movementDetailQueryKey(id: string, type: string) {
  return ["movements", "detail", type, id] as const;
}

export function corporateActionDetailQueryKey(id: string, type: string) {
  return ["movements", "corporate-action", type, id] as const;
}

export const CORPORATE_ACTION_NOT_CACHED_ERROR =
  "Evento corporativo no encontrado en los movimientos cargados";

export const PENDING_MOVEMENTS_QUERY_KEY = ["movements", "pending"] as const;

export const PENDING_MOVEMENTS_LIMIT = 30;

export const MOVEMENT_DETAIL_POLL_INTERVAL_MS = 10_000;
