import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from "react";

export const SIDEBAR_STATE = {
  EXPANDED: "expanded",
  COLLAPSED: "collapsed",
} as const;

export type SidebarState = (typeof SIDEBAR_STATE)[keyof typeof SIDEBAR_STATE];

export interface SidebarContextValue {
  state: SidebarState;
  open: boolean;
  setOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
}

export const SidebarContext = createContext<SidebarContextValue | null>(null);

export function useSidebar(): SidebarContextValue {
  const context = useContext(SidebarContext);
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
  return context;
}

export function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  children,
}: {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [openMobile, setOpenMobile] = useState(false);
  const open = openProp ?? internalOpen;

  const setOpen = useCallback(
    (value: boolean) => (onOpenChange ? onOpenChange(value) : setInternalOpen(value)),
    [onOpenChange],
  );
  const toggleSidebar = useCallback(() => setOpen(!open), [open, setOpen]);

  const value = useMemo<SidebarContextValue>(
    () => ({
      state: open ? SIDEBAR_STATE.EXPANDED : SIDEBAR_STATE.COLLAPSED,
      open,
      setOpen,
      toggleSidebar,
      openMobile,
      setOpenMobile,
    }),
    [open, setOpen, toggleSidebar, openMobile],
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}
