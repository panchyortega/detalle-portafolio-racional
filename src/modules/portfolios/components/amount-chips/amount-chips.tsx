import { Chip, formatCurrency, type Currency } from "@racional/ui";
import { FLOW_COPY } from "@/modules/portfolios/constants/portfolios";

interface AmountChipsProps {
  amounts: number[];
  currency: Currency;
  value: number;
  onSelect: (amount: number) => void;
  onTotal?: () => void;
}

export function AmountChips({ amounts, currency, value, onSelect, onTotal }: AmountChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {amounts.map((amount) => (
        <Chip
          key={amount}
          state={value === amount ? "selected" : "default"}
          onClick={() => onSelect(amount)}
        >
          {formatCurrency(amount, currency)}
        </Chip>
      ))}
      {onTotal ? <Chip onClick={onTotal}>{FLOW_COPY.total}</Chip> : null}
    </div>
  );
}
