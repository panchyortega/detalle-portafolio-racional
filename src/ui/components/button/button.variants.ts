import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "cursor-pointer inline-flex select-none items-center gap-1 rounded-full transition-colors outline-none disabled:pointer-events-none",
  {
    variants: {
      variant: {
        plain:
          "bg-transparent text-content-primary hover:opacity-80 disabled:opacity-50",
        plainDanger:
          "bg-transparent text-content-negative hover:opacity-80 disabled:opacity-50",
        primary:
          "bg-button-primary-default text-content-inverse-primary hover:bg-button-primary-hover active:bg-button-primary-pressed disabled:bg-button-primary-disabled disabled:text-button-primary-content-disabled",
        primaryInverse:
          "bg-background-inverse-primary text-content-inverse-primary hover:bg-button-primary-hover active:bg-button-primary-pressed disabled:bg-background-inverse-disabled disabled:text-content-inverse-disabled",
        secondary:
          "bg-button-secondary-default text-content-primary hover:bg-button-secondary-hover active:bg-button-secondary-pressed disabled:bg-button-secondary-disabled disabled:text-content-disabled",
        tertiary:
          "bg-button-tertiary-default text-content-primary hover:bg-button-tertiary-hover active:bg-button-tertiary-pressed disabled:bg-button-tertiary-disabled disabled:text-content-disabled",
        ghost:
          "bg-transparent text-content-primary hover:bg-button-secondary-default active:bg-button-secondary-hover disabled:text-content-disabled",
        outlined:
          "border border-border-strong bg-button-outlined-default text-content-primary hover:bg-button-outlined-hover active:bg-button-outlined-pressed disabled:bg-button-outlined-disabled disabled:text-content-disabled disabled:border-border-disabled",
        outlinedStocks:
          "border border-border-brand-stocks bg-button-outlined-default text-content-stocks hover:bg-button-outlined-hover active:bg-button-outlined-pressed disabled:bg-button-outlined-disabled disabled:text-content-disabled disabled:border-border-disabled",
        outlinedBrand:
          "border border-border-selected bg-button-outlined-default text-content-brand hover:bg-button-outlined-hover active:bg-button-outlined-pressed disabled:bg-button-outlined-disabled disabled:text-content-disabled disabled:border-border-disabled",
        selector:
          "gap-2 bg-background-secondary text-content-primary hover:bg-background-tertiary",
        overlayLight: "bg-white text-black hover:opacity-80 active:opacity-70 disabled:opacity-50",
        overlayDark: "bg-black text-white hover:opacity-80 active:opacity-70 disabled:opacity-50",
        danger:
          "bg-content-negative text-content-inverse-primary hover:opacity-90 active:opacity-80 disabled:opacity-50",
      },
      size: {
        xsmall: "h-7 px-3 text-paragraph-xsmall",
        small: "h-9 px-4 text-paragraph-small",
        medium: "h-12 px-4 text-paragraph-medium",
        large: "h-13 px-4 text-paragraph-large",
        selector: "px-4 py-2.5 text-paragraph-medium",
        bare: "p-0",
      },
      width: {
        auto: "",
        full: "w-full",
        wide: "min-w-64",
        icon: "max-lg:w-9 max-lg:px-0",
      },
      align: {
        center: "justify-center",
        between: "justify-between",
      },
      state: {
        idle: "",
        loading: "relative pointer-events-none",
      },
    },
    defaultVariants: {
      align: "center",
      variant: "primary",
      size: "medium",
      width: "auto",
      state: "idle",
    },
  },
);
