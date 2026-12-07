import { MIN_DEPOSIT_AMOUNT_CLP } from "@racional/api/deposit";
import { DEPOSIT_COPY } from "@/modules/deposit/constants/deposit";

export function isDepositAmountValid(amount: number | null): amount is number {
  return amount !== null && amount >= MIN_DEPOSIT_AMOUNT_CLP;
}

export function depositAmountError(amount: number | null): string | undefined {
  return amount === null || isDepositAmountValid(amount) ? undefined : DEPOSIT_COPY.minHint;
}
