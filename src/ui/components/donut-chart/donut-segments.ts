import { DONUT_SEGMENT_TONE, DONUT_SHADE_PERCENT } from "./donut-chart.constants";

export type DonutSegmentTone = (typeof DONUT_SEGMENT_TONE)[keyof typeof DONUT_SEGMENT_TONE];

const FULL_CIRCLE = 360;
const QUARTER_TURN = 90;
const HALF_CIRCLE = 180;

export interface DonutSegment {
  id: string;
  label: string;
  sublabel: string;
  percentage: number;
  tone?: DonutSegmentTone;
}

export interface DonutArc extends DonutSegment {
  startAngle: number;
  endAngle: number;
  path: string;
  shade: number;
}

function polarToCartesian(cx: number, cy: number, radius: number, angle: number) {
  const radians = ((angle - QUARTER_TURN) * Math.PI) / HALF_CIRCLE;
  return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) };
}

export function arcPath(cx: number, cy: number, radius: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArc = endAngle - startAngle <= HALF_CIRCLE ? "0" : "1";
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

function normalizedDegrees(segments: DonutSegment[], gap: number): number[] {
  const total = segments.reduce((sum, segment) => sum + segment.percentage, 0);
  if (total <= 0) return [];
  const available = FULL_CIRCLE - gap * segments.length;
  return segments.map((segment) => (segment.percentage / total) * available);
}

function isDimmed(segment: DonutSegment): boolean {
  return segment.tone === DONUT_SEGMENT_TONE.DIMMED;
}

function largestFirst(segments: DonutSegment[]): DonutSegment[] {
  return [...segments].sort(
    (a, b) => Number(isDimmed(a)) - Number(isDimmed(b)) || b.percentage - a.percentage,
  );
}

function shadePercent(rank: number, count: number): number {
  const { LIGHTEST, DARKEST } = DONUT_SHADE_PERCENT;
  return count > 1 ? LIGHTEST - ((LIGHTEST - DARKEST) * rank) / (count - 1) : LIGHTEST;
}

export function donutArcs(
  segments: DonutSegment[],
  gapPx: number,
  cx: number,
  cy: number,
  radius: number,
): DonutArc[] {
  const ordered = largestFirst(segments);
  const gap = (gapPx / radius) * (HALF_CIRCLE / Math.PI);
  const degrees = normalizedDegrees(ordered, gap);
  const shadedCount = ordered.filter((segment) => !isDimmed(segment)).length;
  let cursor = 0;
  return ordered.map((segment, index) => {
    const startAngle = cursor;
    const endAngle = cursor + (degrees[index] ?? 0);
    cursor = endAngle + gap;
    return {
      ...segment,
      startAngle,
      endAngle,
      path: arcPath(cx, cy, radius, startAngle, endAngle),
      shade: shadePercent(index, shadedCount),
    };
  });
}
