import { cva } from "class-variance-authority";

export const assetLogoVariants = cva(
  "flex shrink-0 items-center justify-center rounded-full",
  {
    variants: {
      size: {
        "2xs": "size-5",
        xs: "size-7",
        sm: "size-9",
        md: "size-10",
        lg: "size-12",
        xl: "size-14",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const assetLogoImageVariants = cva("rounded-lg object-contain", {
  variants: {
    size: {
      "2xs": "size-4",
      xs: "size-5.5",
      sm: "size-7",
      md: "size-8",
      lg: "size-9",
      xl: "size-11",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
