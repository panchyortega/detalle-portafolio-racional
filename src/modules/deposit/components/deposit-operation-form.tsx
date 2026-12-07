import { Button } from "@racional/ui";
import type { DepositOperationModel } from "@/modules/deposit/hooks/use-deposit-operation";
import { DepositAmountField } from "./deposit-amount-field";

interface DepositOperationFormProps {
  operation: DepositOperationModel;
  submitLabel: string;
}

export function DepositOperationForm({ operation, submitLabel }: DepositOperationFormProps) {
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        operation.submit();
      }}
      className="flex flex-col gap-4"
    >
      <DepositAmountField
        operation={operation}
        appearance="display"
        quick="narrow"
      />
      <Button
        type="submit"
        width="full"
        disabled={operation.submitAvailability === "disabled"}
      >
        {submitLabel}
      </Button>
    </form>
  );
}
