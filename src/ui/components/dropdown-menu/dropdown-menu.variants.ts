import { cva } from "class-variance-authority";

export const dropdownContentVariants = cva(
  "z-50 max-h-80 overflow-y-auto rounded-2xl border border-border-primary bg-background-secondary p-1 shadow-lg",
  {
    variants: {
      size: {
        medium: "min-w-[12rem]",
        small: "min-w-[9rem]",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  },
);

export const dropdownItemVariants = cva(
  "flex cursor-pointer select-none items-center justify-between gap-4 rounded-xl text-content-primary outline-none data-highlighted:bg-background-hover",
  {
    variants: {
      size: {
        medium: "px-3 py-2.5 text-paragraph-medium",
        small: "px-3 py-1.5 text-paragraph-small max-sm:py-2.5",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  },
);
