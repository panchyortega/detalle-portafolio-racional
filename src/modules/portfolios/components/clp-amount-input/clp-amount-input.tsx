import { Currency, Input, Text, type InputProps } from "@racional/ui";

const NON_DIGITS = /\D/g;

export interface ClpAmountInputProps {
  value: number | null;
  onChange: (value: number | null) => void;
  label?: string;
  trailingLabel?: string;
  hint?: string;
  state?: InputProps["state"];
  placeholder?: string;
  appearance?: "field" | "display";
}

function parseAmount(raw: string): number | null {
  const digits = raw.replace(NON_DIGITS, "");
  return digits ? Number(digits) : null;
}

export function ClpAmountInput({
  value,
  onChange,
  label,
  trailingLabel,
  hint,
  state,
  placeholder,
  appearance = "field",
}: ClpAmountInputProps) {
  const display = appearance === "display";

  return (
    <Input
      variant={display ? "display" : undefined}
      size={display ? "display" : "medium"}
      state={state}
      inputMode="numeric"
      label={display ? undefined : label}
      aria-label={display ? label : undefined}
      placeholder={display ? "0" : placeholder}
      leading={
        display ? (
          <Text as="span" size="large" weight="medium" variant="secondary">
            {Currency.CLP}
          </Text>
        ) : (
          <Text>{Currency.CLP}</Text>
        )
      }
      trailingLabel={trailingLabel}
      hint={hint}
      value={value === null ? "" : value.toLocaleString("es-CL")}
      onChange={(event) => onChange(parseAmount(event.target.value))}
    />
  );
}
