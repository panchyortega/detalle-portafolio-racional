import { Text } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { RANGE_OVERLAY_HALF_WIDTH_PX } from "@/modules/charts/constants/line-chart";
import type { RangePerformance } from "@/modules/charts/utils/range-performance";

interface RangeOverlayProps {
  performance: RangePerformance;
  values: "shown" | "hidden";
  left: number;
  width: number;
  formatValue: (value: number) => string;
  formatDate: (timestamp: number) => string;
}

export function RangeOverlay({
  performance,
  values,
  left,
  width,
  formatValue,
  formatDate,
}: RangeOverlayProps) {
  const { delta, percent, isPositive, from, to } = performance;
  const percentFormatted = `${percent >= 0 ? "+" : ""}${formatPercent(percent, { sign: "negative" })}`;
  const deltaFormatted = `${delta >= 0 ? "+" : "-"}${formatValue(Math.abs(delta))}`;
  const clamped = Math.max(
    RANGE_OVERLAY_HALF_WIDTH_PX,
    Math.min(width - RANGE_OVERLAY_HALF_WIDTH_PX, left),
  );

  return (
    <div
      className="pointer-events-none absolute top-0 left-[var(--overlay-x)] flex -translate-x-1/2 flex-col items-center rounded-lg bg-background-secondary px-2 py-1 whitespace-nowrap shadow-sm"
      style={{ "--overlay-x": `${clamped}px` }}
    >
      <Text as="span" size="xsmall" weight="medium">
        {values === "shown" ? `${deltaFormatted} ` : null}
        <Text as="span" size="xsmall" variant={isPositive ? "positive" : "negative"}>
          {values === "shown" ? `(${percentFormatted})` : percentFormatted}
        </Text>
      </Text>
      <Text as="span" size="xsmall" variant="tertiary">
        {formatDate(from.timestamp)} → {formatDate(to.timestamp)}
      </Text>
    </div>
  );
}
