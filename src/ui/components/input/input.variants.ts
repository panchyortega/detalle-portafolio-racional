import { cva } from "class-variance-authority";

export const inputContainerVariants = cva(
  "flex w-full items-center overflow-clip transition-colors focus-within:ring-2 focus-within:ring-inset",
  {
    variants: {
      variant: {
        primary: "rounded-lg bg-input-primary px-2",
        secondary: "rounded-lg bg-input-secondary px-2",
        glass:
          "rounded-full border border-border-primary bg-background-secondary/60 px-2 shadow-sm backdrop-blur-xl",
        pill: "rounded-full bg-background-secondary px-1",
        display: "rounded-xl bg-background-secondary px-2",
      },
      size: {
        small: "h-9",
        medium: "h-12",
        large: "h-13",
        display: "h-13",
      },
      state: {
        default: "focus-within:ring-border-selected",
        error: "ring-2 ring-inset ring-border-error",
        positive: "ring-2 ring-inset ring-border-positive",
        warning: "ring-2 ring-inset ring-border-warning",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "medium",
      state: "default",
    },
  },
);

export const inputFieldVariants = cva(
  "w-full min-w-0 flex-1 bg-transparent px-2 font-sans text-content-primary placeholder:text-content-secondary focus:outline-none disabled:text-content-disabled disabled:placeholder:text-content-disabled",
  {
    variants: {
      size: {
        small: "text-paragraph-small max-sm:text-paragraph-medium",
        medium: "text-paragraph-medium",
        large: "text-paragraph-large",
        display: "-ml-1 pl-0 text-paragraph-large font-medium placeholder:text-content-primary!",
      },
      align: {
        start: "",
        end: "text-right",
      },
    },
    defaultVariants: {
      size: "medium",
      align: "start",
    },
  },
);

export const inputTrailingLabelVariants = cva(
  "flex items-center self-stretch px-2 text-content-primary",
  {
    variants: {
      size: {
        small: "text-paragraph-small",
        medium: "text-paragraph-medium",
        large: "text-paragraph-large",
        display: "text-paragraph-large font-medium",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  },
);

export const inputHintVariants = cva("text-paragraph-small", {
  variants: {
    state: {
      default: "text-content-secondary",
      positive: "text-content-positive",
      negative: "text-content-negative",
      warning: "text-content-warning",
    },
  },
  defaultVariants: {
    state: "default",
  },
});

export const inputLabelVariants = cva(
  "text-paragraph-small text-content-primary",
  {
    variants: {
      size: {
        small: "",
        medium: "",
        large: "",
        display: "",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  },
);
