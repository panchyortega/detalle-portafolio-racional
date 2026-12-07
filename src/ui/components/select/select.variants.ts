import { cva } from "class-variance-authority";

export const selectTriggerVariants = cva(
  "flex w-full items-center justify-between gap-2 rounded-lg bg-input-primary px-4 text-left font-sans text-content-primary transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-border-selected data-placeholder:text-content-secondary data-disabled:text-content-disabled",
  {
    variants: {
      size: {
        small: "h-9 text-paragraph-small",
        medium: "h-12 text-paragraph-medium",
        large: "h-13 text-paragraph-large",
      },
      state: {
        default: "",
        error: "ring-2 ring-inset ring-border-error",
        disabled: "pointer-events-none text-content-disabled",
      },
    },
    defaultVariants: {
      size: "medium",
      state: "default",
    },
  },
);

export const selectContentVariants = cva(
  "z-50 w-(--anchor-width) overflow-hidden max-sm:w-[calc(100vw-2rem)] rounded-2xl border border-border-primary bg-background-secondary shadow-lg",
);

export const selectItemVariants = cva(
  "flex cursor-pointer select-none items-center justify-between gap-3 rounded-xl px-3 sm:gap-4 text-content-primary outline-none data-highlighted:bg-background-hover data-disabled:pointer-events-none data-disabled:text-content-disabled",
  {
    variants: {
      size: {
        small: "py-1.5 text-paragraph-small",
        medium: "py-2.5 text-paragraph-medium",
        large: "py-3 text-paragraph-large",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  },
);
