import type { HTMLAttributes } from "react";
import type { VariantProps } from "class-variance-authority";
import { textVariants } from "./text.variants";

export interface TextProps
  extends Omit<HTMLAttributes<HTMLElement>, "className">,
    VariantProps<typeof textVariants> {
  as?: "p" | "span" | "label";
}

export function Text({
  variant,
  size,
  weight,
  overflow,
  clamp,
  as: Component = "p",
  ...props
}: TextProps) {
  return (
    <Component
      className={textVariants({ variant, size, weight, overflow, clamp })}
      {...props}
    />
  );
}
