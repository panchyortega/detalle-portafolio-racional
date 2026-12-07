export const MovementType = {
  STOCK_BUY: "stock_buy",
  STOCK_SELL: "stock_sell",
  PORTFOLIO_BUY: "portfolio_buy",
  PORTFOLIO_SELL: "portfolio_sell",
  USD_BUY: "usd_buy",
  USD_SELL: "usd_sell",
  USD_DEPOSIT: "usd_deposit",
  DEPOSIT: "deposit",
  WAITING_DEPOSIT: "waiting_deposit",
  USD_WITHDRAWAL: "usd_withdrawal",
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

export type MovementType = (typeof MovementType)[keyof typeof MovementType];

export const MovementStatus = {
  COMPLETE: "complete",
  PENDING: "pending",
} as const;

export type MovementStatus = (typeof MovementStatus)[keyof typeof MovementStatus];

interface DotColor {
  border: string;
  fill: string;
}

export const DEFAULT_MOVEMENT_DOT_COLOR: DotColor = {
  border: "border-content-secondary",
  fill: "bg-content-secondary",
};

export const MOVEMENT_DOT_COLOR: Record<MovementType, DotColor> = {
  [MovementType.STOCK_BUY]: { border: "border-movement-buy", fill: "bg-movement-buy" },
  [MovementType.STOCK_SELL]: { border: "border-content-money", fill: "bg-content-money" },
  [MovementType.PORTFOLIO_BUY]: { border: "border-movement-buy", fill: "bg-movement-buy" },
  [MovementType.PORTFOLIO_SELL]: { border: "border-content-money", fill: "bg-content-money" },
  [MovementType.USD_BUY]: { border: "border-movement-deposit", fill: "bg-movement-deposit" },
  [MovementType.USD_SELL]: { border: "border-movement-withdrawal", fill: "bg-movement-withdrawal" },
  [MovementType.USD_DEPOSIT]: { border: "border-movement-deposit", fill: "bg-movement-deposit" },
  [MovementType.DEPOSIT]: { border: "border-movement-deposit", fill: "bg-movement-deposit" },
  [MovementType.WAITING_DEPOSIT]: { border: "border-content-warning", fill: "bg-content-warning" },
  [MovementType.USD_WITHDRAWAL]: { border: "border-movement-withdrawal", fill: "bg-movement-withdrawal" },
  [MovementType.WITHDRAWAL]: { border: "border-movement-withdrawal", fill: "bg-movement-withdrawal" },
  [MovementType.DIVIDEND]: { border: "border-content-info", fill: "bg-content-info" },
  [MovementType.INTEREST]: { border: "border-content-stocks", fill: "bg-content-stocks" },
  [MovementType.BOOST_INTEREST]: { border: "border-content-info", fill: "bg-content-info" },
  [MovementType.COMMISSION]: { border: "border-content-tertiary", fill: "bg-content-tertiary" },
  [MovementType.KHIPU_TRANSFER]: { border: "border-movement-deposit", fill: "bg-movement-deposit" },
  [MovementType.CORPORATE_ACTION_SPLIT]: { border: "border-content-money", fill: "bg-content-money" },
  [MovementType.CORPORATE_ACTION_MERGER]: { border: "border-content-money", fill: "bg-content-money" },
  [MovementType.CORPORATE_ACTION_SPINOFF]: { border: "border-content-money", fill: "bg-content-money" },
};

export const MOVEMENT_DOT_PENDING_FILL = "bg-background-secondary";

export const MASKED_AMOUNT = "•••••";
