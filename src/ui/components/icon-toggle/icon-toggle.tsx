import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { Icon, type IconName } from "../icons/icons";
import { iconToggleItemVariants } from "./icon-toggle.variants";

export interface IconToggleOption<T extends string> {
  value: T;
  label: string;
  icon: IconName;
}

export interface IconToggleProps<T extends string> {
  options: IconToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function IconToggle<T extends string>({ options, value, onChange }: IconToggleProps<T>) {
  return (
    <ToggleGroup
      value={[value]}
      onValueChange={(next) => {
        const option = options.find((item) => item.value === next[0]);
        if (option) onChange(option.value);
      }}
      className="inline-flex items-center gap-0.5 rounded-full bg-background-secondary p-0.5"
    >
      {options.map((option) => (
        <Toggle
          key={option.value}
          value={option.value}
          aria-label={option.label}
          className={iconToggleItemVariants()}
        >
          <Icon name={option.icon} size="sm" />
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
