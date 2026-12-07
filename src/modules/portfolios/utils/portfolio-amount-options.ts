import type { PortfolioSummary } from "@racional/api/portfolios";
import {
  portfolioBalanceOptions,
  type PortfolioBalanceOption,
} from "@/modules/portfolios/utils/portfolio-balance-options";

export interface PortfolioAmountOption extends PortfolioBalanceOption {
  amount: string;
}

export function portfolioTotalOptions(portfolios: PortfolioSummary[]): PortfolioAmountOption[] {
  return portfolioBalanceOptions(portfolios).map((option) => ({
    ...option,
    amount: option.summary.totalAmountFormatted,
  }));
}
