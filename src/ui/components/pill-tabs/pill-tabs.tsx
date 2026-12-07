import { cn } from "../../lib/cn";
import { Icon, type IconName } from "../icons/icons";
import { segmentedControlItemVariants } from "../segmented-control/segmented-control.variants";
import { Text } from "../text/text";

export interface PillTabOption<T extends string> {
  value: T;
  label: string;
  icon?: IconName;
}

export interface PillTabsProps<T extends string> {
  options: PillTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}

export function PillTabs<T extends string>({
  options,
  value,
  onChange,
  label,
}: PillTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex gap-1 overflow-x-auto [scrollbar-width:none] max-md:snap-x max-md:pr-6 max-md:[mask-image:linear-gradient(to_right,#000_calc(100%-1.5rem),transparent)]"
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "snap-start",
              segmentedControlItemVariants({ state: selected ? "active" : "inactive" }),
            )}
          >
            <span className="flex items-center gap-1">
              {option.icon ? (
                <Icon name={option.icon} size="sm" tone={selected ? "primary" : "secondary"} />
              ) : null}
              <Text
                as="span"
                size="small"
                variant={selected ? "primary" : "secondary"}
              >
                {option.label}
              </Text>
            </span>
          </button>
        );
      })}
    </div>
  );
}
