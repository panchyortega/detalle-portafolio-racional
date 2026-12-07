import { Icon, Text } from "@racional/ui";
import {
  CHART_EMPTY_COPY,
  PERFORMANCE_CHART_HEIGHT_PX,
  type ChartEmptyReason,
} from "@/modules/investments/constants/investment-views";

export function PerformanceChartEmpty({ reason }: { reason: ChartEmptyReason }) {
  const copy = CHART_EMPTY_COPY[reason];

  return (
    <div
      className="flex flex-1 flex-col items-center justify-center gap-2 text-center [min-height:var(--h)]"
      style={{ "--h": `${PERFORMANCE_CHART_HEIGHT_PX}px` }}
    >
      <Icon name="trendingUp" size="xl" tone="secondary" />
      <Text as="p" size="medium" weight="medium">
        {copy.title}
      </Text>
      <Text size="small" variant="secondary">
        {copy.description}
      </Text>
    </div>
  );
}
