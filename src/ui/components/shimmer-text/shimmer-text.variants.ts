import { cva } from "class-variance-authority";

export const shimmerTextVariants = cva(
  "inline-block bg-linear-to-r from-content-tertiary from-35% via-content-primary via-50% to-content-tertiary to-65% bg-size-[200%_100%] bg-clip-text text-transparent motion-safe:animate-shimmer-text motion-reduce:bg-none motion-reduce:text-content-secondary",
  {
    variants: {
      size: {
        xsmall: "text-paragraph-xsmall",
        small: "text-paragraph-small",
        medium: "text-paragraph-medium",
      },
      weight: {
        regular: "",
        medium: "font-medium",
      },
    },
    defaultVariants: {
      size: "small",
      weight: "regular",
    },
  },
);
