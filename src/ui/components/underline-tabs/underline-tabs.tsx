import { Text } from "../text/text";
import { underlineTabVariants } from "./underline-tabs.variants";

export interface UnderlineTabOption<T extends string> {
  value: T;
  label: string;
}

export interface UnderlineTabsProps<T extends string> {
  options: UnderlineTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}

export function UnderlineTabs<T extends string>({
  options,
  value,
  onChange,
  label,
}: UnderlineTabsProps<T>) {
  return (
    <div role="tablist" aria-label={label} className="flex border-b border-border-primary max-md:overflow-x-auto max-md:[scrollbar-width:none]">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.value)}
            className={underlineTabVariants({ state: selected ? "active" : "inactive" })}
          >
            <Text
              as="span"
              size="medium"
              weight="medium"
              variant={selected ? "primary" : "secondary"}
            >
              {option.label}
            </Text>
          </button>
        );
      })}
    </div>
  );
}
