import { useEffect } from "react";
import type { ChartPoint } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react/tooltip";
import { cn, Text, type Currency } from "@racional/ui";
import {
  CHART_SURFACE_CLASS,
  CHART_TOOLTIP_COPY,
  LINE_CHART_HEIGHT_PX,
} from "@/modules/charts/constants/line-chart";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";
import { ChartTooltipBody } from "@/modules/charts/components/line-chart/chart-tooltip-body";
import { RangeOverlay } from "@/modules/charts/components/line-chart/range-overlay";
import { ScaleOverlay } from "@/modules/charts/components/line-chart/scale-overlay";
import { useChartRange } from "@/modules/charts/hooks/use-chart-range";
import { useHoverDateLabel } from "@/modules/charts/hooks/use-hover-date-label";
import { useLineChartDefinition } from "@/modules/charts/hooks/use-line-chart-definition";
import type {
  LineChartReferenceLine,
  LineChartLeadIn,
} from "@/modules/charts/utils/line-chart-definition";
import type { NiceScale } from "@/modules/charts/utils/nice-scale";
import type { FullRangePerformance, RangePerformance } from "@/modules/charts/utils/range-performance";

export interface LineChartProps {
  data: readonly LineChartDatum[];
  leadIn?: LineChartLeadIn;
  lineColor: string;
  ariaLabel: string;
  formatValue: (value: number) => string;
  formatDate: (timestamp: number) => string;
  axisCurrency?: Currency;
  area?: "gradient" | "none";
  valueLabel?: string;
  contributions?: "shown" | "dashed" | "hidden";
  contributionsLabel?: string;
  baseline?: number;
  scale?: NiceScale;
  referenceLine?: LineChartReferenceLine;
  activePhase?: string;
  tooltip?: "shown" | "hidden";
  selection?: "enabled" | "disabled";
  rangePercent?: "simple" | "excluding-contributions";
  rangeValues?: "shown" | "hidden";
  fullRangePerformance?: FullRangePerformance;
  formatHoverLabel?: (point: LineChartDatum) => string;
  onFocusChange?: (point: LineChartDatum | null) => void;
  /** Prototipo: avisa el rango seleccionado para reflejarlo fuera del chart (hero). */
  onRangeChange?: (performance: RangePerformance | null) => void;
  height?: number | "container";
}

export function LineChart({
  data,
  leadIn,
  lineColor,
  ariaLabel,
  formatValue,
  formatDate,
  axisCurrency,
  area,
  valueLabel = CHART_TOOLTIP_COPY.value,
  contributions = "shown",
  contributionsLabel,
  baseline,
  scale,
  referenceLine,
  activePhase,
  tooltip = "shown",
  selection = "disabled",
  rangePercent = "simple",
  rangeValues = "shown",
  fullRangePerformance,
  formatHoverLabel,
  onFocusChange,
  onRangeChange,
  height = LINE_CHART_HEIGHT_PX,
}: LineChartProps) {
  const selectable = selection === "enabled";
  const fills = height === "container";
  const labelled = formatHoverLabel !== undefined;
  const chartRange = useChartRange(data, {
    excludeContributions: rangePercent === "excluding-contributions",
    fullRange: fullRangePerformance,
  });
  const hoverLabel = useHoverDateLabel(labelled);
  const { performance, range } = chartRange;

  useEffect(() => {
    onRangeChange?.(performance);
  }, [performance, onRangeChange]);

  const chart = useLineChartDefinition({
    points: data,
    leadIn,
    lineColor,
    contributions,
    contributionsLabel,
    baseline,
    scale,
    referenceLine,
    activePhase,
    range,
    tooltip: range ? "hidden" : tooltip,
    valueLabel,
    formatValue,
    formatDate,
    area,
  });

  const handleFocus = (point: ChartPoint<LineChartDatum> | null) => {
    const focused = range ? null : point;
    onFocusChange?.(focused?.datum ?? null);
    hoverLabel.track(focused);
  };

  return (
    <div
      className={cn("flex touch-pan-y select-none flex-col gap-2", fills && "h-full")}
      {...(selectable ? chartRange.handlers : {})}
    >
      <div ref={hoverLabel.surface} className={cn("relative pt-5", fills && "h-full")}>
        {hoverLabel.label && formatHoverLabel ? (
          <div
            ref={hoverLabel.measure}
            className="pointer-events-none absolute top-0 left-[var(--label-x)] -translate-x-1/2 whitespace-nowrap"
            style={{ "--label-x": `${hoverLabel.label.left}px` }}
          >
            <Text as="span" size="xsmall" variant="tertiary">
              {formatHoverLabel(hoverLabel.label.datum)}
            </Text>
          </div>
        ) : null}
        {performance ? (
          <RangeOverlay
            performance={performance}
            values={rangeValues}
            left={(chartRange.xOf(performance.from.timestamp) + chartRange.xOf(performance.to.timestamp)) / 2}
            width={chartRange.width()}
            formatValue={formatValue}
            formatDate={formatDate}
          />
        ) : null}
        <Chart
          definition={chart.definition}
          {...(fills ? {} : { height })}
          className={cn(CHART_SURFACE_CLASS, fills && "h-full!")}
          ariaLabel={ariaLabel}
          onFocusChange={handleFocus}
          onRender={chartRange.onRender}
          renderTooltipBody={({ content }) => <ChartTooltipBody content={content} />}
        />
        {axisCurrency && chart.scale ? (
          <ScaleOverlay scale={chart.scale} currency={axisCurrency} xAxis={chart.xAxis} />
        ) : null}
      </div>
    </div>
  );
}
