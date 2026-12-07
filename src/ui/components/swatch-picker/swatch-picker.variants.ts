import { cva } from "class-variance-authority";

export const swatchPickerItemVariants = cva(
  "cursor-pointer size-8 rounded-full bg-[var(--swatch)] ring-1 ring-border-primary ring-offset-2 ring-offset-background-primary transition-shadow outline-none data-pressed:ring-2 data-pressed:ring-border-selected focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-border-focus",
);
