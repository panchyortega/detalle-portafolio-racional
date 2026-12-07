import { Button, type ButtonProps } from "../button/button";
import { Icon, type IconProps } from "../icons/icons";

type ShowMoreDirection = "down" | "up" | "right";

export interface ShowMoreButtonProps extends Omit<ButtonProps, "variant" | "width" | "align" | "render"> {
  direction?: ShowMoreDirection;
}

const DIRECTION_ICON = {
  down: "chevronDown",
  up: "chevronUp",
  right: "chevronRight",
} as const satisfies Record<ShowMoreDirection, IconProps["name"]>;

export function ShowMoreButton({ direction = "down", size = "small", children, ...props }: ShowMoreButtonProps) {
  return (
    <Button variant="ghost" size={size} {...props}>
      {children}
      <Icon name={DIRECTION_ICON[direction]} size="sm" />
    </Button>
  );
}
