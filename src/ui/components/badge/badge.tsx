import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { badgeVariants } from "./badge.variants";

export interface BadgeProps
  extends Omit<ComponentProps<"span">, "className">,
    VariantProps<typeof badgeVariants> {}

export function Badge({ tone, size, weight, ...props }: BadgeProps) {
  return <span className={badgeVariants({ tone, size, weight })} {...props} />;
}
