import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { textLinkVariants } from "./text-link.variants";

export interface TextLinkProps
  extends Omit<ComponentProps<"button">, "className">,
    VariantProps<typeof textLinkVariants> {
  render?: useRender.RenderProp;
}

export function TextLink({
  variant,
  decoration,
  size,
  type = "button",
  render,
  ...props
}: TextLinkProps) {
  const className = textLinkVariants({ variant, decoration, size });
  return useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">({ type: render ? undefined : type, className }, props),
  });
}
