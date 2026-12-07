import { useRef, useState } from "react";
import type { ChartPoint } from "@tanstack/charts";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";

const LABEL_FALLBACK_WIDTH_PX = 80;

export function useHoverDateLabel(enabled: boolean) {
  const surface = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState<ChartPoint<LineChartDatum> | null>(null);
  const [labelWidth, setLabelWidth] = useState(LABEL_FALLBACK_WIDTH_PX);
  const width = surface.current?.clientWidth ?? 0;
  const halfLabel = labelWidth / 2;
  const left = focused ? Math.min(Math.max(focused.x, halfLabel), width - halfLabel) : 0;

  return {
    surface,
    label: enabled && focused ? { datum: focused.datum, left } : null,
    measure: (node: HTMLDivElement | null) => {
      if (node && node.offsetWidth !== labelWidth) setLabelWidth(node.offsetWidth);
    },
    track: (point: ChartPoint<LineChartDatum> | null) => {
      if (enabled) setFocused(point);
    },
  };
}
