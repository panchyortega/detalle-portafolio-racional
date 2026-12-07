import { cva } from "class-variance-authority";

export const menuRowVariants = cva(
  "flex w-full items-center gap-3 rounded-xl text-left transition-colors outline-none hover:bg-background-hover focus-visible:bg-background-hover disabled:pointer-events-none",
  {
    variants: {
      size: {
        small: "px-3 py-2",
        medium: "px-3 py-3",
      },
      tone: {
        default: "text-content-primary",
        brand: "text-content-brand",
        negative: "text-content-negative",
      },
      state: {
        default: "",
        selected: "bg-background-secondary",
      },
    },
    defaultVariants: {
      size: "small",
      tone: "default",
      state: "default",
    },
  },
);
