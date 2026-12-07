import { useId, type ComponentProps, type ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { InputHint } from "./input-hint";
import {
  inputContainerVariants,
  inputFieldVariants,
  inputLabelVariants,
  inputTrailingLabelVariants,
} from "./input.variants";

export interface InputProps
  extends Omit<ComponentProps<"input">, "size" | "className">,
    VariantProps<typeof inputContainerVariants> {
  align?: VariantProps<typeof inputFieldVariants>["align"];
  label?: string;
  hint?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  trailingLabel?: string;
}

function hintState(
  state: InputProps["state"],
): "negative" | "positive" | "warning" | "default" {
  switch (state) {
    case "error":
      return "negative";
    case "positive":
      return "positive";
    case "warning":
      return "warning";
    default:
      return "default";
  }
}

export function Input({
  variant,
  size,
  state,
  align,
  label,
  hint,
  leading,
  trailing,
  trailingLabel,
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label ? (
        <label htmlFor={inputId} className={inputLabelVariants({ size })}>
          {label}
        </label>
      ) : null}
      <div className={inputContainerVariants({ variant, size, state })}>
        {leading ? (
          <span className="flex items-center self-stretch px-2 text-content-primary">
            {leading}
          </span>
        ) : null}
        <input id={inputId} className={inputFieldVariants({ size, align })} {...props} />
        {trailingLabel ? (
          <span className={inputTrailingLabelVariants({ size })}>
            {trailingLabel}
          </span>
        ) : null}
        {trailing ? (
          <span className="flex items-center self-stretch px-2 text-content-primary">
            {trailing}
          </span>
        ) : null}
      </div>
      {hint ? (
        <InputHint state={hintState(state)}>{hint}</InputHint>
      ) : null}
    </div>
  );
}
