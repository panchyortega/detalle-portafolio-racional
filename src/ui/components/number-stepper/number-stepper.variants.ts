import { cva } from "class-variance-authority";

export const numberStepperVariants = cva("flex items-center gap-3", {
  variants: {
    appearance: {
      card: "rounded-2xl bg-background-secondary px-4 py-6",
      row: "justify-between",
    },
  },
  defaultVariants: {
    appearance: "card",
  },
});

export const numberStepperButtonVariants = cva(
  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-background-tertiary text-content-primary outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:cursor-default",
  {
    variants: {
      appearance: {
        card: "disabled:opacity-30",
        row: "disabled:text-content-tertiary disabled:opacity-40",
      },
    },
    defaultVariants: {
      appearance: "card",
    },
  },
);

export const numberStepperValueVariants = cva("text-center font-medium text-content-primary", {
  variants: {
    appearance: {
      card: "min-w-8 text-paragraph-medium",
      row: "min-w-[50px] text-paragraph-medium",
    },
  },
  defaultVariants: {
    appearance: "card",
  },
});
