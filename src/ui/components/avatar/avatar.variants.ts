import { cva } from "class-variance-authority";

export const avatarVariants = cva(
  "flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-background-primary text-content-primary [&_svg]:size-1/2",
  {
    variants: {
      size: {
        sm: "size-6 text-paragraph-xsmall",
        md: "size-8 text-paragraph-xsmall",
        lg: "size-10 text-paragraph-small",
        xl: "size-18 text-heading-medium",
        "2xl": "size-20 text-heading-large",
      },
      surface: {
        primary: "bg-background-secondary",
        secondary: "bg-background-tertiary",
      },
    },
    defaultVariants: {
      size: "sm",
      surface: "primary",
    },
  },
);
