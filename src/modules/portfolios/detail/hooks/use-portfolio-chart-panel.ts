import { useCallback, useMemo, useState } from "react";
import { usePortfolioChart, type PortfolioDetail } from "@racional/api/portfolios";
import { Currency } from "@racional/ui";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import type { LineChartProps } from "@/modules/charts/components/line-chart/line-chart";
import { CHART_TOOLTIP_COPY } from "@/modules/charts/constants/line-chart";
import { chartValueVisibility } from "@/modules/charts/utils/chart-value-visibility";
import {
  makeDateFormatter,
  makeValueFormatter,
} from "@/modules/charts/utils/formatters";
import {
  DETAIL_PERIOD,
  INTRADAY_DETAIL_PERIODS,
  type DetailPeriod,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";
import type { RangePerformance } from "@/modules/charts/utils/range-performance";
import {
  detailPeriodOptions,
  hasChartHistory,
  isProjectable,
} from "@/modules/portfolios/detail/utils/detail-period-options";
import { hoverSnapshot, rangeSnapshot } from "@/modules/portfolios/detail/utils/hover-snapshot";
import { toPortfolioChartData } from "@/modules/portfolios/utils/to-portfolio-chart-data";

type ContributionsLine = NonNullable<LineChartProps["contributions"]>;
type RangePercent = NonNullable<LineChartProps["rangePercent"]>;
type ChartQuery = ReturnType<typeof usePortfolioChart>;
type ChartStatus = "loading" | "error" | "ready";

function chartStatusOf(query: ChartQuery): ChartStatus {
  if (query.data) return "ready";
  return query.isError && !query.isFetching ? "error" : "loading";
}

function contributionsLineFor(period: DetailPeriod, intraday: boolean): ContributionsLine {
  if (period === DETAIL_PERIOD.FUTURE) return "hidden";
  return intraday ? "dashed" : "shown";
}

export function usePortfolioChartPanel(portfolio: PortfolioDetail) {
  const projectable = isProjectable(portfolio);
  const hidden = useBalanceHidden();
  const [selectedPeriod, setSelectedPeriod] = useState<DetailPeriod>(DETAIL_PERIOD.ALL_TIME);
  const [hovered, setHovered] = useState<LineChartDatum | null>(null);
  const [range, setRange] = useState<RangePerformance | null>(null);
  const history = usePortfolioChart(portfolio.id, DETAIL_PERIOD.ALL_TIME);
  const hasHistory = history.data ? hasChartHistory(history.data) : false;
  const historyStatus = chartStatusOf(history);
  const futureOnly = historyStatus === "ready" && !hasHistory && projectable;
  const period = futureOnly ? DETAIL_PERIOD.FUTURE : selectedPeriod;
  const chart = usePortfolioChart(portfolio.id, period);
  const { refetch } = chart;
  const intraday = INTRADAY_DETAIL_PERIODS.includes(period);

  const data = useMemo(() => (chart.data ? toPortfolioChartData(chart.data) : []), [chart.data]);
  const formatValue = useMemo(() => makeValueFormatter(Currency.CLP), []);
  const formatDate = useMemo(() => makeDateFormatter(intraday), [intraday]);
  const rangePercent: RangePercent = intraday ? "simple" : "excluding-contributions";
  const retry = useCallback(() => void refetch(), [refetch]);
  const periodOptions = useMemo(
    () => (history.data ? detailPeriodOptions(portfolio, history.data) : []),
    [portfolio, history.data],
  );

  return {
    period,
    setPeriod: (next: DetailPeriod) => {
      setHovered(null);
      setRange(null);
      setSelectedPeriod(next);
    },
    hover: hidden
      ? undefined
      : (rangeSnapshot(range, period, formatDate) ?? hoverSnapshot(hovered, period, formatDate, data)),
    setHovered,
    setRange,
    periodOptions,
    periodsLoading: historyStatus === "loading",
    data,
    status: chartStatusOf(chart),
    retry,
    hidden,
    contributions: contributionsLineFor(period, intraday),
    contributionsLabel: intraday
      ? CHART_TOOLTIP_COPY.previousClose
      : CHART_TOOLTIP_COPY.contributions,
    rangePercent,
    formatValue,
    formatDate,
    ...chartValueVisibility(hidden, Currency.CLP),
  };
}
