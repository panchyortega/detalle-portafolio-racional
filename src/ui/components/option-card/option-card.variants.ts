import { cva } from "class-variance-authority";

export const optionCardVariants = cva(
  "cursor-pointer flex w-full border bg-background-secondary text-left text-content-primary transition-colors hover:bg-background-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:pointer-events-none disabled:text-content-disabled",
  {
    variants: {
      layout: {
        card: "items-center gap-2 rounded-2xl px-6 py-2",
        row: "items-center gap-2 rounded-full px-4 py-3",
        tile: "flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 text-center",
        media: "flex-col items-stretch overflow-hidden rounded-xl",
        stack:
          "flex-col items-start gap-4 rounded-2xl p-6 active:border-border-strong active:bg-background-pressed",
      },
      state: {
        default: "border-transparent",
        selected: "border-content-primary",
        active: "border-transparent bg-background-tertiary",
      },
    },
    compoundVariants: [
      { layout: "stack", state: "default", class: "hover:border-border-hover" },
    ],
    defaultVariants: {
      layout: "card",
      state: "default",
    },
  },
);
