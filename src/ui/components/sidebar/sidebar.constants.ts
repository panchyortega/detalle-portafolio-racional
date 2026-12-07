export const SIDEBAR_COLLAPSIBLE = {
  ICON: "icon",
  NONE: "none",
} as const;

export type SidebarCollapsible = (typeof SIDEBAR_COLLAPSIBLE)[keyof typeof SIDEBAR_COLLAPSIBLE];

export const SIDEBAR_VARIANT = {
  NAV: "nav",
  PANEL: "panel",
} as const;

export type SidebarVariant = (typeof SIDEBAR_VARIANT)[keyof typeof SIDEBAR_VARIANT];

export const SIDEBAR_WIDTH = "13.75rem";

export const SIDEBAR_WIDTH_ICON = "57px";

export const SIDEBAR_PANEL_WIDTH = "18.75rem";
