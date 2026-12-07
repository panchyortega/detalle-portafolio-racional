import { MOVEMENT_STATUS_FILTER, MOVEMENT_TYPE } from "@racional/api/movements";
import { Button, Currency, formatCurrency, Text } from "@racional/ui";
import { track } from "@/modules/analytics";
import { useLiveMovements } from "@/modules/movements/hooks/use-live-movements";
import {
  COMPLETED_DEPOSIT_TYPES,
  OPERATIONS_COPY,
  REPEAT_LAST_DEPOSIT_CONTENT_ID,
} from "@/modules/portfolios/operations/constants/operations";

interface LastDepositHintProps {
  portfolioId: string;
  onRepeat: (amount: number) => void;
}

export function LastDepositHint({ portfolioId, onRepeat }: LastDepositHintProps) {
  const movements = useLiveMovements({
    portfolioId,
    types: COMPLETED_DEPOSIT_TYPES,
    status: MOVEMENT_STATUS_FILTER.COMPLETE,
  });
  const lastDeposit = movements.find((movement) => movement.type === MOVEMENT_TYPE.DEPOSIT);

  if (!lastDeposit || lastDeposit.currency !== Currency.CLP) return null;

  return (
    // Prototipo: "Último depósito" con el monto debajo y un botón Repetir a la derecha.
    <div className="flex items-center gap-3 border-t border-border-primary pt-4">
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Text as="span" size="small" variant="secondary">
          {OPERATIONS_COPY.lastDeposit}
        </Text>
        <Text as="span" size="small" weight="medium">
          {formatCurrency(lastDeposit.amount, lastDeposit.currency)}
        </Text>
      </span>
      <Button
        variant="secondary"
        size="small"
        aria-label={OPERATIONS_COPY.repeatLastDepositLabel}
        onClick={() => {
          track("select_content", {
            content_type: "deposit_shortcut",
            content_id: REPEAT_LAST_DEPOSIT_CONTENT_ID,
          });
          onRepeat(lastDeposit.amount);
        }}
      >
        {OPERATIONS_COPY.repeatLastDeposit}
      </Button>
    </div>
  );
}
