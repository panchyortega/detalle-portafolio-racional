import { useMemo, useRef, useState, type PointerEvent } from "react";
import type { ChartRenderContext, ChartValue } from "@tanstack/charts";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";
import {
  indexFromX,
  rangePerformance,
  type RangeGeometry,
  type RangePerformanceOptions,
} from "@/modules/charts/utils/range-performance";

interface ChartGeometry extends RangeGeometry {
  svg: SVGSVGElement;
  mapX: (timestamp: number) => number;
}

type RangeIndices = readonly [number, number];

function ordered(a: number, b: number): RangeIndices {
  return [Math.min(a, b), Math.max(a, b)];
}

function domainOf(domain: readonly ChartValue[]): [number, number] {
  const values = domain.map((value) => (value instanceof Date ? value.getTime() : Number(value)));
  return [values[0] ?? 0, values[values.length - 1] ?? 0];
}

export function useChartRange(
  data: readonly LineChartDatum[],
  { excludeContributions, fullRange }: RangePerformanceOptions,
) {
  const timestamps = useMemo(() => data.map((point) => point.timestamp), [data]);
  const geometry = useRef<ChartGeometry | null>(null);
  const touches = useRef(new Map<number, number>());
  const anchor = useRef<number | null>(null);
  const [indices, setIndices] = useState<RangeIndices | null>(null);

  const onRender = (context: ChartRenderContext<LineChartDatum, number, number>) => {
    const { scene, svg } = context;
    const scale = scene.scales.x;
    if (!scale) return;
    const [domainMin, domainMax] = domainOf(scale.domain);
    geometry.current = {
      svg,
      width: scene.width,
      leftPadding: scene.chart.x,
      rightPadding: scene.width - scene.chart.x - scene.chart.width,
      domainMin,
      domainMax,
      mapX: (timestamp) => scale.map(timestamp),
    };
  };

  const indexAt = (event: PointerEvent): number => {
    const current = geometry.current;
    if (!current) return -1;
    const x = event.clientX - current.svg.getBoundingClientRect().left;
    return indexFromX(x, timestamps, current);
  };

  const setFromTouches = () => {
    const [a, b] = [...touches.current.keys()];
    setIndices(ordered(a, b));
  };

  const release = (event: PointerEvent) => {
    if (event.pointerType === "touch") {
      touches.current.delete(event.pointerId);
      if (touches.current.size < 2) setIndices(null);
      return;
    }
    anchor.current = null;
    setIndices(null);
  };

  const handlers = {
    onPointerDown: (event: PointerEvent) => {
      const index = indexAt(event);
      if (index < 0) return;
      if (event.pointerType === "touch") {
        touches.current.set(event.pointerId, index);
        if (touches.current.size >= 2) setFromTouches();
        return;
      }
      if (event.button !== 0) return;
      anchor.current = index;
      setIndices(null);
    },
    onPointerMove: (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        if (!touches.current.has(event.pointerId)) return;
        touches.current.set(event.pointerId, indexAt(event));
        if (touches.current.size >= 2) setFromTouches();
        return;
      }
      if (anchor.current === null) return;
      const index = indexAt(event);
      if (index >= 0) setIndices(ordered(anchor.current, index));
    },
    onPointerUp: release,
    onPointerCancel: release,
    onPointerLeave: release,
  };

  const performance = useMemo(
    () =>
      indices
        ? rangePerformance(data, indices[0], indices[1], { excludeContributions, fullRange })
        : null,
    [data, indices, excludeContributions, fullRange],
  );
  const range = useMemo(
    () => (performance ? { start: performance.from, end: performance.to } : null),
    [performance],
  );

  return {
    performance,
    range,
    onRender,
    handlers,
    xOf: (timestamp: number) => geometry.current?.mapX(timestamp) ?? 0,
    width: () => geometry.current?.width ?? 0,
  };
}
