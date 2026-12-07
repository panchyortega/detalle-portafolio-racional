import { cva } from "class-variance-authority";

export const textareaContainerVariants = cva(
  "flex w-full items-end overflow-clip transition-colors focus-within:ring-2 focus-within:ring-inset",
  {
    variants: {
      variant: {
        primary: "rounded-lg bg-input-primary",
        secondary: "rounded-lg bg-input-secondary",
        glass:
          "rounded-3xl border border-border-primary bg-background-secondary/60 shadow-sm backdrop-blur-xl",
      },
      size: {
        small: "gap-1 p-2",
        medium: "gap-2 p-3",
      },
      state: {
        default: "focus-within:ring-border-selected",
        error: "ring-2 ring-inset ring-border-error",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "medium",
      state: "default",
    },
  },
);

export const textareaFieldVariants = cva(
  "w-full min-w-0 flex-1 resize-none bg-transparent px-1 font-sans text-content-primary placeholder:text-content-secondary focus:outline-none disabled:text-content-disabled disabled:placeholder:text-content-disabled",
  {
    variants: {
      size: {
        small: "text-paragraph-small max-sm:text-paragraph-medium",
        medium: "text-paragraph-medium",
      },
      trailing: {
        none: "",
        action: "",
      },
    },
    compoundVariants: [
      { size: "small", trailing: "action", class: "py-1" },
      { size: "medium", trailing: "action", class: "py-0.5" },
    ],
    defaultVariants: {
      size: "medium",
      trailing: "none",
    },
  },
);
