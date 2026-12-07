import type { ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { DRAWER_BACKDROP } from "./drawer.constants";
import { drawerContentVariants, drawerOverlayVariants } from "./drawer.variants";

export interface DrawerProps
  extends Omit<DialogPrimitive.Root.Props, "children" | "className">,
    VariantProps<typeof drawerContentVariants>,
    VariantProps<typeof drawerOverlayVariants> {
  title: string;
  children: ReactNode;
}

export function Drawer({ title, children, size, placement, backdrop, ...props }: DrawerProps) {
  const clear = backdrop === DRAWER_BACKDROP.CLEAR;

  return (
    <DialogPrimitive.Root modal={!clear} {...props}>
      <DialogPrimitive.Portal>
        {clear ? null : <DialogPrimitive.Backdrop className={drawerOverlayVariants({ backdrop })} />}
        <DialogPrimitive.Popup className={drawerContentVariants({ size, placement })}>
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          {children}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
