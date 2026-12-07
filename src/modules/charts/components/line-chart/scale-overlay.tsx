import { Text, type Currency } from "@racional/ui";
import { CHART_MARGIN_PX } from "@/modules/charts/constants/line-chart";
import { distinctAxisLabels } from "@/modules/charts/utils/formatters";
import { plotBottomMargin, type LineChartXAxis } from "@/modules/charts/utils/line-chart-definition";
import type { NiceScale } from "@/modules/charts/utils/nice-scale";

interface ScaleOverlayProps {
  scale: NiceScale;
  currency: Currency;
  xAxis: LineChartXAxis;
}

export function ScaleOverlay({ scale, currency, xAxis }: ScaleOverlayProps) {
  const { ticks, domain } = scale;
  const labels = distinctAxisLabels(ticks, currency);
  const offset = (tick: number) => (1 - (tick - domain[0]) / (domain[1] - domain[0])) * 100;
  const visible = (tick: number) => xAxis === "none" || tick > domain[0];

  return (
    <div
      className="pointer-events-none absolute top-5 bottom-0 left-0 pt-[var(--plot-top)] pb-[var(--plot-bottom)]"
      style={{ "--plot-top": `${CHART_MARGIN_PX}px`, "--plot-bottom": `${plotBottomMargin(xAxis)}px` }}
    >
      <div className="relative h-full">
        {ticks.map((tick, index) =>
          visible(tick) ? (
            <span
              key={tick}
              className="absolute top-[var(--offset)] left-0 -translate-y-1/2 whitespace-nowrap"
              style={{ "--offset": `${offset(tick)}%` }}
            >
              <Text as="span" size="xsmall" variant="tertiary">
                {labels[index]}
              </Text>
            </span>
          ) : null,
        )}
      </div>
    </div>
  );
}
