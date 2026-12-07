import { Button, Text } from "@racional/ui";
import {
  OPERATION_LOCKED_COPY,
  type SellOperation,
} from "@/modules/portfolios/operations/constants/operations";

interface OperationLockedProps {
  operation: SellOperation;
}

export function OperationLocked({ operation }: OperationLockedProps) {
  const copy = OPERATION_LOCKED_COPY[operation];

  return (
    <div className="flex flex-col gap-4">
      <Text size="xsmall" variant="tertiary">
        {copy.hint}
      </Text>
      <Button size="medium" width="wide" disabled>
        {copy.action}
      </Button>
    </div>
  );
}
