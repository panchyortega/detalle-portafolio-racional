import type { ReactElement, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { cn } from "../../lib/cn";
import { TOOLTIP_STATE, type TooltipState } from "./tooltip.constants";
import { tooltipArrowVariants, tooltipContentVariants } from "./tooltip.variants";

export interface TooltipProps
  extends Pick<TooltipPrimitive.Positioner.Props, "side" | "align" | "sideOffset">,
    VariantProps<typeof tooltipContentVariants> {
  content: ReactNode;
  children: ReactElement;
  delay?: number;
  state?: TooltipState;
}

export function Tooltip({
  content,
  children,
  side = "bottom",
  align = "center",
  sideOffset = 6,
  delay = 0,
  state = TOOLTIP_STATE.ENABLED,
  tone,
}: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delay={delay}>
      <TooltipPrimitive.Root disabled={state === TOOLTIP_STATE.DISABLED}>
        <TooltipPrimitive.Trigger render={children} />
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Positioner
            side={side}
            align={align}
            sideOffset={sideOffset}
            className="isolate z-50"
          >
            <TooltipPrimitive.Popup className={tooltipContentVariants({ tone })}>
              {content}
              <TooltipPrimitive.Arrow
                className={cn(
                  "flex data-[side=bottom]:-top-1.5 data-[side=bottom]:rotate-180 data-[side=left]:-right-[9px] data-[side=left]:-rotate-90 data-[side=right]:-left-[9px] data-[side=right]:rotate-90 data-[side=top]:-bottom-1.5",
                  tooltipArrowVariants({ tone }),
                )}
              >
                <svg width={12} height={6} viewBox="0 0 12 6" aria-hidden>
                  <path d="M0 0h12L6 6z" />
                </svg>
              </TooltipPrimitive.Arrow>
            </TooltipPrimitive.Popup>
          </TooltipPrimitive.Positioner>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
