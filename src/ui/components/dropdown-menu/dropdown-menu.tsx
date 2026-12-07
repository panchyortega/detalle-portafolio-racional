import type { ReactElement, ReactNode } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Icon, type IconName } from "../icons/icons";
import {
  dropdownContentVariants,
  dropdownItemVariants,
} from "./dropdown-menu.variants";

const HOVER_OPEN_DELAY_MS = 80;

export interface DropdownMenuOption<T extends string> {
  value: T;
  label: string;
  icon?: IconName;
  badge?: ReactNode;
}

export interface DropdownMenuProps<T extends string> {
  trigger: ReactElement;
  options: DropdownMenuOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  align?: "start" | "center" | "end";
  size?: "medium" | "small";
  openOn?: "click" | "hover";
}

export function DropdownMenu<T extends string>({
  trigger,
  options,
  value,
  onValueChange,
  align = "start",
  size = "medium",
  openOn = "click",
}: DropdownMenuProps<T>) {
  return (
    <MenuPrimitive.Root>
      <MenuPrimitive.Trigger
        render={trigger}
        {...(openOn === "hover" ? { openOnHover: true, delay: HOVER_OPEN_DELAY_MS } : {})}
      />
      <MenuPrimitive.Portal>
        <MenuPrimitive.Positioner
          align={align}
          sideOffset={8}
          className="isolate z-50 outline-none"
        >
          <MenuPrimitive.Popup className={dropdownContentVariants({ size })}>
            {options.map((option) => (
              <MenuPrimitive.Item
                key={option.value}
                className={dropdownItemVariants({ size })}
                onClick={() => onValueChange(option.value)}
              >
                <span className="flex items-center gap-2">
                  {option.icon ? (
                    <span className="mr-1 flex">
                      <Icon name={option.icon} size="sm" />
                    </span>
                  ) : null}
                  <span>{option.label}</span>
                  {option.badge}
                </span>
                {option.value === value && <Icon name="check" size="sm" />}
              </MenuPrimitive.Item>
            ))}
          </MenuPrimitive.Popup>
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>
  );
}
