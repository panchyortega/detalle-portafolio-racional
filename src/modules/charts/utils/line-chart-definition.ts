import {
  areaY,
  defineChart,
  dot,
  lineY,
  ruleX,
  ruleY,
  text,
  whenFocused,
  type ChartAxisTickLabelContext,
} from "@tanstack/charts";
import { crosshair } from "@tanstack/charts/crosshair";
import { decorative } from "@tanstack/charts/mark/decorative";
import { d3Curve } from "@tanstack/charts/d3/shape";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { tooltip, type ChartTooltipRow } from "@tanstack/charts/tooltip";
import { curveMonotoneX } from "d3-shape";
import {
  AREA_GRADIENT_STOPS,
  BAND_STYLE,
  BASELINE_STROKE,
  LEAD_IN_STROKE,
  CHART_MARGIN_PX,
  CHART_TOOLTIP_COPY,
  CONTRIBUTIONS_STROKE,
  CROSSHAIR_STROKE,
  FOCUS_MARKER,
  REFERENCE_LINE_STROKE,
  INACTIVE_PHASE_OPACITY,
  RANGE_STYLE,
  TOOLTIP_PLACEMENT,
  VALUE_STROKE_WIDTH,
  X_AXIS_LABEL_SIZE,
  X_AXIS_MARGIN_PX,
  X_AXIS_TICKS,
} from "@/modules/charts/constants/line-chart";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";
import { formatYear } from "@/modules/charts/utils/formatters";
import { resampleLine } from "@/modules/charts/utils/resample-line";

export interface LineChartLeadIn {
  points: readonly LineChartDatum[];
  label: string;
}

export interface LineChartReferenceLine {
  value: number;
  label: string;
}

export interface LineChartRange {
  start: LineChartDatum;
  end: LineChartDatum;
}

export interface LineChartInput {
  points: readonly LineChartDatum[];
  leadIn?: LineChartLeadIn;
  lineColor: string;
  contributions: "shown" | "dashed" | "hidden";
  contributionsLabel?: string;
  baseline?: number;
  yDomain?: readonly [number, number];
  referenceLine?: LineChartReferenceLine;
  activePhase?: string;
  range?: LineChartRange | null;
  tooltip: "shown" | "hidden";
  valueLabel: string;
  formatValue: (value: number) => string;
  formatDate: (timestamp: number) => string;
  area?: "gradient" | "none";
}

const VALUE_MARK_ID = "value";
const LEAD_IN_MARK_ID = "lead-in";
const AREA_GRADIENT_ID = "value-area";

function focusMarker(
  points: readonly LineChartDatum[],
  field: "value" | "contributions" | "lower" | "upper",
  stroke: string,
) {
  return whenFocused(
    dot(points, {
      id: `${field}-marker`,
      x: "timestamp",
      y: field,
      key: "timestamp",
      r: FOCUS_MARKER.radius,
      fill: FOCUS_MARKER.fill,
      stroke,
      strokeWidth: FOCUS_MARKER.strokeWidth,
    }),
    { match: "x", retarget: true },
  );
}

function yearLabelAnchor({ index }: ChartAxisTickLabelContext): "start" | "end" {
  return index === 0 ? "start" : "end";
}

function phaseSegments(points: readonly LineChartDatum[]): LineChartDatum[][] {
  const segments: LineChartDatum[][] = [];
  let previous: LineChartDatum | undefined;
  for (const point of points) {
    const current = segments[segments.length - 1];
    if (current && previous?.phase === point.phase) current.push(point);
    else segments.push(previous ? [previous, point] : [point]);
    previous = point;
  }
  return segments;
}

function forwardFillContributions(points: readonly LineChartDatum[]): LineChartDatum[] {
  let last: number | null = null;
  return points.map((point) => {
    if (point.contributions != null) last = point.contributions;
    return { ...point, contributions: last };
  });
}

function scenarioBand(points: readonly LineChartDatum[]): LineChartDatum[] {
  return points.filter((point) => point.lower != null && point.upper != null);
}

export type LineChartXAxis = "years" | "none";

export function xAxisOf(points: readonly LineChartDatum[]): LineChartXAxis {
  return scenarioBand(points).length > 0 ? "years" : "none";
}

export function plotBottomMargin(xAxis: LineChartXAxis): number {
  return xAxis === "years" ? X_AXIS_MARGIN_PX : CHART_MARGIN_PX;
}

