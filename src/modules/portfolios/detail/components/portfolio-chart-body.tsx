import type { ReactNode } from "react";
import { Button, Icon, Text, cn, type Currency } from "@racional/ui";
import { LineChart, type LineChartProps } from "@/modules/charts/components/line-chart/line-chart";
import { PerformanceChartEmpty } from "@/modules/charts/components/performance-panel/performance-chart-empty";
import { CHART_HEIGHT_CLASS } from "@/modules/charts/constants/chart-height";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";
import type { LineChartReferenceLine } from "@/modules/charts/utils/line-chart-definition";
import { CHART_EMPTY_REASON } from "@/modules/investments/constants/investment-views";
import {
  MIN_CHART_POINTS,
  PORTFOLIO_DETAIL_COPY,
} from "@/modules/portfolios/detail/constants/portfolio-detail";

export interface PortfolioChartBodyProps {
  state: "loading" | "error" | "ready";
  onRetry: () => void;
  history: "available" | "restarted" | "empty";
  contributions: NonNullable<LineChartProps["contributions"]>;
  contributionsLabel: string;
  selection: "enabled" | "disabled";
  area: "gradient" | "none";
  data: LineChartDatum[];
  valueLabel: string;
  goal?: LineChartReferenceLine;
  formatValue: (value: number) => string;
  axisCurrency?: Currency;
  formatDate: (timestamp: number) => string;
  tooltip: "shown" | "hidden";
  rangePercent: NonNullable<LineChartProps["rangePercent"]>;
  rangeValues: "shown" | "hidden";
  onFocusChange: NonNullable<LineChartProps["onFocusChange"]>;
  onRangeChange?: LineChartProps["onRangeChange"];
}

export function PortfolioChartBody({
  state,
  onRetry,
  history,
  contributions,
  contributionsLabel,
  selection,
  area,
  data,
  valueLabel,
  goal,
  formatValue,
  axisCurrency,
  formatDate,
  tooltip,
  rangePercent,
  rangeValues,
  onFocusChange,
  onRangeChange,
}: PortfolioChartBodyProps) {
  let content: ReactNode = null;
  if (state === "loading") {
    content = <div className="h-full w-full animate-pulse rounded-2xl bg-background-skeletons" />;
  } else if (state === "error") {
    content = (
      <div className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border-primary">
        <Icon name="circleAlert" size="lg" tone="secondary" />
        <Text size="small" variant="secondary">
          {PORTFOLIO_DETAIL_COPY.chartError}
        </Text>
        <Button size="small" variant="secondary" onClick={onRetry}>
          {PORTFOLIO_DETAIL_COPY.retry}
        </Button>
      </div>
    );
  } else if (history !== "available") {
    content = <PerformanceChartEmpty reason={CHART_EMPTY_REASON.NO_INVESTMENTS} />;
  } else if (data.length >= MIN_CHART_POINTS) {
    content = (
      <LineChart
        data={data}
        lineColor="var(--color-chart-investments)"
        contributions={contributions}
        contributionsLabel={contributionsLabel}
        area={area}
        referenceLine={goal}
        height="container"
        ariaLabel={PORTFOLIO_DETAIL_COPY.chartAriaLabel}
        valueLabel={valueLabel}
        formatValue={formatValue}
        axisCurrency={axisCurrency}
        selection={selection}
        rangePercent={rangePercent}
        tooltip={tooltip}
        rangeValues={rangeValues}
        formatDate={formatDate}
        onFocusChange={onFocusChange}
        onRangeChange={onRangeChange}
      />
    );
  }

  return (
    <div className="@container">
      <div className={cn("flex flex-col justify-center", CHART_HEIGHT_CLASS.detail)}>
        {content}
      </div>
    </div>
  );
}
