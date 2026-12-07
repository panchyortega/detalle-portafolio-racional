import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { rowButtonVariants } from "./row-button.variants";

export interface RowButtonProps
  extends Omit<ComponentProps<"button">, "className">,
    VariantProps<typeof rowButtonVariants> {
  render?: useRender.RenderProp;
}

export function RowButton({ variant, type = "button", render, ...props }: RowButtonProps) {
  return useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      { type: render ? undefined : type, className: rowButtonVariants({ variant }) },
      props,
    ),
  });
}
