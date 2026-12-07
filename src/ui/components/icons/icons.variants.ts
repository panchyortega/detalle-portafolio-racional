import { cva } from "class-variance-authority";

export const iconVariants = cva("shrink-0", {
  variants: {
    size: {
      xs: "size-3",
      sm: "size-4",
      md: "size-5",
      lg: "size-6",
      xl: "size-8",
      "2xl": "size-20",
    },
    tone: {
      primary: "text-content-primary",
      secondary: "text-content-secondary",
      tertiary: "text-content-tertiary",
      positive: "text-content-positive",
      negative: "text-content-negative",
      warning: "text-content-warning",
      brand: "text-content-brand",
    },
    motion: {
      spin: "animate-spin",
    },
    fill: {
      solid: "fill-current",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
