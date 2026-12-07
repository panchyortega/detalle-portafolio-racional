import { cva } from "class-variance-authority";

export const chipVariants = cva(
  "inline-flex cursor-pointer shrink-0 select-none items-center gap-1.5 rounded-full border px-3 py-1 text-paragraph-small transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
  {
    variants: {
      tone: {
        positive: "",
        brand: "",
        money: "",
        info: "",
        stocks: "",
        primary: "",
        tertiary: "",
        portfolio: "",
      },
      state: {
        default: "",
        selected: "text-content-inverse-primary",
      },
    },
    compoundVariants: [
      { tone: "positive", state: "default", class: "border-content-positive text-content-positive" },
      { tone: "positive", state: "selected", class: "border-content-positive bg-content-positive" },
      { tone: "brand", state: "default", class: "border-content-brand text-content-brand" },
      { tone: "brand", state: "selected", class: "border-content-brand bg-content-brand" },
      { tone: "money", state: "default", class: "border-content-money text-content-money" },
      { tone: "money", state: "selected", class: "border-content-money bg-content-money" },
      { tone: "info", state: "default", class: "border-content-info text-content-info" },
      { tone: "info", state: "selected", class: "border-content-info bg-content-info" },
      { tone: "stocks", state: "default", class: "border-content-stocks text-content-stocks" },
      { tone: "stocks", state: "selected", class: "border-content-stocks bg-content-stocks" },
      { tone: "primary", state: "default", class: "border-content-primary text-content-primary" },
      { tone: "primary", state: "selected", class: "border-content-primary bg-content-primary" },
      { tone: "tertiary", state: "default", class: "border-content-tertiary text-content-tertiary" },
      { tone: "tertiary", state: "selected", class: "border-content-tertiary bg-content-tertiary" },
      { tone: "portfolio", state: "default", class: "border-background-portfolio text-content-primary" },
      {
        tone: "portfolio",
        state: "selected",
        class: "border-background-portfolio bg-background-portfolio py-1.5 font-medium",
      },
    ],
    defaultVariants: {
      tone: "primary",
      state: "default",
    },
  },
);
