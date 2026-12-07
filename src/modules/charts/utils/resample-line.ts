import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";

const SAMPLES = 400;

const sign = (value: number) => (value < 0 ? -1 : 1);

function monotoneTangents(xs: number[], ys: number[]): number[] {
  const n = xs.length;
  const tangents = new Array<number>(n).fill(0);
  for (let i = 1; i < n - 1; i += 1) {
    const h0 = xs[i]! - xs[i - 1]!;
    const h1 = xs[i + 1]! - xs[i]!;
    const s0 = (ys[i]! - ys[i - 1]!) / h0;
    const s1 = (ys[i + 1]! - ys[i]!) / h1;
    const p = (s0 * h1 + s1 * h0) / (h0 + h1);
    tangents[i] = (sign(s0) + sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0;
  }
  const edge = (from: number, to: number, neighbor: number) =>
    (3 * (ys[to]! - ys[from]!) / (xs[to]! - xs[from]!) - neighbor) / 2;
  tangents[0] = n > 2 ? edge(0, 1, tangents[1]!) : (ys[1]! - ys[0]!) / (xs[1]! - xs[0]!);
  tangents[n - 1] = n > 2 ? edge(n - 2, n - 1, tangents[n - 2]!) : tangents[0]!;
  return tangents;
}

export function resampleLine(
  points: readonly LineChartDatum[],
  field: "value" | "contributions",
): LineChartDatum[] {
  const distinct = points.filter(
    (point, index) =>
      point[field] != null && (index === 0 || point.timestamp > points[index - 1]!.timestamp),
  );
  if (distinct.length < 2) return distinct;

  const xs = distinct.map((point) => point.timestamp);
  const ys = distinct.map((point) => point[field] ?? 0);
  const tangents = monotoneTangents(xs, ys);
  const span = xs[xs.length - 1]! - xs[0]!;
  let segment = 0;

  return Array.from({ length: SAMPLES }, (_, index) => {
    const timestamp = xs[0]! + (span * index) / (SAMPLES - 1);
    while (segment < xs.length - 2 && timestamp > xs[segment + 1]!) segment += 1;
    const h = xs[segment + 1]! - xs[segment]!;
    const t = (timestamp - xs[segment]!) / h;
    const sampled =
      (2 * t ** 3 - 3 * t ** 2 + 1) * ys[segment]! +
      (t ** 3 - 2 * t ** 2 + t) * h * tangents[segment]! +
      (-2 * t ** 3 + 3 * t ** 2) * ys[segment + 1]! +
      (t ** 3 - t ** 2) * h * tangents[segment + 1]!;
    return { timestamp, value: sampled, contributions: sampled };
  });
}
