import { useMemo } from "react";
import {
  createLineChartDefinition,
  xAxisOf,
  type LineChartInput,
} from "@/modules/charts/utils/line-chart-definition";
import { lineChartScale } from "@/modules/charts/utils/line-chart-scale";
import type { NiceScale } from "@/modules/charts/utils/nice-scale";

export interface LineChartDefinitionInput extends Omit<LineChartInput, "yDomain"> {
  scale?: NiceScale;
}

export function useLineChartDefinition({
  points,
  leadIn,
  lineColor,
  contributions,
  contributionsLabel,
  baseline,
  scale,
  referenceLine,
  activePhase,
  range,
  tooltip,
  valueLabel,
  formatValue,
  formatDate,
  area,
}: LineChartDefinitionInput) {
  return useMemo(() => {
    const yScale =
      scale ??
      lineChartScale({
        points,
        leadIn: leadIn?.points,
        contributions,
        baseline,
        referenceValue: referenceLine?.value,
      });
    const definition = createLineChartDefinition({
      points,
      leadIn,
      lineColor,
      contributions,
      contributionsLabel,
      baseline,
      yDomain: yScale?.domain,
      referenceLine,
      activePhase,
      range,
      tooltip,
      valueLabel,
      formatValue,
      formatDate,
      area,
    });
    return { definition, scale: yScale, xAxis: xAxisOf(points) };
  }, [
    points,
    leadIn,
    lineColor,
    contributions,
    contributionsLabel,
    baseline,
    scale,
    referenceLine,
    activePhase,
    range,
    tooltip,
    valueLabel,
    formatValue,
    formatDate,
    area,
  ]);
}
