import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { headingVariants } from "./heading.variants";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type HeadingSize = NonNullable<VariantProps<typeof headingVariants>["size"]>;

const SIZE_BY_LEVEL: Record<HeadingLevel, HeadingSize> = {
  h1: "small",
  h2: "xsmall",
  h3: "xxsmall",
  h4: "xxsmall",
  h5: "xxsmall",
  h6: "xxsmall",
};

export interface HeadingProps
  extends Omit<ComponentProps<"h2">, "className">,
    VariantProps<typeof headingVariants> {
  as?: HeadingLevel;
}

export function Heading({
  variant,
  size,
  weight,
  as: Component = "h2",
  ...props
}: HeadingProps) {
  return (
    <Component
      className={headingVariants({ variant, size: size ?? SIZE_BY_LEVEL[Component], weight })}
      {...props}
    />
  );
}
