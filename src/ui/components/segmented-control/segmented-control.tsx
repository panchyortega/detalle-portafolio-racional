import { Icon, type IconName } from "../icons/icons";
import { Text } from "../text/text";
import {
  segmentedControlIndicatorVariants,
  segmentedControlItemVariants,
  segmentedControlVariants,
} from "./segmented-control.variants";

export interface SegmentedControlOption<T extends string> {
  value: T;
  label: string;
  icon?: IconName;
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: "ghost" | "track";
  width?: "auto" | "full";
  size?: "small" | "medium";
  tone?: "inverse" | "surface";
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  variant = "ghost",
  width = "auto",
  size = "small",
  tone = "inverse",
}: SegmentedControlProps<T>) {
  const track = variant === "track";
  const selectedIndex = options.findIndex((option) => option.value === value);
  const sliding = track && width === "full" && selectedIndex >= 0;
  return (
    <div className={segmentedControlVariants({ variant, width })}>
      {sliding ? (
        <span
          aria-hidden
          className={segmentedControlIndicatorVariants({ tone })}
          style={{ "--segmented-count": options.length, "--segmented-index": selectedIndex }}
        />
      ) : null}
      {options.map((option) => {
        const selected = option.value === value;
        let textVariant: "primary" | "secondary" | "inherit" = selected ? "primary" : "secondary";
        if (track && selected) textVariant = "inherit";
        return (
          <button
            key={option.value}
            type="button"
            aria-label={option.label}
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={segmentedControlItemVariants({
              variant,
              width,
              size,
              tone,
              indicator: sliding ? "sliding" : "static",
              state: selected ? "active" : "inactive",
            })}
          >
            {option.icon ? (
              <Icon name={option.icon} size="sm" tone={selected ? "primary" : "secondary"} />
            ) : (
              <Text
                as="span"
                size={track && size === "small" ? "xsmall" : "small"}
                weight={track && size === "small" ? "medium" : undefined}
                variant={textVariant}
              >
                {option.label}
              </Text>
            )}
          </button>
        );
      })}
    </div>
  );
}
