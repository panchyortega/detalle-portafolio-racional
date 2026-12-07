import { Currency, Text } from "@racional/ui";
import { AmountChips } from "@/modules/portfolios/components/amount-chips/amount-chips";
import { ClpAmountInput } from "@/modules/portfolios/components/clp-amount-input/clp-amount-input";

export interface ClpAmountFieldProps {
  value: number | null;
  onChange: (value: number | null) => void;
  placeholder: string;
  quickAmounts: number[];
  onQuick: (value: number) => void;
  onTotal?: () => void;
  label?: string;
  available?: string;
  error?: string;
  appearance?: "field" | "display";
  quick?: "always" | "narrow";
}

export function ClpAmountField({
  value,
  onChange,
  placeholder,
  quickAmounts,
  onQuick,
  onTotal,
  label,
  available,
  error,
  appearance,
  quick = "always",
}: ClpAmountFieldProps) {
  return (
    <div className="flex flex-col gap-4">
      <ClpAmountInput
        label={label}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        hint={error}
        state={error ? "error" : "default"}
        appearance={appearance}
      />
      {available ? (
        <Text size="small" variant="secondary">
          {available}
        </Text>
      ) : null}
      <div className={quick === "narrow" ? "lg:hidden" : undefined}>
        <AmountChips
          amounts={quickAmounts}
          currency={Currency.CLP}
          value={value ?? 0}
          onSelect={onQuick}
          onTotal={onTotal}
        />
      </div>
    </div>
  );
}
