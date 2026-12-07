import { FLAT_AXIS_PADDING } from "@/modules/charts/constants/line-chart";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";
import { niceScale, type NiceScale } from "@/modules/charts/utils/nice-scale";

export interface LineChartScaleInput {
  points: readonly LineChartDatum[];
  leadIn?: readonly LineChartDatum[];
  contributions: "shown" | "dashed" | "hidden";
  baseline?: number;
  referenceValue?: number;
}

export function lineChartScale({
  points,
  leadIn = [],
  contributions,
  baseline,
  referenceValue,
}: LineChartScaleInput): NiceScale | undefined {
  const values = [
    ...[...points, ...leadIn].flatMap((point) => [point.value, point.lower, point.upper]),
    ...(contributions === "hidden" ? [] : points.map((point) => point.contributions)),
    baseline,
    referenceValue,
  ].filter((value): value is number => value != null);
  if (values.length === 0) return undefined;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const flatPadding =
    min === max ? Math.max(FLAT_AXIS_PADDING.min, Math.abs(max) * FLAT_AXIS_PADDING.ratio) : 0;
  return niceScale(min >= 0 ? Math.max(0, min - flatPadding) : min - flatPadding, max + flatPadding);
}
