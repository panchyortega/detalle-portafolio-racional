import { type ComponentProps, type ReactElement, type ReactNode, useMemo } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { IconButton } from "../icon-button/icon-button";
import { Tooltip } from "../tooltip/tooltip";
import { TOOLTIP_STATE } from "../tooltip/tooltip.constants";
import {
  SIDEBAR_COLLAPSIBLE,
  SIDEBAR_VARIANT,
  SIDEBAR_PANEL_WIDTH,
  SIDEBAR_WIDTH,
  SIDEBAR_WIDTH_ICON,
  type SidebarCollapsible,
  type SidebarVariant,
} from "./sidebar.constants";
import { SIDEBAR_STATE, SidebarContext, useSidebar } from "./sidebar-context";
import { sidebarMenuButtonClass, sidebarVariants } from "./sidebar.variants";

const SIDEBAR_COPY = {
  collapse: "Contraer menú",
  expand: "Expandir menú",
} as const;

interface SidebarRootProps extends Omit<ComponentProps<"aside">, "className" | "style"> {
  collapsible?: SidebarCollapsible;
  variant?: SidebarVariant;
  width?: string;
}

function SidebarRoot({
  collapsible = SIDEBAR_COLLAPSIBLE.ICON,
  variant = SIDEBAR_VARIANT.NAV,
  width = variant === SIDEBAR_VARIANT.PANEL ? SIDEBAR_PANEL_WIDTH : SIDEBAR_WIDTH,
  ...props
}: SidebarRootProps) {
  const context = useSidebar();
  const collapsed =
    collapsible === SIDEBAR_COLLAPSIBLE.ICON && !context.open && !context.openMobile;
  const mobileState = context.openMobile ? "open" : "closed";
  const value = useMemo(
    () => ({
      ...context,
      open: !collapsed,
      state: collapsed ? SIDEBAR_STATE.COLLAPSED : SIDEBAR_STATE.EXPANDED,
    }),
    [context, collapsed],
  );

  return (
    <SidebarContext.Provider value={value}>
      {variant === SIDEBAR_VARIANT.NAV ? (
        <div
          aria-hidden
          data-mobile={mobileState}
          className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 data-[mobile=closed]:pointer-events-none data-[mobile=closed]:opacity-0 lg:hidden"
          onClick={() => context.setOpenMobile(false)}
        />
      ) : null}
      <aside
        data-slot="sidebar"
        data-state={value.state}
        data-collapsible={collapsed ? collapsible : ""}
        data-mobile={mobileState}
        className={sidebarVariants({ variant })}
        style={{ "--sidebar-width": width, "--sidebar-width-icon": SIDEBAR_WIDTH_ICON }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) {
            context.setOpenMobile(false);
          }
        }}
        {...props}
      />
    </SidebarContext.Provider>
  );
}

function Trigger() {
  const { open, toggleSidebar, openMobile, setOpenMobile } = useSidebar();

  return (
    <>
      <span className="flex max-lg:hidden">
        <IconButton
          data-slot="sidebar-trigger"
          icon={open ? "panelLeftClose" : "panelLeftOpen"}
          iconSize="sm"
          size="sm"
          aria-label={open ? SIDEBAR_COPY.collapse : SIDEBAR_COPY.expand}
          aria-expanded={open}
          onClick={toggleSidebar}
        />
      </span>
      <span className="flex lg:hidden">
        <IconButton
          icon="panelLeftOpen"
          iconSize="sm"
          size="sm"
          aria-label={SIDEBAR_COPY.expand}
          aria-expanded={openMobile}
          onClick={() => setOpenMobile(true)}
        />
      </span>
    </>
  );
}

function Content(props: Omit<ComponentProps<"div">, "className">) {
  return <div data-slot="sidebar-content" className="min-h-0 flex-1 overflow-y-auto" {...props} />;
}

function Menu(props: Omit<ComponentProps<"ul">, "className">) {
  return <ul data-slot="sidebar-menu" className="flex min-w-0 flex-col gap-8" {...props} />;
}

function MenuItem(props: Omit<ComponentProps<"li">, "className">) {
  return <li data-slot="sidebar-menu-item" {...props} />;
}

function MenuButton({
  render,
  tooltip,
  children,
}: {
  render: ReactElement;
  tooltip: ReactNode;
  children: ReactNode;
}) {
  const { state } = useSidebar();
  const button = useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">({ className: sidebarMenuButtonClass, children }, {}),
    state: { slot: "sidebar-menu-button" },
  });

  return (
    <Tooltip content={tooltip} side="right" sideOffset={12} state={state === SIDEBAR_STATE.COLLAPSED ? TOOLTIP_STATE.ENABLED : TOOLTIP_STATE.DISABLED}>
      {button}
    </Tooltip>
  );
}

export const Sidebar = Object.assign(SidebarRoot, {
  Trigger,
  Content,
  Menu,
  MenuItem,
  MenuButton,
});
