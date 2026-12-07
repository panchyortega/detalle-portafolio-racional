import type { ReactElement } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Icon } from "../icons/icons";
import type { DropdownMenuOption } from "./dropdown-menu";
import { dropdownContentVariants, dropdownItemVariants } from "./dropdown-menu.variants";

export interface DropdownMultiSelectProps<T extends string> {
  trigger: ReactElement;
  options: DropdownMenuOption<T>[];
  values: readonly T[];
  onToggle: (value: T) => void;
  align?: "start" | "center" | "end";
  size?: "medium" | "small";
}

export function DropdownMultiSelect<T extends string>({
  trigger,
  options,
  values,
  onToggle,
  align = "start",
  size = "medium",
}: DropdownMultiSelectProps<T>) {
  return (
    <MenuPrimitive.Root>
      <MenuPrimitive.Trigger render={trigger} />
      <MenuPrimitive.Portal>
        <MenuPrimitive.Positioner
          align={align}
          sideOffset={8}
          className="isolate z-50 outline-none"
        >
          <MenuPrimitive.Popup className={dropdownContentVariants({ size })}>
            {options.map((option) => (
              <MenuPrimitive.CheckboxItem
                key={option.value}
                className={dropdownItemVariants({ size })}
                checked={values.includes(option.value)}
                onCheckedChange={() => onToggle(option.value)}
              >
                <span>{option.label}</span>
                <span className="flex size-4 items-center justify-center rounded border border-border-strong">
                  <MenuPrimitive.CheckboxItemIndicator>
                    <Icon name="check" size="xs" />
                  </MenuPrimitive.CheckboxItemIndicator>
                </span>
              </MenuPrimitive.CheckboxItem>
            ))}
          </MenuPrimitive.Popup>
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>
  );
}
