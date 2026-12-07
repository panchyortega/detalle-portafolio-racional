import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { Icon, type IconName, type IconProps } from "../icons/icons";
import { iconButtonVariants } from "./icon-button.variants";

export interface IconButtonProps
  extends Omit<ComponentProps<"button">, "children" | "className">,
    VariantProps<typeof iconButtonVariants> {
  icon: IconName;
  iconSize?: IconProps["size"];
  iconFill?: IconProps["fill"];
  iconTone?: IconProps["tone"];
  "aria-label": string;
}

export function IconButton({
  variant,
  size,
  icon,
  iconSize,
  iconFill,
  iconTone,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={iconButtonVariants({ variant, size })}
      {...props}
    >
      <Icon name={icon} size={iconSize} fill={iconFill} tone={iconTone} />
    </button>
  );
}
