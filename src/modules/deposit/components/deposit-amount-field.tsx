import { DEPOSIT_QUICK_AMOUNTS_CLP } from "@/modules/deposit/constants/deposit";
import { DepositStartHint } from "@/modules/deposit/components/deposit-start-hint";
import type { DepositOperationModel } from "@/modules/deposit/hooks/use-deposit-operation";
import { ClpAmountField } from "@/modules/portfolios/components/clp-amount-field/clp-amount-field";
import { FLOW_COPY } from "@/modules/portfolios/constants/portfolios";

interface DepositAmountFieldProps {
  operation: DepositOperationModel;
  quickAmounts?: number[];
  startHint?: "shown" | "hidden";
  appearance?: "field" | "display";
  quick?: "always" | "narrow";
}

export function DepositAmountField({
  operation,
  quickAmounts = DEPOSIT_QUICK_AMOUNTS_CLP,
  startHint = "hidden",
  appearance,
  quick,
}: DepositAmountFieldProps) {
  return (
    <operation.form.Field name="amount">
      {(field) => (
        <>
          <ClpAmountField
            label={FLOW_COPY.amount}
            value={field.state.value}
            onChange={field.handleChange}
            placeholder={FLOW_COPY.amountPlaceholder}
            error={operation.error}
            quickAmounts={quickAmounts}
            onQuick={field.handleChange}
            appearance={appearance}
            quick={quick}
          />
          {startHint === "shown" && field.state.value === null ? (
            <DepositStartHint onPick={field.handleChange} />
          ) : null}
        </>
      )}
    </operation.form.Field>
  );
}