export function createLineChartDefinition({
  points,
  leadIn,
  lineColor,
  contributions,
  contributionsLabel = CHART_TOOLTIP_COPY.contributions,
  baseline,
  yDomain,
  referenceLine,
  activePhase,
  range,
  tooltip: tooltipMode,
  valueLabel,
  formatValue,
  formatDate,
  area = "none",
}: LineChartInput) {
  const curve = d3Curve(curveMonotoneX);
  const morph = activePhase === undefined;
  const segments = morph ? [points] : phaseSegments(points);
  const opacityFor = (phase: string | undefined, active: string | undefined) =>
    active === undefined || phase === active ? 1 : INACTIVE_PHASE_OPACITY;
  const showContributions = contributions !== "hidden";
  const contributionPoints = showContributions ? forwardFillContributions(points) : [];
  const baselines = baseline === undefined ? [] : [baseline];
  const referenceLines = referenceLine ? [referenceLine] : [];
  const lastTimestamp = points[points.length - 1]?.timestamp ?? 0;
  const rangePoints = range
    ? points.filter(
        (point) =>
          point.timestamp >= range.start.timestamp && point.timestamp <= range.end.timestamp,
      )
    : [];
  const leadInPoints = leadIn?.points ?? [];
  const valueFloor = yDomain?.[0] ?? 0;
  const linePoints = morph ? resampleLine(points, "value") : points;
  const areaPoints = area === "gradient" ? linePoints : [];
  const bandPoints = scenarioBand(points);
  const bandYears =
    bandPoints.length > 0
      ? [bandPoints[0].timestamp, bandPoints[bandPoints.length - 1].timestamp]
      : [];

  const base = {
    gradients: [
      {
        id: AREA_GRADIENT_ID,
        stops: AREA_GRADIENT_STOPS.map((stop) => ({ ...stop, color: lineColor })),
      },
    ],
    marks: [
      decorative(
        areaY(areaPoints, {
          x: "timestamp",
          y1: valueFloor,
          y2: "value",
          key: "timestamp",
          fill: `url(#${AREA_GRADIENT_ID})`,
          fillOpacity: 1,
          curve,
        }),
      ),
      decorative(
        areaY(bandPoints, {
          x: "timestamp",
          y1: "lower",
          y2: "upper",
          key: "timestamp",
          fill: lineColor,
          fillOpacity: BAND_STYLE.fillOpacity,
          curve,
        }),
      ),
      decorative(
        ruleY(baselines, {
          stroke: BASELINE_STROKE.color,
          strokeOpacity: BASELINE_STROKE.opacity,
          strokeDasharray: BASELINE_STROKE.dash,
        }),
      ),
      decorative(
        ruleY(referenceLines, {
          y: "value",
          stroke: REFERENCE_LINE_STROKE.color,
          strokeOpacity: 1,
          strokeWidth: REFERENCE_LINE_STROKE.width,
        }),
      ),
      decorative(
        text(referenceLines, {
          x: () => lastTimestamp,
          y: "value",
          text: "label",
          anchor: "end",
          dy: REFERENCE_LINE_STROKE.labelOffsetY,
          fontSize: REFERENCE_LINE_STROKE.labelSize,
          fill: REFERENCE_LINE_STROKE.color,
        }),
      ),
      decorative(
        areaY(rangePoints, {
          x: "timestamp",
          y1: valueFloor,
          y2: "value",
          key: "timestamp",
          fill: lineColor,
          fillOpacity: RANGE_STYLE.fillOpacity,
          curve,
        }),
      ),
      decorative(
        ruleX(range ? [range.start.timestamp, range.end.timestamp] : [], {
          stroke: lineColor,
          strokeOpacity: RANGE_STYLE.strokeOpacity,
          strokeDasharray: RANGE_STYLE.dash,
        }),
      ),
      lineY(leadInPoints, {
        id: LEAD_IN_MARK_ID,
        x: "timestamp",
        y: "value",
        key: "timestamp",
        stroke: LEAD_IN_STROKE.color,
        strokeOpacity: LEAD_IN_STROKE.opacity,
        strokeWidth: LEAD_IN_STROKE.width,
        curve,
      }),
      decorative(
        lineY(morph ? resampleLine(contributionPoints, "contributions") : contributionPoints, {
          id: "contributions",
          x: "timestamp",
          y: "contributions",
          key: "timestamp",
          stroke: CONTRIBUTIONS_STROKE.color,
          strokeOpacity: CONTRIBUTIONS_STROKE.opacity,
          strokeWidth: CONTRIBUTIONS_STROKE.width,
          strokeDasharray: contributions === "dashed" ? CONTRIBUTIONS_STROKE.dash : undefined,
          curve,
        }),
      ),
      decorative(
        lineY(morph ? resampleLine(points, "value") : [], {
          x: "timestamp",
          y: "value",
          key: "timestamp",
          stroke: lineColor,
          strokeWidth: VALUE_STROKE_WIDTH,
          curve,
        }),
      ),
      ...segments.map((segment, index) => {
        const phase = segment[segment.length - 1]?.phase;
        return lineY(segment, {
          id: `${VALUE_MARK_ID}-${index}`,
          x: "timestamp",
          y: "value",
          key: "timestamp",
          stroke: lineColor,
          strokeOpacity: morph ? 0 : opacityFor(phase, activePhase),
          strokeWidth: VALUE_STROKE_WIDTH,
          curve,
          states:
            activePhase === undefined
              ? undefined
              : [
                  {
                    when: () => true,
                    style: {
                      strokeOpacity: ({ focus }) =>
                        opacityFor(phase, focus.primary.datum.phase),
                    },
                  },
                ],
        });
      }),
      crosshair({
        x: {
          label: false,
          stroke: CROSSHAIR_STROKE.color,
          strokeOpacity: CROSSHAIR_STROKE.opacity,
          strokeWidth: CROSSHAIR_STROKE.width,
        },
        y: false,
      }),
      focusMarker(
        contributionPoints.filter((point) => point.contributions != null),
        "contributions",
        CONTRIBUTIONS_STROKE.color,
      ),
      focusMarker(bandPoints, "upper", lineColor),
      focusMarker(bandPoints, "lower", lineColor),
      focusMarker(points, "value", lineColor),
    ],
    scales: {
      x: {
        scale: scaleLinear,
        axis:
          bandYears.length > 0
            ? {
                line: false,
                ticks: { ...X_AXIS_TICKS, values: bandYears, format: formatYear },
                tickLabels: { anchor: yearLabelAnchor, fontSize: X_AXIS_LABEL_SIZE },
              }
            : false,
      },
      y: {
        scale: yDomain ? scaleLinear().domain(yDomain) : scaleLinear,
        axis: false,
      },
    },
    margin: {
      top: CHART_MARGIN_PX,
      right: CHART_MARGIN_PX,
      bottom: plotBottomMargin(xAxisOf(points)),
      left: CHART_MARGIN_PX,
    },
    focus: "nearest-x",
    focusRing: false,
    maxFocusDistance: Number.POSITIVE_INFINITY,
    svgAnimation: true,
  } as const;
  if (tooltipMode === "hidden") return defineChart({ ...base, tooltip: false });

  return defineChart({
    ...base,
    tooltip: {
      use: tooltip,
      ...TOOLTIP_PLACEMENT,
      content: (focused) => {
        const onSeries = focused.filter((candidate) => candidate.markId !== LEAD_IN_MARK_ID);
        const point = onSeries.find((candidate) => candidate.datum.value != null) ?? onSeries[0];

        if (!point) {
          return leadIn && focused.length > 0 ? { title: leadIn.label, rows: [] } : { rows: [] };
        }
        const { lower, upper } = point.datum;
        const rows: ChartTooltipRow[] = [
          { label: valueLabel, value: formatValue(point.datum.value), color: lineColor },
        ];
        if (lower != null && upper != null) {
          rows.unshift({
            label: CHART_TOOLTIP_COPY.optimistic,
            value: formatValue(upper),
            color: lineColor,
          });
          rows.push({
            label: CHART_TOOLTIP_COPY.pessimistic,
            value: formatValue(lower),
            color: lineColor,
          });
        }
        if (showContributions && point.datum.contributions != null) {
          const gain = point.datum.value - point.datum.contributions;
          rows.push({
            label: contributionsLabel,
            value: formatValue(point.datum.contributions),
            color: CONTRIBUTIONS_STROKE.color,
          });
          if (contributions !== "dashed") {
            rows.push({
              label: CHART_TOOLTIP_COPY.gain,
              value: `${gain < 0 ? "-" : "+"}${formatValue(Math.abs(gain))}`,
              color: gain < 0 ? "var(--color-content-negative)" : "var(--color-content-positive)",
            });
          }
        }
        if (baseline !== undefined) {
          rows.push({
            label: CHART_TOOLTIP_COPY.baseline,
            value: formatValue(baseline),
            color: BASELINE_STROKE.color,
          });
        }
        return { title: formatDate(point.datum.timestamp), rows };
      },
    },
  });
}
