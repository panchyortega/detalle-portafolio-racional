import { Currency, formatCurrency } from "@racional/ui";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";
import { DETAIL_PERIOD, type DetailPeriod } from "@/modules/portfolios/detail/constants/portfolio-detail";

export interface HoverSnapshot {
  valueFormatted: string;
  dateLabel: string;
}

export function hoverSnapshot(
  point: LineChartDatum | null,
  period: DetailPeriod,
  formatDate: (timestamp: number) => string,
): HoverSnapshot | undefined {
  if (!point || period === DETAIL_PERIOD.FUTURE) return undefined;
  return {
    valueFormatted: formatCurrency(point.value, Currency.CLP),
    dateLabel: formatDate(point.timestamp),
  };
}
