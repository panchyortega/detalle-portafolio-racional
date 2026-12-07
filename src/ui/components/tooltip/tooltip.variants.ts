import { cva } from "class-variance-authority";

export const tooltipContentVariants = cva("z-50 max-w-xs select-none shadow-md", {
  variants: {
    tone: {
      inverse:
        "rounded-xl bg-background-inverse-primary px-3.5 py-2 text-sm font-medium text-content-inverse-primary",
      surface: "rounded-lg bg-background-secondary px-2 py-1 text-content-primary",
      muted: "rounded-lg bg-background-tertiary px-3 py-1 text-paragraph-xsmall text-content-primary",
    },
  },
  defaultVariants: {
    tone: "inverse",
  },
});

export const tooltipArrowVariants = cva("", {
  variants: {
    tone: {
      inverse: "fill-background-inverse-primary",
      surface: "fill-background-secondary",
      muted: "fill-background-tertiary",
    },
  },
  defaultVariants: {
    tone: "inverse",
  },
});
