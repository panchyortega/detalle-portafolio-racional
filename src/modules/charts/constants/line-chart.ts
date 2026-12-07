export const LINE_CHART_HEIGHT_PX = 240;

export const CHART_MARGIN_PX = 8;

export const X_AXIS_TICKS = { size: 0, padding: 4 } as const;

export const X_AXIS_LABEL_SIZE = 11;

export const X_AXIS_MARGIN_PX = CHART_MARGIN_PX + X_AXIS_TICKS.padding + X_AXIS_LABEL_SIZE;

export const FLAT_AXIS_PADDING = { ratio: 0.05, min: 1 } as const;

export const CONTRIBUTIONS_STROKE = {
  color: "var(--color-content-tertiary)",
  opacity: 0.7,
  width: 1,
  dash: "4 4",
} as const;

export const VALUE_STROKE_WIDTH = 1.5;

export const INACTIVE_PHASE_OPACITY = 0.35;

export const AREA_GRADIENT_STOPS = [
  { offset: 0, opacity: 0 },
  { offset: 0.35, opacity: 0.05 },
  { offset: 0.7, opacity: 0.16 },
  { offset: 1, opacity: 0.35 },
] as const;

export const RANGE_STYLE = {
  fillOpacity: 0.12,
  strokeOpacity: 0.5,
  dash: "4 4",
} as const;

export const BAND_STYLE = {
  fillOpacity: 0.14,
} as const;

export const LEAD_IN_STROKE = {
  color: "var(--color-content-tertiary)",
  opacity: 0.55,
  width: 1.25,
} as const;

export const BASELINE_STROKE = {
  color: "var(--color-content-tertiary)",
  dash: "4 6",
  opacity: 0.6,
} as const;

export const REFERENCE_LINE_STROKE = {
  color: "var(--color-content-secondary)",
  width: 1,
  labelSize: 11,
  labelOffsetY: -8,
} as const;

export const FOCUS_MARKER = {
  radius: 4,
  fill: "var(--color-background-primary)",
  strokeWidth: 1.5,
} as const;

export const CROSSHAIR_STROKE = {
  color: "var(--color-content-tertiary)",
  opacity: 0.5,
  width: 1,
} as const;

export const CHART_SURFACE_CLASS = [
  "[&_svg]:outline-none [&_[tabindex]]:outline-none",
  "[--ts-chart-tooltip-background:var(--color-background-primary)]",
  "[--ts-chart-tooltip-color:var(--color-content-primary)]",
  "[--ts-chart-tooltip-border:1px_solid_var(--color-border-primary)]",
  "[--ts-chart-tooltip-border-radius:12px]",
  "[--ts-chart-tooltip-padding:8px_12px]",
  "[--ts-chart-tooltip-shadow:0_8px_24px_rgb(0_0_0/0.12)]",
  "[--ts-chart-tooltip-font:inherit]",
].join(" ");

export const CHART_TOOLTIP_COPY = {
  value: "Inversiones",
  contributions: "Depósitos netos",
  previousClose: "Cierre anterior",
  baseline: "Cierre anterior",
  gain: "Ganancia",
  expected: "Esperado",
  optimistic: "Optimista",
  pessimistic: "Pesimista",
} as const;

export const CHART_TOOLTIP_OFFSET_PX = 12;

export const RANGE_OVERLAY_HALF_WIDTH_PX = 90;

export const TOOLTIP_PLACEMENT = {
  anchor: "pointer",
  placement: ["right", "left"],
  offset: CHART_TOOLTIP_OFFSET_PX,
  motion: false,
} as const;
