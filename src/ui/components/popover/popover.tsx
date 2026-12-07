import { useRef, type ReactElement, type ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { useRender } from "@base-ui/react/use-render";
import { popoverContentVariants } from "./popover.variants";

const HOVER_OPEN_DELAY_MS = 80;
const HOVER_CLOSE_DELAY_MS = 200;

export interface PopoverProps
  extends Omit<PopoverPrimitive.Root.Props, "children" | "className"> {
  anchor: ReactElement;
  children: ReactNode;
  align?: "start" | "center" | "end";
  width?: VariantProps<typeof popoverContentVariants>["width"];
  surface?: VariantProps<typeof popoverContentVariants>["surface"];
  openOn?: "click" | "hover";
}

export function Popover({
  anchor,
  children,
  align = "start",
  width,
  surface,
  openOn = "click",
  ...props
}: PopoverProps) {
  const anchorRef = useRef<HTMLElement>(null);
  const anchorElement = useRender({ render: anchor, ref: anchorRef });
  const hover = openOn === "hover";

  return (
    <PopoverPrimitive.Root {...props}>
      {hover ? (
        <PopoverPrimitive.Trigger
          render={anchor}
          openOnHover
          delay={HOVER_OPEN_DELAY_MS}
          closeDelay={HOVER_CLOSE_DELAY_MS}
        />
      ) : (
        anchorElement
      )}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          anchor={hover ? undefined : anchorRef}
          align={align}
          sideOffset={8}
          className="isolate z-50"
        >
          <PopoverPrimitive.Popup
            initialFocus={false}
            finalFocus={false}
            className={popoverContentVariants({ width, surface })}
          >
            {children}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
