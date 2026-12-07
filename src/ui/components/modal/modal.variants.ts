import { cva } from "class-variance-authority";

export const modalOverlayVariants = cva(
  "fixed inset-0 z-50 bg-black/50 transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0",
);

export const modalContentVariants = cva(
  "fixed z-50 flex flex-col gap-4 overflow-hidden border border-border-primary shadow-xl outline-none max-sm:inset-x-0 max-sm:bottom-0 max-sm:max-w-none max-sm:max-h-[90dvh] max-sm:rounded-t-3xl max-sm:border-b-0 max-sm:pb-[env(safe-area-inset-bottom)] max-sm:transition-transform max-sm:duration-300 max-sm:ease-out max-sm:data-starting-style:translate-y-full max-sm:data-ending-style:translate-y-full sm:left-1/2 sm:top-1/2 sm:max-h-[calc(100vh-2rem)] sm:w-[calc(100%-2rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:transition-[opacity,scale] sm:duration-150 sm:data-starting-style:scale-95 sm:data-starting-style:opacity-0 sm:data-ending-style:scale-95 sm:data-ending-style:opacity-0",
  {
    variants: {
      size: {
        medium: "max-w-md",
        large: "max-w-2xl",
      },
      surface: {
        primary: "bg-background-primary",
        secondary: "bg-background-secondary",
      },
    },
    defaultVariants: {
      size: "medium",
      surface: "primary",
    },
  },
);
