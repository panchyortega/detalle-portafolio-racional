import { cva } from "class-variance-authority";

export const segmentedControlVariants = cva("flex items-center", {
  variants: {
    variant: {
      ghost: "justify-center gap-1",
      track: "relative rounded-full bg-background-secondary p-0.5",
    },
    width: {
      auto: "",
      full: "w-full",
    },
  },
  defaultVariants: {
    variant: "ghost",
    width: "auto",
  },
});

export const segmentedControlItemVariants = cva(
  "inline-flex cursor-pointer shrink-0 items-center whitespace-nowrap rounded-full px-3 transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
  {
    variants: {
      variant: {
        ghost: "h-9 hover:bg-background-secondary",
        track: "",
      },
      size: {
        small: "",
        medium: "",
      },
      state: {
        active: "",
        inactive: "",
      },
      width: {
        auto: "",
        full: "flex-1 justify-center",
      },
      tone: {
        inverse: "",
        surface: "",
      },
      indicator: {
        static: "",
        sliding: "relative z-10",
      },
    },
    compoundVariants: [
      { variant: "track", size: "small", class: "h-7" },
      { variant: "track", size: "medium", class: "h-9" },
      { variant: "ghost", state: "active", class: "bg-background-secondary" },
      {
        variant: "track",
        state: "inactive",
        class:
          "hover:bg-background-hover/50 [&>*]:transition-colors hover:[&>*]:text-content-primary",
      },
      {
        variant: "track",
        state: "active",
        tone: "inverse",
        indicator: "static",
        class: "bg-content-primary text-content-inverse-primary",
      },
      {
        variant: "track",
        state: "active",
        tone: "inverse",
        indicator: "sliding",
        class: "text-content-inverse-primary",
      },
      {
        variant: "track",
        state: "active",
        tone: "surface",
        indicator: "static",
        class: "bg-background-primary text-content-primary",
      },
      {
        variant: "track",
        state: "active",
        tone: "surface",
        indicator: "sliding",
        class: "text-content-primary",
      },
    ],
    defaultVariants: {
      variant: "ghost",
      width: "auto",
      size: "small",
      tone: "inverse",
      indicator: "static",
    },
  },
);

export const segmentedControlIndicatorVariants = cva(
  "pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc((100%_-_4px)/var(--segmented-count))] translate-x-[calc(var(--segmented-index)*100%)] rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none",
  {
    variants: {
      tone: {
        inverse: "bg-content-primary",
        surface: "bg-background-primary",
      },
    },
    defaultVariants: {
      tone: "inverse",
    },
  },
);
