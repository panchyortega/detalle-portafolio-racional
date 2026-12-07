import { cva } from "class-variance-authority";

export const textLinkVariants = cva(
  "cursor-pointer inline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:pointer-events-none disabled:text-content-disabled",
  {
    variants: {
      variant: {
        inherit: "hover:text-content-primary",
        primary: "text-content-primary hover:text-content-secondary",
        secondary: "text-content-secondary hover:text-content-primary",
        stocks: "text-content-stocks hover:opacity-80",
        brand: "text-content-brand hover:opacity-80",
      },
      decoration: {
        underline: "underline underline-offset-2",
        none: "",
      },
      size: {
        xsmall: "text-paragraph-xsmall",
        small: "text-paragraph-small",
        medium: "text-paragraph-medium",
        large: "text-paragraph-large",
      },
    },
    defaultVariants: {
      variant: "primary",
      decoration: "underline",
      size: "medium",
    },
  },
);
