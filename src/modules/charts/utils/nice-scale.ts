import { AXIS_MAX_DECIMALS } from "@/modules/charts/utils/formatters";

const STEP_PREFERENCE = [1, 5, 2, 2.5];
const MIN_LABELS = 3;
const MAX_LABELS = 5;
const MARGIN = 0.05;
const MIN_STEP = 10 ** -AXIS_MAX_DECIMALS;
const EPSILON = 1e-9;

export type NiceScale = { domain: [number, number]; ticks: number[] };

function ticksWithin([min, max]: readonly [number, number], step: number): number[] {
  const first = Math.ceil(min / step - EPSILON);
  const count = Math.max(0, Math.floor(max / step + EPSILON) - first + 1);
  return Array.from({ length: count }, (_, i) => Number(((first + i) * step).toFixed(AXIS_MAX_DECIMALS)));
}

function centeredTicks([min, max]: readonly [number, number]): number[] {
  const middle = Math.round((min + max) / 2 / MIN_STEP);
  return [middle - 1, middle, middle + 1].map((n) => Number((n * MIN_STEP).toFixed(AXIS_MAX_DECIMALS)));
}

export function niceScale(lo: number, hi: number): NiceScale {
  const margin = (hi - lo) * MARGIN;
  const padded: [number, number] = [lo >= 0 ? Math.max(0, lo - margin) : lo - margin, hi + margin];
  const pow = 10 ** Math.floor(Math.log10(padded[1] - padded[0] || MIN_STEP));
  const ticks =
    STEP_PREFERENCE.flatMap((mantissa) => [10, 1, 0.1].map((scale) => mantissa * scale * pow))
      .filter((step) => step >= MIN_STEP - EPSILON)
      .map((step) => ticksWithin(padded, step))
      .find((candidate) => candidate.length >= MIN_LABELS && candidate.length <= MAX_LABELS) ??
    centeredTicks(padded);
  return {
    domain: [Math.min(padded[0], ticks[0]), Math.max(padded[1], ticks[ticks.length - 1])],
    ticks,
  };
}
