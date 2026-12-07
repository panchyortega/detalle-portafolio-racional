import type { PortfolioDetail } from "@racional/api/portfolios";
import type { IconName } from "@racional/ui";
import { RISK_LEVEL_MAX } from "@/modules/portfolios/creation/constants/creation";
import { riskProfileLabel } from "@/modules/portfolios/creation/utils/risk-profile";
import {
  PORTFOLIO_CREATED_COPY,
  PORTFOLIO_DETAIL_COPY,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { formatYears } from "@/modules/portfolios/utils/format-years";

export interface KeyStat {
  label: string;
  value: string;
  icon?: IconName;
}

export function horizonLabel(years: number): string {
  return `${PORTFOLIO_CREATED_COPY.horizonPrefix}${formatYears(years)}`;
}

export function keyStatsFor(portfolio: PortfolioDetail): KeyStat[] {
  const stats: KeyStat[] = [];
  if (portfolio.investmentHorizon !== undefined) {
    stats.push({
      label: PORTFOLIO_DETAIL_COPY.horizon,
      value: horizonLabel(portfolio.investmentHorizon),
      icon: "clock",
    });
  }
  if (portfolio.isPersonalizedPortfolio) {
    stats.push({
      label: PORTFOLIO_DETAIL_COPY.strategy,
      value: PORTFOLIO_DETAIL_COPY.strategyPersonalized,
      icon: "slidersHorizontal",
    });
  } else if (portfolio.riskLevel !== undefined) {
    stats.push({
      label: PORTFOLIO_DETAIL_COPY.riskLevel,
      value: `${riskProfileLabel(portfolio.riskLevel)} · ${portfolio.riskLevel}/${RISK_LEVEL_MAX}`,
      icon: "shield",
    });
  }
  return stats;
}
