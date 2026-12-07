export const TOOLTIP_STATE = {
  ENABLED: "enabled",
  DISABLED: "disabled",
} as const;

export type TooltipState = (typeof TOOLTIP_STATE)[keyof typeof TOOLTIP_STATE];
