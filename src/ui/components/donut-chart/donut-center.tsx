import { Text } from "../text/text";
import { DONUT_CENTER_MAX_WIDTH, DONUT_PERCENTAGE_SEPARATOR } from "./donut-chart.constants";
import type { DonutSegment } from "./donut-segments";

export interface DonutCenterProps {
  selected: DonutSegment | null;
  label: string;
  sublabel: string;
  formatPercentage: (value: number) => string;
}

function selectedSubtitle(selected: DonutSegment, formatPercentage: (value: number) => string): string {
  const percentage = formatPercentage(selected.percentage);
  return selected.sublabel
    ? `${selected.sublabel}${DONUT_PERCENTAGE_SEPARATOR}${percentage}`
    : percentage;
}

export function DonutCenter({ selected, label, sublabel, formatPercentage }: DonutCenterProps) {
  const title = selected ? selected.label : label;
  const subtitle = selected ? selectedSubtitle(selected, formatPercentage) : sublabel;

  return (
    <div
      key={selected?.id ?? "default"}
      className="pointer-events-none absolute inset-0 flex items-center justify-center motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150"
    >
      <div
        className="flex w-[var(--donut-center-width)] flex-col items-center gap-0.5 text-center"
        style={{ "--donut-center-width": `${DONUT_CENTER_MAX_WIDTH}px` }}
      >
        <Text as="span" size="medium" weight="semibold">
          {title}
        </Text>
        <Text as="span" size="small" variant="secondary">
          {subtitle}
        </Text>
      </div>
    </div>
  );
}
