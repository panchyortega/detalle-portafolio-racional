export const DRAWER_BACKDROP = {
  DIMMED: "dimmed",
  CLEAR: "clear",
} as const;

export const DRAWER_SIZE = {
  MEDIUM: "medium",
  LARGE: "large",
} as const;

export const DRAWER_PLACEMENT = {
  SCREEN: "screen",
  BELOW_HEADER: "belowHeader",
} as const;

export type DrawerBackdrop = (typeof DRAWER_BACKDROP)[keyof typeof DRAWER_BACKDROP];
export type DrawerSize = (typeof DRAWER_SIZE)[keyof typeof DRAWER_SIZE];
export type DrawerPlacement = (typeof DRAWER_PLACEMENT)[keyof typeof DRAWER_PLACEMENT];
