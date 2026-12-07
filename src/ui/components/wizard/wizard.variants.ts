import { cva } from "class-variance-authority";

export const wizardStepVariants = cva(
  "pl-6 text-paragraph-small transition-colors duration-300",
  {
    variants: {
      status: {
        completed: "text-content-inverse-secondary",
        active: "text-content-primary",
        upcoming: "text-content-placeholder",
      },
    },
    defaultVariants: {
      status: "upcoming",
    },
  },
);

export const wizardContentVariants = cva(
  "flex min-h-0 w-full flex-1 flex-col gap-10 overflow-y-auto px-4 pt-8 pb-10 lg:px-8 lg:pt-18 [&>*]:mx-auto [&>*]:w-full [&>*]:max-w-[520px]",
);

export const wizardStepIndicatorVariants = cva(
  "absolute top-0 -left-px h-5 w-0.5 bg-content-primary transition-transform duration-300 ease-out motion-reduce:transition-none translate-y-[calc(var(--wizard-active-step)*2.25rem)]",
);
