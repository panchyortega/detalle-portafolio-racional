import { cva } from "class-variance-authority";

export const flagVariants = cva("shrink-0 rounded-full", {
  variants: {
    size: {
      sm: "size-8",
      md: "size-10",
      lg: "size-12",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
