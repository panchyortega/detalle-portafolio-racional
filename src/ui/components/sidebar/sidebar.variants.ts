import { cva } from "class-variance-authority";
import {
  SIDEBAR_VARIANT,
  type SidebarVariant,
} from "./sidebar.constants";

export const sidebarVariants = cva(
  "group/sidebar flex shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground w-(--sidebar-width) data-[collapsible=icon]:w-(--sidebar-width-icon) transition-[width] duration-300 ease-in-out",
  {
    variants: {
      variant: {
        [SIDEBAR_VARIANT.NAV]:
          "overflow-x-hidden overflow-y-auto px-5 pt-8 pb-11 max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 max-lg:w-64 max-lg:shadow-xl max-lg:transition-[translate,visibility] max-lg:data-[mobile=closed]:invisible max-lg:data-[mobile=closed]:-translate-x-full",
        [SIDEBAR_VARIANT.PANEL]:
          "min-h-0 overflow-hidden max-lg:w-full max-lg:border-r-0 max-lg:data-[selected=true]:hidden",
      } satisfies Record<SidebarVariant, string>,
    },
    defaultVariants: {
      variant: SIDEBAR_VARIANT.NAV,
    },
  },
);

export const sidebarMenuButtonClass =
  "flex items-center gap-2 text-content-tertiary transition-colors hover:text-content-primary data-[status=active]:text-content-primary [&>span:last-child]:truncate group-data-[collapsible=icon]/sidebar:[&>span:last-child]:sr-only";
