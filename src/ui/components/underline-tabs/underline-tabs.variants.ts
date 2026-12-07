import { cva } from "class-variance-authority";

export const underlineTabVariants = cva(
  "-mb-px flex-1 cursor-pointer border-b-2 px-2 pb-3 text-center whitespace-nowrap transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
  {
    variants: {
      state: {
        active: "border-content-primary",
        inactive: "border-transparent hover:border-border-secondary",
      },
    },
  },
);
