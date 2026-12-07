import { useDepositAmountForm } from "@/modules/deposit/hooks/use-deposit-amount-form";

interface DepositOperationOptions {
  destination: "complete" | "incomplete";
  initialAmount?: number;
  onContinue: (amount: number) => void;
}

export function useDepositOperation({ destination, initialAmount, onContinue }: DepositOperationOptions) {
  const input = useDepositAmountForm(initialAmount);
  const ready = destination === "complete" && input.valid;

  return {
    form: input.form,
    error: input.error,
    submitAvailability: ready ? "enabled" : "disabled",
    submit: () => {
      if (ready) input.submit(onContinue);
    },
  } as const;
}

export type DepositOperationModel = ReturnType<typeof useDepositOperation>;
