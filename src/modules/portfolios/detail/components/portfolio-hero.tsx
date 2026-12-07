import type { PortfolioDetail } from "@racional/api/portfolios";
import { Amount, Button, GrowthBadge, Heading, Text, TimestampLabel } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { QueryBoundary } from "@/lib/query-boundary";
import { BalanceToggle } from "@/modules/balance-visibility/components/balance-toggle";
import { HiddenBalancePerformance } from "@/modules/balance-visibility/components/hidden-balance-performance";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { GoalProgressRing } from "@/modules/portfolios/components/goal-progress-ring/goal-progress-ring";
import { PortfolioDetailImage } from "@/modules/portfolios/detail/components/portfolio-detail-image";
import { PortfolioUpdatedAt } from "@/modules/portfolios/detail/components/portfolio-updated-at";
import {
  GOAL_RING_SIZE,
  PORTFOLIO_DETAIL_COPY,
  type DetailPeriod,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import type { HoverSnapshot } from "@/modules/portfolios/detail/utils/hover-snapshot";
import {
  gainLabelFor,
  performanceForPeriod,
} from "@/modules/portfolios/detail/utils/performance-for-period";

export interface PortfolioHeroProps {
  portfolio: PortfolioDetail;
  period: DetailPeriod;
  hover?: HoverSnapshot;
  onGoalClick: () => void;
}

export function PortfolioHero({ portfolio, period, hover, onGoalClick }: PortfolioHeroProps) {
  const hidden = useBalanceHidden();
  const performance = portfolio.totalAmount > 0 ? performanceForPeriod(portfolio, period) : null;

  const ring = (
    <GoalProgressRing
      size={GOAL_RING_SIZE}
      progressPercent={portfolio.goalAmount ? (portfolio.goalProgress ?? 0) : null}
    >
      <PortfolioDetailImage portfolio={portfolio} />
    </GoalProgressRing>
  );

  return (
    <div className="flex items-start gap-4 max-md:flex-col md:items-center">
      <span className="hidden lg:flex">{ring}</span>
      <span className="flex lg:hidden">
        <Button
          variant="plain"
          size="bare"
          aria-label={PORTFOLIO_DETAIL_COPY.goalTrigger}
          onClick={onGoalClick}
        >
          {ring}
        </Button>
      </span>
      <div className="flex min-w-0 flex-col gap-2">
        <Heading as="h1" size="xxsmall">
          {portfolio.portfolioName ?? PORTFOLIO_DETAIL_COPY.fallbackName}
        </Heading>
        {hidden ? (
          <HiddenBalancePerformance gain={performance ?? undefined} />
        ) : (
          <>
            <div className="flex items-center gap-3">
              <Amount value={hover?.valueFormatted ?? portfolio.totalAmountFormatted} size="xlarge" />
              {portfolio.totalAmount > 0 ? <BalanceToggle /> : null}
            </div>
            {performance ? (
              <div className="flex flex-wrap items-center gap-2">
                <Text as="span" size="small" variant="secondary">
                  {gainLabelFor(period)}
                </Text>
                <Text
                  as="span"
                  size="small"
                  variant={performance.percentage >= 0 ? "positive" : "negative"}
                >
                  {performance.amountFormatted}
                </Text>
                <GrowthBadge
                  direction={performance.percentage >= 0 ? "up" : "down"}
                  value={formatPercent(performance.percentage, { sign: "negative" })}
                />
              </div>
            ) : null}
          </>
        )}
        {hover ? (
          <TimestampLabel>{hover.dateLabel}</TimestampLabel>
        ) : (
          <QueryBoundary fallback={null}>
            <PortfolioUpdatedAt />
          </QueryBoundary>
        )}
      </div>
    </div>
  );
}
