import type { Currency } from "@racional/ui";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";
import type { FullRangePerformance } from "@/modules/charts/utils/range-performance";

export interface PerformancePeriods<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export interface PerformancePanel {
  chartState?: "ready" | "loading";
  chartData: readonly LineChartDatum[];
  lineColor: string;
  valueLabel?: string;
  contributionsStyle: "shown" | "dashed" | "hidden";
  contributionsLabel?: string;
  formatValue: (value: number) => string;
  axisCurrency?: Currency;
  formatDate: (timestamp: number) => string;
  tooltip: "shown" | "hidden";
  rangePercent: "simple" | "excluding-contributions";
  rangeValues: "shown" | "hidden";
  fullRangePerformance?: FullRangePerformance;
}
