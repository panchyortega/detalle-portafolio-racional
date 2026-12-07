import { QueryBoundary } from "@/lib/query-boundary";
import { DEPOSIT_SOURCES } from "@/modules/analytics";
import { useDepositEntry } from "@/modules/deposit/hooks/use-deposit-entry";
import { DepositOperationForm } from "@/modules/deposit/components/deposit-operation-form";
import { LastDepositHint } from "@/modules/portfolios/operations/components/last-deposit-hint";
import { OPERATIONS_COPY } from "@/modules/portfolios/operations/constants/operations";
import { useDepositOperation } from "@/modules/deposit/hooks/use-deposit-operation";

interface DepositOperationProps {
  portfolioId: string;
}

export function DepositOperation({ portfolioId }: DepositOperationProps) {
  const goToDeposit = useDepositEntry(DEPOSIT_SOURCES.PORTFOLIO_DETAIL);
  const operation = useDepositOperation({
    destination: "complete",
    onContinue: (amount) => void goToDeposit({ portfolioId, amount }),
  });

  return (
    <div className="flex flex-col gap-4">
      <DepositOperationForm operation={operation} submitLabel={OPERATIONS_COPY.deposit} />
      <QueryBoundary fallback={null}>
        <LastDepositHint
          portfolioId={portfolioId}
          onRepeat={(amount) => operation.form.setFieldValue("amount", amount)}
        />
      </QueryBoundary>
    </div>
  );
}
