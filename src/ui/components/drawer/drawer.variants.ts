import { cva } from "class-variance-authority";
import {
  DRAWER_BACKDROP,
  DRAWER_PLACEMENT,
  DRAWER_SIZE,
  type DrawerBackdrop,
  type DrawerPlacement,
  type DrawerSize,
} from "./drawer.constants";

export const drawerOverlayVariants = cva("fixed inset-0 z-50", {
  variants: {
    backdrop: {
      [DRAWER_BACKDROP.DIMMED]:
        "bg-black/50 transition-opacity duration-300 data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-200",
      [DRAWER_BACKDROP.CLEAR]: "",
    } satisfies Record<DrawerBackdrop, string>,
  },
  defaultVariants: {
    backdrop: DRAWER_BACKDROP.DIMMED,
  },
});

export const drawerContentVariants = cva(
  "fixed right-0 bottom-0 z-50 flex w-full flex-col overflow-y-auto border-l border-border-primary bg-background-primary shadow-xl max-sm:border-0 outline-none transition-transform duration-300 ease-out data-starting-style:translate-x-full data-ending-style:translate-x-full data-ending-style:duration-200",
  {
    variants: {
      size: {
        [DRAWER_SIZE.MEDIUM]: "max-w-lg",
        [DRAWER_SIZE.LARGE]: "max-w-xl",
      } satisfies Record<DrawerSize, string>,
      placement: {
        [DRAWER_PLACEMENT.SCREEN]: "top-0",
        [DRAWER_PLACEMENT.BELOW_HEADER]: "top-15 border-t",
      } satisfies Record<DrawerPlacement, string>,
    },
    defaultVariants: {
      size: DRAWER_SIZE.MEDIUM,
      placement: DRAWER_PLACEMENT.SCREEN,
    },
  },
);
