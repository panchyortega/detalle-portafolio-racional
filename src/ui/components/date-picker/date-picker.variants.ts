import { cva } from "class-variance-authority";

export const datePickerDayVariants = cva(
  "flex size-9 items-center justify-center rounded-full text-paragraph-small transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:cursor-default",
  {
    variants: {
      state: {
        default: "cursor-pointer text-content-primary hover:bg-background-hover",
        muted: "cursor-pointer text-content-tertiary hover:bg-background-hover",
        disabled: "text-content-disabled",
        selected: "bg-content-primary text-content-inverse-primary",
      },
      emphasis: {
        default: "",
        today: "font-medium",
      },
    },
    defaultVariants: {
      state: "default",
      emphasis: "default",
    },
  },
);

export const datePickerSelectVariants = cva(
  "h-8 cursor-pointer appearance-none rounded-lg bg-transparent px-2 text-paragraph-small text-content-primary outline-none transition-colors hover:bg-background-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
);
