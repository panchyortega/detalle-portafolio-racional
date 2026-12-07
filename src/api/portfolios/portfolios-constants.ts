export const PORTFOLIOS_ROOT_QUERY_KEY = ["portfolios"] as const;

export const PORTFOLIOS_QUERY_KEY = ["portfolios", "list"] as const;

export const PORTFOLIOS_STALE_TIME_MS = 30_000;

export const portfolioChartQueryKey = (portfolioId: string, period: string) =>
  ["portfolios", "chart", portfolioId, period] as const;

export const DEFAULT_PORTFOLIO_CHART_PERIOD = "1M";

export const INVESTMENT_OBJECTIVE_KEY = {
  GROW_MONEY: "grow_money",
  EMERGENCY: "emergency",
  RETIREMENT: "retirement",
  VACATION: "vacation",
  NEW_HOME: "new_home",
  EDUCATION: "education",
  CHILDREN: "children",
} as const;

export type InvestmentObjectiveKey =
  (typeof INVESTMENT_OBJECTIVE_KEY)[keyof typeof INVESTMENT_OBJECTIVE_KEY];

export const INVESTMENT_OBJECTIVE_BY_ID: InvestmentObjectiveKey[] = [
  INVESTMENT_OBJECTIVE_KEY.VACATION,
  INVESTMENT_OBJECTIVE_KEY.NEW_HOME,
  INVESTMENT_OBJECTIVE_KEY.EMERGENCY,
  INVESTMENT_OBJECTIVE_KEY.EDUCATION,
  INVESTMENT_OBJECTIVE_KEY.GROW_MONEY,
  INVESTMENT_OBJECTIVE_KEY.RETIREMENT,
  INVESTMENT_OBJECTIVE_KEY.CHILDREN,
];

export const HORIZON_BUCKET = {
  SHORT_TERM: "shortTerm",
  MEDIUM_TERM: "mediumTerm",
  LONG_TERM: "longTerm",
} as const;

export type HorizonBucket = (typeof HORIZON_BUCKET)[keyof typeof HORIZON_BUCKET];

export const PORTFOLIO_HORIZON_YEARS = { MIN: 1, MAX: 50 } as const;

export const PORTFOLIO_NAME_MAX_LENGTH = 22;

export const RESTRICTED_PORTFOLIO_NAME = "Portafolios con mis pesos";

export const PORTFOLIO_ERROR_CODE = {
  NAME_DUPLICATE: "PORTFOLIO_NAME_DUPLICATE",
  NAME_RESTRICTED: "PORTFOLIO_NAME_RESTRICTED",
  GOAL_DRIVEWEALTH_NOT_EDITABLE: "GOAL_DRIVEWEALTH_NOT_EDITABLE",
  STRATEGY_DRIVEWEALTH_NOT_EDITABLE: "STRATEGY_DRIVEWEALTH_NOT_EDITABLE",
  UPDATE_NO_FIELDS: "PORTFOLIO_UPDATE_NO_FIELDS",
  HAS_PENDING_MOVEMENTS: "PORTFOLIO_HAS_PENDING_MOVEMENTS",
  NOT_FUNDED: "PORTFOLIO_NOT_FUNDED",
  ALREADY_FUNDED: "PORTFOLIO_ALREADY_FUNDED",
  RISK_INFO_REQUIRED: "RISK_INFO_REQUIRED",
} as const;

export const recommendedPreviewQueryKey = (
  objective: string,
  horizon: number,
  initialAmount: number,
  monthlyAmount: number | undefined,
) =>
  ["portfolios", "recommended-preview", objective, horizon, initialAmount, monthlyAmount ?? 0] as const;

export const strategyPreviewQueryKey = (
  riskLevel: number,
  investmentHorizon: number,
  initialAmount?: number,
  monthlyAmount?: number,
) =>
  [
    "portfolios",
    "strategy-preview",
    riskLevel,
    investmentHorizon,
    initialAmount ?? null,
    monthlyAmount ?? null,
  ] as const;

export const STRATEGY_PREVIEW_STALE_TIME_MS = 5 * 60 * 1000;

export const DEPOSIT_PAYMENT_METHOD = {
  BANK_TRANSFER: "bank-transfer",
  KHIPU: "khipu",
  MONEY: "money",
} as const;

export type DepositPaymentMethod = (typeof DEPOSIT_PAYMENT_METHOD)[keyof typeof DEPOSIT_PAYMENT_METHOD];

export const depositPreviewQueryKey = (
  amountCLP: number,
  paymentMethod: DepositPaymentMethod,
  portfolioIds: readonly string[],
) => ["portfolios", "deposit-preview", amountCLP, paymentMethod, ...portfolioIds] as const;

export const DEPOSIT_PREVIEW_STALE_TIME_MS = 30_000;

export const PORTFOLIO_TIPS_QUERY_KEY = ["portfolios", "tips"] as const;

export const PORTFOLIO_TIPS_STALE_TIME_MS = 5 * 60 * 1000;

export const portfolioDetailQueryKey = (portfolioId: string) =>
  ["portfolios", "detail", portfolioId] as const;

export const PORTFOLIO_DETAIL_STALE_TIME_MS = 30_000;

export const ASSET_PORTFOLIOS_QUERY_KEY = ["portfolios", "asset-check"] as const;

export const assetPortfoliosQueryKey = (assetId: string) =>
  [...ASSET_PORTFOLIOS_QUERY_KEY, assetId] as const;

export const ASSET_PORTFOLIOS_STALE_TIME_MS = 30_000;
