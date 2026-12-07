import type { ComponentProps, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { Icon, type IconName } from "../icons/icons";
import { Text } from "../text/text";
import { MENU_ROW_STATE } from "./menu.constants";
import { menuRowVariants } from "./menu.variants";

type MenuTone = NonNullable<VariantProps<typeof menuRowVariants>["tone"]>;
type MenuRowState = NonNullable<VariantProps<typeof menuRowVariants>["state"]>;
type MenuRowSize = NonNullable<VariantProps<typeof menuRowVariants>["size"]>;

const ROW_ICON_SIZE: Record<MenuRowSize, "sm" | "md"> = {
  small: "sm",
  medium: "md",
};

const ROW_ICON_TONE: Record<MenuTone, "secondary" | "brand" | "negative"> = {
  default: "secondary",
  brand: "brand",
  negative: "negative",
};

function MenuRoot({ children }: { children: ReactNode }) {
  return <div className="flex flex-col">{children}</div>;
}

function Section({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col border-t border-border-primary p-1 first:border-t-0">
      {children}
    </div>
  );
}

export interface MenuRowProps extends Omit<ComponentProps<"button">, "className" | "children"> {
  icon?: IconName;
  label: string;
  description?: string;
  leading?: ReactNode;
  size?: MenuRowSize;
  tone?: MenuTone;
  state?: MenuRowState;
  trailing?: ReactNode;
}

function Row({
  icon,
  label,
  description,
  leading,
  size = "small",
  tone = "default",
  state = MENU_ROW_STATE.DEFAULT,
  trailing,
  type = "button",
  ...props
}: MenuRowProps) {
  return (
    <button
      type={type}
      aria-current={state === MENU_ROW_STATE.SELECTED ? "page" : undefined}
      className={menuRowVariants({ size, tone, state })}
      {...props}
    >
      {leading}
      {icon ? <Icon name={icon} size={ROW_ICON_SIZE[size]} tone={ROW_ICON_TONE[tone]} /> : null}
      <span className="flex min-w-0 flex-col">
        <Text as="span" size="small" variant="inherit" overflow="truncate">
          {label}
        </Text>
        {description ? (
          <Text as="span" size="xsmall" variant="secondary" overflow="truncate">
            {description}
          </Text>
        ) : null}
      </span>
      {trailing ? <span className="ml-auto flex items-center gap-2">{trailing}</span> : null}
    </button>
  );
}

function Label({ children, trailing }: { children: ReactNode; trailing?: ReactNode }) {
  return (
    <div className="flex min-h-9 items-center justify-between gap-3 px-3 py-1">
      <Text as="span" size="small" variant="secondary">
        {children}
      </Text>
      {trailing}
    </div>
  );
}

export const Menu = Object.assign(MenuRoot, { Section, Row, Label });
