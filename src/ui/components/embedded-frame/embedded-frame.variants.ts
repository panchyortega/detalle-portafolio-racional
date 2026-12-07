import { cva } from "class-variance-authority";

export const embeddedFrameVariants = cva(
  "w-full rounded-xl border-0 bg-background-secondary",
  {
    variants: {
      size: {
        overlay: "absolute inset-0 size-full rounded-none bg-transparent [color-scheme:light]",
        medium: "h-[420px]",
        large: "h-[min(760px,calc(100vh-10rem))]",
      },
      visibility: {
        shown: "opacity-100 transition-opacity duration-240",
        hidden: "opacity-0",
      },
    },
    defaultVariants: {
      size: "medium",
      visibility: "shown",
    },
  },
);
