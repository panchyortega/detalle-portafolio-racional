import { useId } from "react";

export interface SparklineProps {
  data: number[];
  trend: "positive" | "negative" | "investments";
  width?: number;
  height?: number;
}

const STROKE_PADDING = 2;

const SPARKLINE_COLOR = {
  positive: "var(--color-content-positive)",
  negative: "var(--color-content-negative)",
  investments: "var(--chart-investments)",
} as const;

export function Sparkline({
  data,
  trend,
  width = 80,
  height = 28,
}: SparklineProps) {
  const rawId = useId();
  const gradientId = `sparkline-${rawId.replace(/:/g, "")}`;

  if (data.length < 2) {
    return <div className="w-[var(--spark-w)] h-[var(--spark-h)]" style={{ "--spark-w": `${width}px`, "--spark-h": `${height}px` }} />;
  }

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const innerHeight = height - STROKE_PADDING * 2;
  const stepX = width / (data.length - 1);

  const points = data.map((value, index) => {
    const x = index * stepX;
    const y = STROKE_PADDING + (1 - (value - min) / range) * innerHeight;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });

  const line = points.map((point, index) => `${index === 0 ? "M" : "L"}${point}`).join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;
  const color = SPARKLINE_COLOR[trend];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
