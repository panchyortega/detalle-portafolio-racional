import { MOVEMENT_STATUS_FILTER, MOVEMENT_TYPE } from "@racional/api/movements";
import { Currency, formatCurrency, RowButton, Text } from "@racional/ui";
import { track } from "@/modules/analytics";
import { useLiveMovements } from "@/modules/movements/hooks/use-live-movements";
import { rowDate } from "@/modules/movements/utils/row-date";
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
    <div className="border-t border-border-primary pt-2">
      <RowButton
        variant="plain"
        aria-label={OPERATIONS_COPY.repeatLastDepositLabel}
        onClick={() => {
          track("select_content", {
            content_type: "deposit_shortcut",
            content_id: REPEAT_LAST_DEPOSIT_CONTENT_ID,
          });
          onRepeat(lastDeposit.amount);
        }}
      >
        <span className="flex min-w-0 flex-1 flex-col">
          <Text as="span" size="small">
            {OPERATIONS_COPY.lastDeposit}
          </Text>
          <Text as="span" size="xsmall" variant="tertiary">
            {rowDate(lastDeposit)}
          </Text>
        </span>
        <span className="flex flex-col items-end">
          <Text as="span" size="small" weight="medium">
            {formatCurrency(lastDeposit.amount, lastDeposit.currency)}
          </Text>
          <Text as="span" size="xsmall" variant="tertiary">
            {OPERATIONS_COPY.repeatLastDeposit}
          </Text>
        </span>
      </RowButton>
    </div>
  );
}
