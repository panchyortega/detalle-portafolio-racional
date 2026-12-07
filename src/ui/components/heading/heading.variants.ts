import { cva } from "class-variance-authority";

export const headingVariants = cva("", {
  variants: {
    variant: {
      inherit: "",
      primary: "text-content-primary",
      secondary: "text-content-secondary",
      tertiary: "text-content-tertiary",
      disabled: "text-content-disabled",
      negative: "text-content-negative",
      positive: "text-content-positive",
      warning: "text-content-warning",
      stocks: "text-content-stocks",
      money: "text-content-money",
      brand: "text-content-brand",
      info: "text-content-info",
    },
    size: {
      xxsmall: "text-heading-xxsmall",
      xsmall: "text-heading-xsmall",
      small: "text-heading-small",
      medium: "text-heading-medium",
      large: "text-heading-large",
      xlarge: "text-heading-xlarge",
      xxlarge: "text-heading-xxlarge",
      displaySmall: "text-display-small",
    },
    weight: {
      medium: "font-medium",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    variant: "primary",
    weight: "medium",
  },
});
