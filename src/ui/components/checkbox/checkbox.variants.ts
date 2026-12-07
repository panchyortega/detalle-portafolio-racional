import { cva } from "class-variance-authority";

export const checkboxVariants = cva(
  "flex size-[18px] shrink-0 items-center justify-center rounded-[3px] border border-border-strong bg-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus data-disabled:pointer-events-none data-disabled:opacity-50 data-checked:bg-background-brand data-checked:text-content-brand",
);
