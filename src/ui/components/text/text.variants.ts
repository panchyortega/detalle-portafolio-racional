import { cva } from "class-variance-authority";

export const textVariants = cva("", {
  variants: {
    variant: {
      inherit: "",
      primary: "text-content-primary",
      secondary: "text-content-secondary",
      tertiary: "text-content-tertiary",
      disabled: "text-content-disabled",
      negative: "text-content-negative",
      positive: "text-content-positive",
      positiveMuted: "text-content-positive-muted",
      warning: "text-content-warning",
      stocks: "text-content-stocks",
      money: "text-content-money",
      brand: "text-content-brand",
      info: "text-content-info",
    },
    size: {
      xsmall: "text-paragraph-xsmall",
      small: "text-paragraph-small",
      medium: "text-paragraph-medium",
      large: "text-paragraph-large",
    },
    weight: {
      medium: "font-medium",
      semibold: "font-semibold",
    },
    overflow: {
      truncate: "truncate",
    },
    clamp: {
      2: "line-clamp-2",
      3: "line-clamp-3",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "medium",
  },
});
