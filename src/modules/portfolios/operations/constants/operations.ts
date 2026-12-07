import { MOVEMENT_TYPE } from "@racional/api/movements";
import type { PillTabOption } from "@racional/ui";

export const PORTFOLIO_OPERATION = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
  TRANSFER: "transfer",
} as const;

export type PortfolioOperation = (typeof PORTFOLIO_OPERATION)[keyof typeof PORTFOLIO_OPERATION];

export type SellOperation = Exclude<PortfolioOperation, typeof PORTFOLIO_OPERATION.DEPOSIT>;

export const OPERATIONS_COPY = {
  tabsLabel: "Operar en el Portafolio",
  back: "Volver",
  deposit: "Depositar",
  lastDeposit: "Último depósito",
  repeatLastDeposit: "Repetir",
  repeatLastDepositLabel: "Repetir el monto del último depósito",
  withdraw: "Retirar",
  transfer: "Traspasar",
} as const;

export const PORTFOLIO_OPERATION_OPTIONS: PillTabOption<PortfolioOperation>[] = [
  { value: PORTFOLIO_OPERATION.DEPOSIT, label: OPERATIONS_COPY.deposit },
  { value: PORTFOLIO_OPERATION.WITHDRAW, label: OPERATIONS_COPY.withdraw },
  { value: PORTFOLIO_OPERATION.TRANSFER, label: OPERATIONS_COPY.transfer },
];

export const OPERATION_LOCKED_COPY: Record<SellOperation, { hint: string; action: string }> = {
  [PORTFOLIO_OPERATION.WITHDRAW]: {
    hint: "El retiro se habilita cuando tengas saldo.",
    action: OPERATIONS_COPY.withdraw,
  },
  [PORTFOLIO_OPERATION.TRANSFER]: {
    hint: "El traspaso se habilita cuando tengas saldo.",
    action: OPERATIONS_COPY.transfer,
  },
};

export const COMPLETED_DEPOSIT_TYPES = [MOVEMENT_TYPE.DEPOSIT] as const;

export const REPEAT_LAST_DEPOSIT_CONTENT_ID = "repeat_last_deposit";
