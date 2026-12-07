import { useState } from "react";
import { DonutCenter } from "./donut-center";
import {
  DONUT_DEFAULT_SIZE,
  DONUT_DEFAULT_STROKE_WIDTH,
  DONUT_DIMMED_STROKE_WIDTH,
  DONUT_SEGMENT_GAP_PX,
  DONUT_SEGMENT_TONE,
} from "./donut-chart.constants";
import { donutArcVariants } from "./donut-chart.variants";
import {
  donutArcs,
  type DonutArc,
  type DonutSegment,
  type DonutSegmentTone,
} from "./donut-segments";

export interface DonutChartProps {
  segments: DonutSegment[];
  label: string;
  sublabel: string;
  formatPercentage: (value: number) => string;
  size?: number;
  strokeWidth?: number;
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
}

function isOutOfFocus(arc: DonutArc, selected: DonutArc | null): boolean {
  return selected !== null && arc.id !== selected.id;
}

function arcTone(arc: DonutArc, selected: DonutArc | null): DonutSegmentTone {
  return isOutOfFocus(arc, selected)
    ? DONUT_SEGMENT_TONE.DIMMED
    : (arc.tone ?? DONUT_SEGMENT_TONE.DEFAULT);
}

export function DonutChart({
  segments,
  label,
  sublabel,
  formatPercentage,
  size = DONUT_DEFAULT_SIZE,
  strokeWidth = DONUT_DEFAULT_STROKE_WIDTH,
  selectedId,
  onSelect,
}: DonutChartProps) {
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const isControlled = selectedId !== undefined;
  const currentId = isControlled ? selectedId : internalSelectedId;
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const arcs = donutArcs(segments, DONUT_SEGMENT_GAP_PX, center, center, radius);
  const selected = arcs.find((arc) => arc.id === (hoveredId ?? currentId)) ?? null;

  function toggle(id: string): void {
    const next = currentId === id ? null : id;
    if (!isControlled) setInternalSelectedId(next);
    onSelect?.(next);
  }

  return (
    <div
      className="relative size-[var(--donut-size)]"
      onBlur={(event) => {
        if (isControlled || event.currentTarget.contains(event.relatedTarget)) return;
        setInternalSelectedId(null);
      }}
      style={{ "--donut-size": `${size}px` }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="block"
        role="img"
        aria-label={label}
      >
        {arcs.map((arc) => (
          <path
            key={arc.id}
            d={arc.path}
            fill="none"
            strokeWidth={isOutOfFocus(arc, selected) ? DONUT_DIMMED_STROKE_WIDTH : strokeWidth}
            className={donutArcVariants({ tone: arcTone(arc, selected) })}
            style={{ "--donut-shade": `${arc.shade}%` }}
            role="button"
            tabIndex={0}
            aria-label={`${arc.label} ${formatPercentage(arc.percentage)}`}
            aria-pressed={arc.id === currentId}
            onMouseEnter={() => setHoveredId(arc.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => toggle(arc.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") toggle(arc.id);
            }}
          />
        ))}
      </svg>
      <DonutCenter
        selected={selected}
        label={label}
        sublabel={sublabel}
        formatPercentage={formatPercentage}
      />
    </div>
  );
}
