import { cva } from "class-variance-authority";

export const donutArcVariants = cva(
  "cursor-pointer transition-[stroke-width,stroke] duration-150 outline-none",
  {
    variants: {
      tone: {
        default:
          "stroke-[color:color-mix(in_srgb,var(--color-chart-donut)_var(--donut-shade,100%),black)]",
        dimmed: "stroke-chart-donut-dimmed",
      },
    },
    defaultVariants: {
      tone: "default",
    },
  },
);
