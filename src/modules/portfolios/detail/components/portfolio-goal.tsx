import type { PortfolioDetail } from "@racional/api/portfolios";
import { Button, Heading, Text } from "@racional/ui";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { PortfolioKeyStats } from "@/modules/portfolios/detail/components/portfolio-key-stats";
import {
  GOAL_SUMMARY_COPY,
  PORTFOLIO_DETAIL_COPY,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { goalCompletedPercent } from "@/modules/portfolios/detail/utils/goal-progress";

export interface PortfolioGoalProps {
  portfolio: PortfolioDetail;
  onCreateGoal: () => void;
  onEditGoal: () => void;
}

export function PortfolioGoal({ portfolio, onCreateGoal, onEditGoal }: PortfolioGoalProps) {
  const hidden = useBalanceHidden();
  const mask = (value: string | undefined) => (hidden ? MASKED_AMOUNT : value);

  if (!portfolio.goalAmount) {
    return (
      <section className="flex flex-col gap-5">
        <div className="flex items-center gap-4 rounded-2xl border border-border-primary p-4">
          <span className="min-w-0 flex-1">
            <Text size="medium" weight="medium">
              {PORTFOLIO_DETAIL_COPY.createGoal}
            </Text>
          </span>
          <Button size="small" variant="secondary" onClick={onCreateGoal}>
            {PORTFOLIO_DETAIL_COPY.createGoalAction}
          </Button>
        </div>
      </section>
    );
  }

  const progress = goalCompletedPercent(portfolio.goalProgress ?? 0);
  const goalStats = [
    { label: GOAL_SUMMARY_COPY.saved, value: mask(portfolio.accumulatedInputAmountFormatted) },
  ].flatMap((stat) => (stat.value ? [{ label: stat.label, value: stat.value }] : []));

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <div className="flex min-h-9 items-center justify-between gap-4">
          <Heading as="h3">{PORTFOLIO_DETAIL_COPY.goalTitle}</Heading>
          <Button variant="ghost" size="small" onClick={onEditGoal}>
            {GOAL_SUMMARY_COPY.editGoal}
          </Button>
        </div>
        <div className="flex items-end justify-between gap-4">
          <Text as="span" size="small" variant="secondary">
            <Text as="span" size="small" weight="medium">
              {mask(portfolio.totalAmountFormatted)}
            </Text>{" "}
            {GOAL_SUMMARY_COPY.amountJoin} {mask(portfolio.goalAmountFormatted)}
          </Text>
          <Text as="span" size="small" variant="secondary">
            <Text as="span" size="large" weight="medium">
              {progress}%
            </Text>{" "}
            {PORTFOLIO_DETAIL_COPY.goalCompleted}
          </Text>
        </div>
        <div
          role="progressbar"
          aria-label={PORTFOLIO_DETAIL_COPY.goalTitle}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-2 overflow-hidden rounded-full bg-background-tertiary"
        >
          <div
            className="h-full w-(--goal-progress) rounded-full bg-chart-investments transition-[width] duration-500 ease-out"
            style={{ "--goal-progress": `${progress}%` }}
          />
        </div>
      </div>
      <PortfolioKeyStats stats={goalStats} />
    </section>
  );
}
