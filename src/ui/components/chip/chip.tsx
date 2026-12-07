import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { chipVariants } from "./chip.variants";

export interface ChipProps
  extends Omit<ComponentProps<"button">, "className">,
    VariantProps<typeof chipVariants> {}

export function Chip({ tone, state, type = "button", ...props }: ChipProps) {
  return (
    <button type={type} className={cn(chipVariants({ tone, state }))} {...props} />
  );
}
