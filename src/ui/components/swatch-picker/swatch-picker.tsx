import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { swatchPickerItemVariants } from "./swatch-picker.variants";

export interface SwatchPickerOption<T extends string> {
  value: T;
  label: string;
  color: string;
}

export interface SwatchPickerProps<T extends string> {
  options: SwatchPickerOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function SwatchPicker<T extends string>({ options, value, onChange }: SwatchPickerProps<T>) {
  return (
    <ToggleGroup
      value={[value]}
      onValueChange={(next) => {
        const option = options.find((item) => item.value === next[0]);
        if (option) onChange(option.value);
      }}
      className="inline-flex items-center gap-3"
    >
      {options.map((option) => (
        <Toggle
          key={option.value}
          value={option.value}
          aria-label={option.label}
          style={{ "--swatch": option.color }}
          className={swatchPickerItemVariants()}
        />
      ))}
    </ToggleGroup>
  );
}
