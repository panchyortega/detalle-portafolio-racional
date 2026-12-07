import type { ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Heading } from "../heading/heading";
import { IconButton } from "../icon-button/icon-button";
import { modalContentVariants, modalOverlayVariants } from "./modal.variants";

export interface ModalProps
  extends Omit<DialogPrimitive.Root.Props, "children" | "className">,
    VariantProps<typeof modalContentVariants> {
  title: string;
  titleAdornment?: ReactNode;
  heading?: "visible" | "hidden";
  initialFocus?: DialogPrimitive.Popup.Props["initialFocus"];
  closeLabel?: string;
  closeId?: string;
  children: ReactNode;
}

export function Modal({
  title,
  titleAdornment,
  heading = "visible",
  initialFocus,
  closeLabel,
  closeId,
  children,
  size,
  surface,
  ...props
}: ModalProps) {
  return (
    <DialogPrimitive.Root {...props}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop forceRender className={modalOverlayVariants()} />
        <DialogPrimitive.Popup className={modalContentVariants({ size, surface })} initialFocus={initialFocus}>
          <div
            className={
              heading === "visible"
                ? "flex items-center justify-between gap-4 px-6 pt-6"
                : "flex items-center justify-end gap-4 px-6 pt-6"
            }
          >
            {heading === "visible" ? (
              <div className="flex min-w-0 items-center gap-2">
                <DialogPrimitive.Title render={<Heading as="h2" size="small" />}>{title}</DialogPrimitive.Title>
                {titleAdornment}
              </div>
            ) : (
              <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
            )}
            {closeLabel ? (
              <DialogPrimitive.Close
                render={
                  <IconButton
                    id={closeId}
                    icon="close"
                    iconSize="sm"
                    variant="soft"
                    size="sm"
                    aria-label={closeLabel}
                  />
                }
              />
            ) : null}
          </div>
          {children}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
