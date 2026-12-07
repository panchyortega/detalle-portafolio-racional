import { cva } from "class-variance-authority";

export const progressStepperSegmentVariants = cva(
  "h-1 flex-1 overflow-hidden rounded-full bg-background-tertiary",
);

export const progressStepperFillVariants = cva(
  "block h-full origin-left bg-content-primary transition-transform duration-200 ease-out motion-reduce:transition-none starting:scale-x-0",
);

export const progressStepperKnobVariants = cva(
  "flex size-6 shrink-0 items-center justify-center rounded-full bg-content-primary text-content-inverse-primary transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none starting:scale-75 starting:opacity-0",
);
