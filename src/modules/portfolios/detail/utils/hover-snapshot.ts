import { Currency, formatCurrency } from "@racional/ui";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";
import type { RangePerformance } from "@/modules/charts/utils/range-performance";
import {
  DETAIL_PERIOD,
  INTRADAY_DETAIL_PERIODS,
  type DetailPeriod,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import type { PeriodPerformance } from "@/modules/portfolios/detail/utils/performance-for-period";

export interface HoverSnapshot {
  valueFormatted: string;
  dateLabel: string;
  depositedFormatted?: string;
  performance?: PeriodPerformance;
}

function signedCurrency(amount: number): string {
  return `${amount >= 0 ? "+" : "-"}${formatCurrency(Math.abs(amount), Currency.CLP)}`;
}

// Ganancia en el punto del gráfico. Mismo criterio que el % del rango del chart:
// - Inicio: valor − depósitos acumulados a esa fecha.
// - Otros períodos: variación desde el inicio del rango sin contar depósitos nuevos.
// - 1D (intradía): variación simple desde el primer punto.
function performanceAt(
  point: LineChartDatum,
  first: LineChartDatum | undefined,
  period: DetailPeriod,
): PeriodPerformance | undefined {
  const contributions = point.contributions ?? undefined;
  if (contributions === undefined) return undefined;

  let gain: number;
  let base: number;
  if (period === DETAIL_PERIOD.ALL_TIME || !first) {
    gain = point.value - contributions;
    base = contributions;
  } else if (INTRADAY_DETAIL_PERIODS.includes(period)) {
    gain = point.value - first.value;
    base = first.value;
  } else {
    const firstContributions = first.contributions ?? contributions;
    const newDeposits = contributions - firstContributions;
    gain = point.value - first.value - newDeposits;
    base = first.value + newDeposits;
  }
  if (base <= 0) return undefined;
  return { amountFormatted: signedCurrency(gain), percentage: (gain / base) * 100 };
}

export function hoverSnapshot(
  point: LineChartDatum | null,
  period: DetailPeriod,
  formatDate: (timestamp: number) => string,
  data: LineChartDatum[] = [],
): HoverSnapshot | undefined {
  if (!point || period === DETAIL_PERIOD.FUTURE) return undefined;
  return {
    valueFormatted: formatCurrency(point.value, Currency.CLP),
    dateLabel: formatDate(point.timestamp),
    depositedFormatted:
      point.contributions != null ? formatCurrency(point.contributions, Currency.CLP) : undefined,
    performance: performanceAt(point, data[0], period),
  };
}

// Rango seleccionado arrastrando en el gráfico: mismos números que el overlay del chart.
// Monto = valor al final del rango; Depositado = depósitos hechos dentro del rango.
export function rangeSnapshot(
  range: RangePerformance | null,
  period: DetailPeriod,
  formatDate: (timestamp: number) => string,
): HoverSnapshot | undefined {
  if (!range || period === DETAIL_PERIOD.FUTURE) return undefined;
  const { from, to } = range;
  const deposited = (to.contributions ?? 0) - (from.contributions ?? 0);
  return {
    valueFormatted: formatCurrency(to.value, Currency.CLP),
    dateLabel: `${formatDate(from.timestamp)} → ${formatDate(to.timestamp)}`,
    depositedFormatted: formatCurrency(deposited, Currency.CLP),
    performance: { amountFormatted: signedCurrency(range.delta), percentage: range.percent },
  };
}
