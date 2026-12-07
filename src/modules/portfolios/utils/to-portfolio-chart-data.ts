import type { PortfolioChart } from "@racional/api/portfolios";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";

export function toPortfolioChartData({ data, scenarios }: PortfolioChart): LineChartDatum[] {
  return data.flatMap((point, index) => {
    const timestamp = new Date(point.timestamp).getTime();
    if (Number.isNaN(timestamp)) return [];
    return [
      {
        timestamp,
        value: point.value,
        contributions: point.contributions ?? null,
        lower: scenarios?.pessimistic[index]?.value,
        upper: scenarios?.optimistic[index]?.value,
      },
    ];
  });
}
