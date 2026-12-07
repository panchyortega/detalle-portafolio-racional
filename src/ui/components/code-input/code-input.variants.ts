import { cva } from "class-variance-authority";

export const codeInputBoxVariants = cva(
  "h-[62px] w-full min-w-0 flex-1 rounded-lg bg-input-primary text-center font-sans text-heading-xsmall text-content-primary transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-border-selected disabled:text-content-disabled",
  {
    variants: {
      state: {
        default: "",
        error: "ring-2 ring-inset ring-border-error",
      },
    },
    defaultVariants: {
      state: "default",
    },
  },
);
