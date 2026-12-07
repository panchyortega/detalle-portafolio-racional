import type { PortfolioDetail } from "@racional/api/portfolios";
import {
  DETAIL_PERIOD,
  PORTFOLIO_DETAIL_COPY,
  type DetailPeriod,
} from "@/modules/portfolios/detail/constants/portfolio-detail";

export function gainLabelFor(period: DetailPeriod): string {
  return period === DETAIL_PERIOD.ALL_TIME
    ? PORTFOLIO_DETAIL_COPY.gainTotal
    : `${PORTFOLIO_DETAIL_COPY.gain} ${period}`;
}

export interface PeriodPerformance {
  percentage: number;
  amountFormatted: string;
}

function optionalPerformance(
  percentage: number | undefined,
  amountFormatted: string | undefined,
): PeriodPerformance | null {
  return percentage !== undefined && amountFormatted ? { percentage, amountFormatted } : null;
}

export function performanceForPeriod(
  portfolio: PortfolioDetail,
  period: DetailPeriod,
): PeriodPerformance | null {
  switch (period) {
    case DETAIL_PERIOD.ONE_DAY:
      return { percentage: portfolio.dailyProfitPercentage, amountFormatted: portfolio.dailyProfitAmountFormatted };
    case DETAIL_PERIOD.ONE_WEEK:
      return optionalPerformance(portfolio.weekProfitPercentage, portfolio.weekProfitAmountFormatted);
    case DETAIL_PERIOD.MONTH_TO_DATE:
      return optionalPerformance(portfolio.mtdProfitPercentage, portfolio.mtdProfitAmountFormatted);
    case DETAIL_PERIOD.ONE_MONTH:
      return optionalPerformance(portfolio.monthProfitPercentage, portfolio.monthProfitAmountFormatted);
    case DETAIL_PERIOD.YEAR_TO_DATE:
      return optionalPerformance(portfolio.ytdProfitPercentage, portfolio.ytdProfitAmountFormatted);
    case DETAIL_PERIOD.ONE_YEAR:
      return optionalPerformance(portfolio.yearProfitPercentage, portfolio.yearProfitAmountFormatted);
    case DETAIL_PERIOD.ALL_TIME:
      return { percentage: portfolio.profitPercentage, amountFormatted: portfolio.profitAmountFormatted };
    default:
      return null;
  }
}
