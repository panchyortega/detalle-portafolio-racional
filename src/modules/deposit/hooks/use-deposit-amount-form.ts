import { useForm, useStore } from "@tanstack/react-form";
import { depositAmountError, isDepositAmountValid } from "@/modules/deposit/utils/deposit-amount";

interface DepositAmountValues {
  amount: number | null;
}

type DepositAmountErrors = {
  fields: { amount: string | undefined };
};

interface DepositAmountSubmitMeta {
  onValid: (amount: number) => void;
}

const NO_SUBMIT_ACTION: DepositAmountSubmitMeta = { onValid: () => undefined };

function depositAmountErrors(amount: number | null): DepositAmountErrors | undefined {
  const error = depositAmountError(amount);
  return error ? { fields: { amount: error } } : undefined;
}

export function useDepositAmountForm(initialAmount?: number) {
  const defaultValues: DepositAmountValues = { amount: initialAmount ?? null };
  const form = useForm({
    defaultValues,
    onSubmitMeta: NO_SUBMIT_ACTION,
    validators: {
      onChange: ({ value }) => depositAmountErrors(value.amount),
    },
    onSubmit: ({ value, meta }) => {
      if (isDepositAmountValid(value.amount)) meta.onValid(value.amount);
    },
  });
  const amount = useStore(form.store, (state) => state.values.amount);
  const error = useStore(form.store, (state) => {
    const meta = state.fieldMeta.amount;
    return meta?.isTouched ? meta.errors[0] : undefined;
  });

  return {
    form,
    amount,
    error,
    valid: isDepositAmountValid(amount),
    submit: (onValid: DepositAmountSubmitMeta["onValid"]) => void form.handleSubmit({ onValid }),
  };
}
