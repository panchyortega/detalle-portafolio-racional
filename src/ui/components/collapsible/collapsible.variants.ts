import { cva } from "class-variance-authority";

export const collapsibleChevronVariants = cva(
  "inline-flex shrink-0 transition-transform duration-250",
  {
    variants: {
      direction: {
        down: "group-data-panel-open:rotate-180",
        right: "group-data-panel-open:rotate-90",
      },
    },
    defaultVariants: {
      direction: "down",
    },
  },
);
