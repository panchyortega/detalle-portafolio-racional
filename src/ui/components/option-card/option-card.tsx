import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { optionCardVariants } from "./option-card.variants";

export interface OptionCardProps
  extends Omit<ComponentProps<"button">, "className">,
    VariantProps<typeof optionCardVariants> {}

export function OptionCard({
  layout,
  state,
  type = "button",
  ...props
}: OptionCardProps) {
  return (
    <button
      type={type}
      aria-pressed={state === "selected" || state === "active"}
      className={optionCardVariants({ layout, state })}
      {...props}
    />
  );
}
