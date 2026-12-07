import type { PortfolioDetail } from "@racional/api/portfolios";
import { MIN_FUNDED_AMOUNT_CLP } from "@/modules/portfolios/detail/constants/portfolio-detail";

export function hasFunds(portfolio: PortfolioDetail): boolean {
  return portfolio.totalAmount >= MIN_FUNDED_AMOUNT_CLP;
}
