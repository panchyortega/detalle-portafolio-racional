import { cva } from "class-variance-authority";

export const displayInputVariants = cva(
  "inline-flex items-baseline justify-center text-heading-xxlarge font-bold tabular-nums",
  {
    variants: {
      tone: {
        primary: "text-content-primary",
        positive: "text-content-positive",
      },
    },
    defaultVariants: {
      tone: "primary",
    },
  },
);
