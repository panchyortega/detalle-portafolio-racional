import { cva } from "class-variance-authority";

export const growthBadgeVariants = cva("relative isolate inline-flex items-center gap-1 overflow-hidden rounded-full [&>:last-child]:min-w-(--growth-min-chars) [&>:last-child]:text-center", {
  variants: {
    tone: {
      positive: "text-content-positive",
      negative: "text-content-negative",
      stocks: "text-content-stocks",
      info: "text-content-info",
    },
    frame: {
      pill: "px-2",
      plain: "",
    },
    size: {
      medium: "",
      small: "",
    },
  },
  compoundVariants: [
    { tone: "positive", frame: "pill", class: "bg-background-positive" },
    { tone: "negative", frame: "pill", class: "bg-background-negative" },
    { tone: "stocks", frame: "pill", class: "bg-content-stocks/10" },
    { tone: "info", frame: "pill", class: "bg-background-tertiary/40" },
    { frame: "pill", size: "medium", class: "py-1" },
    { frame: "pill", size: "small", class: "py-0.5" },
  ],
  defaultVariants: {
    tone: "positive",
    frame: "pill",
    size: "medium",
  },
});
