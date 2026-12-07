import type { ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { shimmerTextVariants } from "./shimmer-text.variants";

export interface ShimmerTextProps extends VariantProps<typeof shimmerTextVariants> {
  children: ReactNode;
}

export function ShimmerText({ size, weight, children }: ShimmerTextProps) {
  return <span className={shimmerTextVariants({ size, weight })}>{children}</span>;
}
