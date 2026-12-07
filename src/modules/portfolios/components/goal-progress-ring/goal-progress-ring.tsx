import type { ReactNode } from "react";

const LARGE_RING_THRESHOLD_PX = 60;
const RING_STROKE = { large: 4, small: 2 } as const;
const RING_GAP = { large: 4, small: 2 } as const;

export interface GoalProgressRingProps {
  size: number;
  progressPercent: number | null;
  children: ReactNode;
}

export function GoalProgressRing({ size, progressPercent, children }: GoalProgressRingProps) {
  const scale = size >= LARGE_RING_THRESHOLD_PX ? "large" : "small";
  const stroke = RING_STROKE[scale];
  const innerSize = size - 2 * (stroke + RING_GAP[scale]);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, (progressPercent ?? 0) / 100));

  return (
    <div
      className="relative flex size-[var(--ring-size)] shrink-0 items-center justify-center"
      style={{ "--ring-size": `${size}px`, "--ring-inner": `${innerSize}px` }}
    >
      {progressPercent === null ? null : (
        <svg
          aria-hidden
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 -rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--color-border-secondary)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--color-chart-investments)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - clamped)}
            className="transition-[stroke-dashoffset] duration-500"
          />
        </svg>
      )}
      <div className="flex size-[var(--ring-inner)] items-center justify-center overflow-hidden rounded-full">
        {children}
      </div>
    </div>
  );
}
