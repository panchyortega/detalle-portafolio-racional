import { cva } from "class-variance-authority";

export const rowButtonVariants = cva(
  "flex cursor-pointer items-center gap-4 text-left transition-colors hover:bg-background-secondary",
  {
    variants: {
      variant: {
        outlined: "w-full rounded-2xl border border-border-primary px-4 py-4",
        selected: "w-full rounded-2xl border border-border-selected px-4 py-4",
        plain: "-mx-2 w-[calc(100%_+_1rem)] rounded-xl px-2 py-2.5",
        inline: "min-w-0 flex-1 rounded-xl",
        card: "group w-full flex-col items-stretch gap-5 rounded-2xl border border-border-primary bg-background-primary p-4 outline-none duration-150 ease-out hover:border-border-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus active:bg-background-pressed md:p-6",
      },
    },
    defaultVariants: {
      variant: "outlined",
    },
  },
);
