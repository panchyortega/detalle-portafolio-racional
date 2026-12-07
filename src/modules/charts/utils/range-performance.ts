import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";

export interface RangeGeometry {
  width: number;
  leftPadding: number;
  rightPadding: number;
  domainMin: number;
  domainMax: number;
}

export function indexFromX(
  touchX: number,
  timestamps: readonly number[],
  { width, leftPadding, rightPadding, domainMin, domainMax }: RangeGeometry,
): number {
  const pointCount = timestamps.length;
  if (pointCount === 0) return -1;
  const innerWidth = Math.max(1, width - leftPadding - rightPadding);
  const clampedX = Math.max(0, Math.min(width, touchX));
  const ratio = Math.max(0, Math.min(1, (clampedX - leftPadding) / innerWidth));
  const target = domainMin + ratio * (domainMax - domainMin);

  let left = 0;
  let right = pointCount - 1;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (timestamps[mid] < target) left = mid + 1;
    else right = mid;
  }
  if (left === 0) return 0;
  const previousDiff = Math.abs(timestamps[left - 1] - target);
  const currentDiff = Math.abs(timestamps[left] - target);
  return previousDiff < currentDiff ? left - 1 : left;
}

export interface FullRangePerformance {
  amount: number;
  percentage: number;
}

export interface RangePerformanceOptions {
  excludeContributions: boolean;
  fullRange?: FullRangePerformance;
}

export interface RangePerformance {
  from: LineChartDatum;
  to: LineChartDatum;
  delta: number;
  percent: number;
  isPositive: boolean;
}

function contributionsOf(point: LineChartDatum): number {
  return point.contributions ?? 0;
}

function chainLinkedPercent(points: readonly LineChartDatum[], from: number, to: number): number {
  let index = 1;
  for (let i = from + 1; i <= to; i++) {
    const v0 = points[i - 1].value;
    const v1 = points[i].value;
    const flow = contributionsOf(points[i]) - contributionsOf(points[i - 1]);
    if (v0 <= 0) continue;
    const flowWeightZero = v1 === 0 || v0 + flow === 0 || flow < 0;
    const r = flowWeightZero ? (v1 - flow) / v0 - 1 : (v1 - v0 - flow) / (v0 + flow);
    index *= 1 + r;
  }
  return (index - 1) * 100;
}

export function rangePerformance(
  points: readonly LineChartDatum[],
  idxA: number,
  idxB: number,
  { excludeContributions, fullRange }: RangePerformanceOptions,
): RangePerformance | null {
  if (idxA < 0 || idxB < 0 || idxA >= points.length || idxB >= points.length) return null;
  const from = points[idxA];
  const to = points[idxB];

  if (fullRange && idxA === 0 && idxB === points.length - 1) {
    return {
      from,
      to,
      delta: fullRange.amount,
      percent: fullRange.percentage,
      isPositive: fullRange.percentage >= 0,
    };
  }

  const netFlows = excludeContributions ? contributionsOf(to) - contributionsOf(from) : 0;
  const delta = to.value - from.value - netFlows;
  let percent = 0;
  if (excludeContributions) percent = chainLinkedPercent(points, idxA, idxB);
  else if (from.value !== 0) percent = (delta / from.value) * 100;

  return { from, to, delta, percent, isPositive: percent >= 0 };
}
