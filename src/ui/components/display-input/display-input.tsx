import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { displayInputVariants } from "./display-input.variants";

export interface DisplayInputProps
  extends Omit<ComponentProps<"input">, "className" | "size" | "value">,
    VariantProps<typeof displayInputVariants> {
  value: string;
  suffix?: string;
}

export function DisplayInput({ value, suffix, tone, type = "text", ...props }: DisplayInputProps) {
  return (
    <span className={displayInputVariants({ tone })}>
      <input
        type={type}
        value={value}
        className="w-(--display-input-width) min-w-[1ch] bg-transparent text-center outline-none"
        style={{ "--display-input-width": `${Math.max(value.length, 1) + 0.5}ch` }}
        {...props}
      />
      {suffix ? <span>{suffix}</span> : null}
    </span>
  );
}
