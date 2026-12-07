import type { PortfolioDetail } from "@racional/api/portfolios";
import { DonutChart, Heading, Text } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { DEFAULT_RISK_LEVEL } from "@/modules/portfolios/creation/constants/creation";
import { toDonutSegment } from "@/modules/portfolios/creation/utils/donut-segments";
import { riskProfileLabel } from "@/modules/portfolios/creation/utils/risk-profile";
import {
  STRATEGY_DONUT,
  STRATEGY_VIEW_COPY,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { strategySourceFor } from "@/modules/portfolios/detail/utils/strategy-assets";
import { STRATEGY_EDIT_COPY } from "@/modules/portfolios/strategy/constants/strategy";

export interface PortfolioStrategyViewProps {
  portfolio: PortfolioDetail;
}

const STRATEGY_AREA_CLASS =
  "flex min-h-[calc(max(clamp(240px,42cqw,380px),min(36vh,480px))_+_72px)] items-center gap-6 max-md:flex-col max-md:items-start";

export function PortfolioStrategyView({ portfolio }: PortfolioStrategyViewProps) {
  const segments = strategySourceFor(portfolio)
    .filter((asset) => asset.percentage > 0)
    .sort((a, b) => b.percentage - a.percentage)
    .map(toDonutSegment);
  const strategyLabel = portfolio.isPersonalizedPortfolio
    ? STRATEGY_EDIT_COPY.personalized
    : riskProfileLabel(portfolio.riskLevel ?? DEFAULT_RISK_LEVEL);

  if (segments.length === 0) return null;

  return (
    <div className="@container">
    <div className={STRATEGY_AREA_CLASS}>
      <div
        className="flex size-[var(--strategy-donut-frame)] shrink-0 items-center justify-center"
        style={{ "--strategy-donut-frame": `${STRATEGY_DONUT.FRAME_PX}px` }}
      >
        <DonutChart
          segments={segments}
          label={strategyLabel}
          sublabel={STRATEGY_VIEW_COPY.targetDistribution}
          formatPercentage={formatPercent}
          size={STRATEGY_DONUT.SIZE_PX}
          strokeWidth={STRATEGY_DONUT.STROKE_WIDTH_PX}
        />
      </div>
      <div className="flex min-w-0 flex-col gap-4">
        <Heading as="h2" size="xxsmall">
          {`${STRATEGY_VIEW_COPY.titlePrefix} ${strategyLabel}`}
        </Heading>
        <Text size="small" variant="secondary">
          {STRATEGY_VIEW_COPY.description}
        </Text>
        <Text size="small" variant="secondary">
          {STRATEGY_VIEW_COPY.hint}
        </Text>
      </div>
    </div>
    </div>
  );
}
