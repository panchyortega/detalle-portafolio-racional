import type { PortfolioSummary } from "@racional/api/portfolios";
import { Icon } from "@racional/ui";
import { GoalProgressRing } from "@/modules/portfolios/components/goal-progress-ring/goal-progress-ring";
import { PORTFOLIO_AVATAR_SIZE_PX } from "@/modules/portfolios/constants/portfolios";
import { objectiveImageFor } from "@/modules/portfolios/utils/objective-image";
import { getPortfolioIcon } from "@/modules/portfolios/utils/portfolio-icon";

export interface PortfolioAvatarProps {
  portfolio: Pick<PortfolioSummary, "childInfo" | "investmentObjective" | "goalProgress">;
  sizePx?: number;
}

export function PortfolioAvatar({ portfolio, sizePx = PORTFOLIO_AVATAR_SIZE_PX }: PortfolioAvatarProps) {
  const image = portfolio.childInfo ? null : objectiveImageFor(portfolio.investmentObjective);
  const visual = image ? (
    <img src={image} alt="" className="size-5 object-contain" />
  ) : (
    <Icon name={getPortfolioIcon(portfolio)} size="sm" tone="primary" />
  );

  if (portfolio.goalProgress === undefined) {
    return (
      <div
        className="flex size-(--avatar-size) shrink-0 items-center justify-center rounded-full bg-background-secondary"
        style={{ "--avatar-size": `${sizePx}px` }}
      >
        {visual}
      </div>
    );
  }

  return (
    <GoalProgressRing size={sizePx} progressPercent={portfolio.goalProgress}>
      {visual}
    </GoalProgressRing>
  );
}
