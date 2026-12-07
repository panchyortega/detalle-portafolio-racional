import { cva } from "class-variance-authority";

export const iconButtonVariants = cva(
  "cursor-pointer inline-flex shrink-0 items-center justify-center rounded-full transition-colors outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        plain: "bg-transparent text-content-primary hover:opacity-80",
        ghost:
          "bg-transparent text-content-secondary hover:bg-background-hover hover:text-content-primary",
        secondary:
          "bg-background-secondary text-content-secondary hover:bg-background-hover hover:text-content-primary",
        soft: "bg-background-secondary text-content-primary hover:bg-background-hover",
        tertiary:
          "bg-button-tertiary-default text-content-primary hover:bg-button-tertiary-hover active:bg-button-tertiary-pressed",
        solid:
          "bg-background-inverse-primary text-content-inverse-primary hover:opacity-90",
      },
      size: {
        sm: "p-1",
        md: "p-1.5",
        lg: "p-2",
        xl: "size-14",
        small: "size-9",
      },
    },
    defaultVariants: {
      variant: "ghost",
      size: "md",
    },
  },
);
