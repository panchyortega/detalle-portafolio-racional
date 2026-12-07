import { cva } from "class-variance-authority";

export const badgeVariants = cva("inline-flex shrink-0 items-center rounded-full", {
  variants: {
    tone: {
      neutral: "border border-glass-border-subtle bg-glass-fill-subtle text-content-secondary",
      positive: "border border-background-positive bg-background-positive text-content-positive",
      negative: "border border-background-negative bg-background-negative text-content-negative",
      warning: "border border-background-warning bg-background-warning text-content-warning",
      secondary: "bg-background-secondary text-content-primary",
      tertiary: "bg-background-tertiary text-content-primary",
      stocks: "border border-content-stocks/20 bg-content-stocks/15 text-content-stocks",
    },
    size: {
      xsmall: "px-2 py-0.5 text-paragraph-xsmall",
      small: "px-2 py-1 text-paragraph-xsmall",
      medium: "h-9 px-4 text-paragraph-small",
    },
    weight: {
      regular: "",
      medium: "font-medium",
    },
  },
  defaultVariants: {
    tone: "neutral",
    size: "small",
    weight: "regular",
  },
});
