import { cva } from "class-variance-authority";

export const iconToggleItemVariants = cva(
  "cursor-pointer inline-flex size-9 items-center justify-center rounded-full text-content-secondary transition-colors outline-none hover:text-content-primary data-pressed:bg-background-primary data-pressed:text-content-primary data-pressed:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
);
