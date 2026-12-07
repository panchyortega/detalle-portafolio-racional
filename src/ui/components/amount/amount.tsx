import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { AMOUNT_SIZE_CLASS, type AmountSize } from "./amount-size";
import { RollingDigits } from "./rolling-digits";

export interface AmountProps extends Omit<ComponentProps<"p">, "className" | "children"> {
  value: string;
  size?: AmountSize;
  as?: "p" | "span";
  digits?: "static" | "rolling";
  tone?: "primary" | "secondary" | "positive" | "negative";
}

const TONE_CLASS = {
  primary: "text-content-primary",
  secondary: "text-content-secondary",
  positive: "text-content-positive",
  negative: "text-content-negative",
} as const;

function splitCurrency(value: string) {
  const separator = value.indexOf(" ");
  if (separator === -1) return { currency: "", number: value };
  return { currency: value.slice(0, separator + 1), number: value.slice(separator + 1) };
}

export function Amount({
  value,
  size = "medium",
  as: Component = "p",
  digits = "static",
  tone = "primary",
  ...props
}: AmountProps) {
  const { currency, number } = splitCurrency(value);

  return (
    <Component
      className={cn(
        "font-medium",
        TONE_CLASS[tone],
        AMOUNT_SIZE_CLASS[size],
      )}
      {...props}
    >
      {currency ? (
        <span className={tone === "primary" ? "text-content-secondary" : undefined}>{currency}</span>
      ) : null}
      {digits === "rolling" ? <RollingDigits value={number} /> : number}
    </Component>
  );
}
