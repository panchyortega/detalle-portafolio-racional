import { cva } from "class-variance-authority";

export const switchRootVariants = cva(
  "group relative inline-flex shrink-0 cursor-pointer items-center rounded-full bg-neutral-300 transition-colors data-checked:bg-border-positive dark:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus data-disabled:cursor-not-allowed data-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-5 w-9 p-0.5",
        md: "h-6 w-11 p-0.5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const switchThumbVariants = cva(
  "pointer-events-none flex items-center justify-center rounded-full bg-white shadow-sm transition-transform data-unchecked:translate-x-0",
  {
    variants: {
      size: {
        sm: "size-4 data-checked:translate-x-4",
        md: "size-5 data-checked:translate-x-5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);
