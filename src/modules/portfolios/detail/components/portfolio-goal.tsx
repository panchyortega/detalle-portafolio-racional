import type { PortfolioDetail } from "@racional/api/portfolios";
import { Button, Icon, RowButton, Text } from "@racional/ui";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { GoalProgressRing } from "@/modules/portfolios/components/goal-progress-ring/goal-progress-ring";
import {
  GOAL_CARD_RING_SIZE,
  GOAL_SUMMARY_COPY,
  PORTFOLIO_DETAIL_COPY,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { goalCompletedPercent } from "@/modules/portfolios/detail/utils/goal-progress";

export interface PortfolioGoalProps {
  portfolio: PortfolioDetail;
  onCreateGoal: () => void;
  onEditGoal: () => void;
}

// Prototipo: la meta pasa del anillo del hero a una fila (RowButton outlined) con
// anillo de progreso, monto actual de la meta, porcentaje y chevron.
export function PortfolioGoal({ portfolio, onCreateGoal, onEditGoal }: PortfolioGoalProps) {
  const hidden = useBalanceHidden();
  const mask = (value: string | undefined) => (hidden ? MASKED_AMOUNT : value);

  if (!portfolio.goalAmount) {
    return (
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
    );
  }

  const progress = goalCompletedPercent(portfolio.goalProgress ?? 0);

  return (
    <RowButton variant="outlined" aria-label={PORTFOLIO_DETAIL_COPY.goalTrigger} onClick={onEditGoal}>
      <GoalProgressRing size={GOAL_CARD_RING_SIZE} progressPercent={portfolio.goalProgress ?? 0}>
        {null}
      </GoalProgressRing>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Text as="span" size="medium" weight="medium">
          {PORTFOLIO_DETAIL_COPY.goal}
        </Text>
        <Text as="span" size="small" variant="secondary">
          {mask(portfolio.totalAmountFormatted)} {GOAL_SUMMARY_COPY.amountJoin}{" "}
          {mask(portfolio.goalAmountFormatted)}
        </Text>
      </span>
      <span className="flex shrink-0 items-center gap-2">
        <Text as="span" size="medium" weight="medium">
          {progress}%
        </Text>
        <Icon name="chevronRight" size="sm" tone="primary" />
      </span>
    </RowButton>
  );
}
