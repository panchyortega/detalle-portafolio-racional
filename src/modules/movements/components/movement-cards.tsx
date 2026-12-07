import type { RecentMovement } from "@racional/api/movements";
import { MovementCard } from "@racional/ui";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { useMovementNavigation } from "@/modules/movements/hooks/use-movement-navigation";
import { rowDate } from "@/modules/movements/utils/row-date";

interface MovementCardsProps {
  movements: RecentMovement[];
  layout?: "compact" | "table";
}

export function MovementCards({ movements, layout = "compact" }: MovementCardsProps) {
  const { openMovement } = useMovementNavigation();
  const hidden = useBalanceHidden();

  return (
    <div className="flex flex-col">
      {movements.map((movement) => (
        <div key={movement.id} className={layout === "table" ? undefined : "grid h-16 items-center"}>
          <MovementCard
            label={movement.label}
            labelIcon={movement.fromRecurring ? "recurring" : undefined}
            date={rowDate(movement)}
            amount={movement.amount}
            currency={movement.currency}
            type={movement.type}
            status={movement.status}
            layout={layout}
            amountVisibility={hidden ? "masked" : "shown"}
            onClick={() => openMovement(movement)}
          />
        </div>
      ))}
    </div>
  );
}
