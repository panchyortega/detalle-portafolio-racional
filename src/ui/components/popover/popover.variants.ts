import { cva } from "class-variance-authority";

export const popoverContentVariants = cva(
  "z-50 overflow-hidden rounded-2xl border border-border-primary shadow-xl outline-none transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0",
  {
    variants: {
      width: {
        trigger: "w-(--anchor-width)",
        content: "w-72",
      },
      surface: {
        glass: "bg-background-primary/80 backdrop-blur-xl",
        solid: "bg-background-primary",
      },
    },
    defaultVariants: {
      width: "trigger",
      surface: "glass",
    },
  },
);
