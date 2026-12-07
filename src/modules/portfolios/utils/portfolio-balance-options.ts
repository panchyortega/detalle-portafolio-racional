import type { PortfolioSummary } from "@racional/api/portfolios";
import { FLOW_COPY, PORTFOLIOS_COPY } from "@/modules/portfolios/constants/portfolios";

export interface PortfolioBalanceOption {
  id: string;
  name: string;
  balance: string;
  summary: PortfolioSummary;
}

export function portfolioBalanceOptions(portfolios: PortfolioSummary[]): PortfolioBalanceOption[] {
  return [...portfolios]
    .sort((first, second) => second.totalAmount - first.totalAmount)
    .map((portfolio) => ({
      id: portfolio.id,
      name: portfolio.portfolioName ?? PORTFOLIOS_COPY.fallbackName,
      balance: FLOW_COPY.balance(portfolio.totalAmountFormatted),
      summary: portfolio,
    }));
}
