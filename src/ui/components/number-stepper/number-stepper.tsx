import type { VariantProps } from "class-variance-authority";
import { Icon } from "../icons/icons";
import { Text } from "../text/text";
import {
  numberStepperButtonVariants,
  numberStepperValueVariants,
  numberStepperVariants,
} from "./number-stepper.variants";

export interface NumberStepperProps extends VariantProps<typeof numberStepperVariants> {
  label: string;
  value: number;
  display?: string;
  min: number;
  max: number;
  state?: "enabled" | "disabled";
  decreaseLabel: string;
  increaseLabel: string;
  onChange: (value: number) => void;
}

export function NumberStepper({
  label,
  value,
  display,
  min,
  max,
  state = "enabled",
  appearance = "card",
  decreaseLabel,
  increaseLabel,
  onChange,
}: NumberStepperProps) {
  const enabled = state === "enabled";
  const icon = appearance === "row" ? "chevronRightThin" : "chevronRightBold";
  const iconSize = appearance === "row" ? "xs" : "sm";

  return (
    <div className={numberStepperVariants({ appearance })}>
      <div className="min-w-0 flex-1">
        <Text as="span" size="small" weight="medium" variant="secondary">
          {label}
        </Text>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={decreaseLabel}
          disabled={!enabled || value <= min}
          className={numberStepperButtonVariants({ appearance })}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <span className="rotate-180">
            <Icon name={icon} size={iconSize} />
          </span>
        </button>
        <span className={numberStepperValueVariants({ appearance })}>{display ?? value}</span>
        <button
          type="button"
          aria-label={increaseLabel}
          disabled={!enabled || value >= max}
          className={numberStepperButtonVariants({ appearance })}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Icon name={icon} size={iconSize} />
        </button>
      </div>
    </div>
  );
}
