import { TextLink } from "@racional/ui";
import { DEPOSIT_COPY, START_HINT_AMOUNT_CLP } from "@/modules/deposit/constants/deposit";

export function DepositStartHint({ onPick }: { onPick: (amount: number) => void }) {
  return (
    <TextLink size="small" onClick={() => onPick(START_HINT_AMOUNT_CLP)}>
      {DEPOSIT_COPY.startHint}
    </TextLink>
  );
}
