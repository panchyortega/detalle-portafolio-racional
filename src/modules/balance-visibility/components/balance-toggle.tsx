import { IconButton } from "@racional/ui";
import {
  HIDE_BALANCE_LABEL,
  SHOW_BALANCE_LABEL,
} from "@/modules/balance-visibility/constants/balance-visibility.constants";
import {
  toggleBalanceHidden,
  useBalanceHidden,
} from "@/modules/balance-visibility/store/balance-visibility.store";

export function BalanceToggle() {
  const hidden = useBalanceHidden();

  return (
    <span className="inline-flex size-9 items-center justify-center">
      <IconButton
        variant="secondary"
        size="sm"
        iconSize="sm"
        icon={hidden ? "eye" : "eyeOff"}
        aria-label={hidden ? SHOW_BALANCE_LABEL : HIDE_BALANCE_LABEL}
        onClick={toggleBalanceHidden}
      />
    </span>
  );
}
