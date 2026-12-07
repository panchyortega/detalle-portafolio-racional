import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "../../lib/cn";
import { Icon } from "../icons/icons";
import { buttonVariants } from "./button.variants";

export interface ButtonProps
  extends Omit<ComponentProps<"button">, "className">,
    VariantProps<typeof buttonVariants> {
  render?: useRender.RenderProp;
}

export function Button({
  variant,
  size,
  width,
  align,
  state = "idle",
  children,
  type = "button",
  render,
  onClick,
  ...props
}: ButtonProps) {
  const isLoading = state === "loading";
  const rendered = useRender({
    render,
    enabled: render !== undefined,
    props: { className: buttonVariants({ variant, size, width, align }), children, ...props },
  });

  if (render) return rendered;

  return (
    <ButtonPrimitive
      type={type}
      aria-busy={isLoading || undefined}
      aria-disabled={isLoading || undefined}
      onClick={(event) => {
        if (isLoading) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      className={buttonVariants({ variant, size, width, align, state })}
      {...props}
    >
      <span
        className={cn(
          "inline-flex items-center gap-1",
          align === "between" && "w-full justify-between",
          isLoading && "invisible",
        )}
      >
        {children}
      </span>
      {isLoading ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <Icon name="loader" motion="spin" />
        </span>
      ) : null}
    </ButtonPrimitive>
  );
}
