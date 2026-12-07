import { cva } from "class-variance-authority";

export const toastCardVariants = cva(
  "mx-auto flex w-fit max-w-full items-center gap-3 rounded-xl font-sans border border-border-primary bg-background-secondary px-4 py-3.5",
);

export const toastIconVariants = cva("flex shrink-0", {
  variants: {
    tone: {
      positive: "text-content-positive",
      negative: "text-content-negative",
      neutral: "text-content-primary",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});
