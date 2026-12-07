import { useId, type ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { checkboxVariants } from "../checkbox/checkbox.variants";
import { Icon } from "../icons/icons";
import { inputLabelVariants } from "../input/input.variants";
import { Text } from "../text/text";
import {
  selectContentVariants,
  selectItemVariants,
  selectTriggerVariants,
} from "./select.variants";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
  description?: string;
  trailing?: string;
  leading?: ReactNode;
}

interface SelectBaseProps<T extends string> extends VariantProps<typeof selectTriggerVariants> {
  options: SelectOption<T>[];
  placeholder: string;
  label?: string;
  name?: string;
}

interface SingleSelectProps<T extends string> extends SelectBaseProps<T> {
  selection?: "single";
  value: T | "";
  onValueChange: (value: T) => void;
}

interface MultipleSelectProps<T extends string> extends SelectBaseProps<T> {
  selection: "multiple";
  value: T[];
  onValueChange: (value: T[]) => void;
}

export type SelectProps<T extends string> = SingleSelectProps<T> | MultipleSelectProps<T>;

export function Select<T extends string>(props: SelectProps<T>) {
  const { options, placeholder, label, size, state, name } = props;
  const triggerId = useId();
  const multiple = props.selection === "multiple";
  const singleValue = props.selection !== "multiple" && props.value !== "" ? props.value : null;
  const isChecked = (value: T) => props.selection === "multiple" && props.value.includes(value);
  const selectedOptions = (selected: T | T[] | null) =>
    options.filter((option) =>
      Array.isArray(selected) ? selected.includes(option.value) : option.value === selected,
    );

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label ? (
        <label htmlFor={triggerId} className={inputLabelVariants({ size })}>
          {label}
        </label>
      ) : null}
      <SelectPrimitive.Root
        items={options}
        multiple={multiple}
        value={props.selection === "multiple" ? props.value : singleValue}
        onValueChange={(next: T | T[] | null) => {
          if (props.selection === "multiple") {
            if (Array.isArray(next)) props.onValueChange(next);
            return;
          }
          if (next !== null && !Array.isArray(next)) props.onValueChange(next);
        }}
        name={name}
        disabled={state === "disabled"}
      >
        <SelectPrimitive.Trigger
          id={triggerId}
          className={selectTriggerVariants({ size, state })}
          aria-label={label ?? placeholder}
        >
          <SelectPrimitive.Value className="min-w-0 truncate">
            {(selected: T | T[] | null) => {
              const chosen = selectedOptions(selected);
              if (chosen.length === 0) return placeholder;
              if (chosen.length > 1) {
                return <span className="truncate">{chosen.map((option) => option.label).join(", ")}</span>;
              }
              return (
                <span className="flex min-w-0 items-center gap-3">
                  {chosen[0]?.leading}
                  <span className="truncate">{chosen[0]?.label}</span>
                </span>
              );
            }}
          </SelectPrimitive.Value>
          <SelectPrimitive.Icon className="shrink-0">
            <Icon name="chevronDown" size="md" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Positioner
            alignItemWithTrigger={false}
            sideOffset={8}
            className="isolate z-50"
          >
            <SelectPrimitive.Popup className={selectContentVariants()}>
              <SelectPrimitive.List className="max-h-80 overflow-y-auto p-1">
                {options.map((option) => (
                  <SelectPrimitive.Item
                    key={option.value}
                    value={option.value}
                    className={selectItemVariants({ size })}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      {option.leading}
                      <div className="flex min-w-0 flex-col">
                        <SelectPrimitive.ItemText className="break-words">
                          {option.label}
                        </SelectPrimitive.ItemText>
                        {option.description ? (
                          <Text size="small" variant="secondary">
                            {option.description}
                          </Text>
                        ) : null}
                      </div>
                    </div>
                    {option.trailing ? (
                      <span className="shrink-0 whitespace-nowrap">
                        <Text as="span" size="small" weight="medium">
                          {option.trailing}
                        </Text>
                      </span>
                    ) : null}
                    {multiple ? (
                      <span
                        className={checkboxVariants()}
                        data-checked={isChecked(option.value) ? "" : undefined}
                      >
                        <SelectPrimitive.ItemIndicator>
                          <Icon name="check" size="xs" strokeWidth={3} />
                        </SelectPrimitive.ItemIndicator>
                      </span>
                    ) : (
                      <SelectPrimitive.ItemIndicator>
                        <Icon name="check" size="sm" />
                      </SelectPrimitive.ItemIndicator>
                    )}
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.List>
            </SelectPrimitive.Popup>
          </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </div>
  );
}
