import type { PortfolioChart, PortfolioDetail } from "@racional/api/portfolios";
import {
  DETAIL_PERIOD,
  DETAIL_PERIOD_OPTIONS,
  FUTURE_ONLY_PERIOD_OPTIONS,
  MIN_CHART_POINTS,
} from "@/modules/portfolios/detail/constants/portfolio-detail";

export function isProjectable(portfolio: PortfolioDetail): boolean {
  return portfolio.isPersonalizedPortfolio !== true;
}

export function hasChartHistory(history: PortfolioChart): boolean {
  return history.data.length >= MIN_CHART_POINTS;
}

export function detailPeriodOptions(portfolio: PortfolioDetail, history: PortfolioChart) {
  const available = hasChartHistory(history) ? DETAIL_PERIOD_OPTIONS : FUTURE_ONLY_PERIOD_OPTIONS;
  return available.filter(
    (option) => isProjectable(portfolio) || option.value !== DETAIL_PERIOD.FUTURE,
  );
}
