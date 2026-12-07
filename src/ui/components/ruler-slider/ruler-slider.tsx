import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { RULER } from "./ruler-slider.constants";

export interface RulerSliderProps {
  value: number;
  max: number;
  min?: number;
  onValueChange: (value: number) => void;
  "aria-label": string;
  "aria-valuetext"?: string;
}

interface DragStart {
  x: number;
  value: number;
}

function snap(raw: number, min: number, max: number): number {
  const clamped = Math.min(max, Math.max(min, raw));
  return Math.round(Math.round(clamped / RULER.STEP) * RULER.STEP * 10) / 10;
}

function keyDelta(event: KeyboardEvent<HTMLDivElement>): number {
  const step = event.shiftKey ? RULER.COARSE_STEP : RULER.STEP;
  switch (event.key) {
    case "ArrowRight":
    case "ArrowUp":
      return step;
    case "ArrowLeft":
    case "ArrowDown":
      return -step;
    case "PageUp":
      return RULER.PAGE_STEP;
    case "PageDown":
      return -RULER.PAGE_STEP;
    default:
      return 0;
  }
}

export function RulerSlider({
  value,
  max,
  min = 0,
  onValueChange,
  "aria-label": ariaLabel,
  "aria-valuetext": ariaValueText,
}: RulerSliderProps) {
  const drag = useRef<DragStart | null>(null);
  const ticks = Array.from({ length: Math.floor(max) + 1 }, (unused, tick) => tick);

  const change = (next: number) => {
    const snapped = snap(next, min, max);
    if (snapped !== value) onValueChange(snapped);
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={ariaValueText}
      className="relative h-16 w-full cursor-grab touch-none select-none overflow-hidden rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus active:cursor-grabbing"
      onPointerDown={(event: PointerEvent<HTMLDivElement>) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { x: event.clientX, value };
      }}
      onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
        if (!drag.current) return;
        change(drag.current.value - (event.clientX - drag.current.x) / RULER.TICK_SPACING);
      }}
      onPointerUp={() => {
        drag.current = null;
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
      onKeyDown={(event) => {
        if (event.key === "Home") return change(min);
        if (event.key === "End") return change(max);
        const delta = keyDelta(event);
        if (delta === 0) return;
        event.preventDefault();
        change(value + delta);
      }}
    >
      <div
        className="absolute inset-y-0 left-1/2 translate-x-(--ruler-offset)"
        style={{ "--ruler-offset": `${-value * RULER.TICK_SPACING}px` }}
      >
        {ticks.map((tick) => (
          <span
            key={tick}
            className={
              tick % RULER.MAJOR_EVERY === 0
                ? "absolute top-1/2 left-(--tick-left) -ml-px h-7 w-0.5 -translate-y-1/2 rounded-full bg-content-primary"
                : "absolute top-1/2 left-(--tick-left) -ml-px h-3.5 w-0.5 -translate-y-1/2 rounded-full bg-content-secondary"
            }
            style={{ "--tick-left": `${tick * RULER.TICK_SPACING}px` }}
          />
        ))}
      </div>
      <span className="pointer-events-none absolute top-1/2 left-1/2 h-9 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-content-positive" />
    </div>
  );
}
