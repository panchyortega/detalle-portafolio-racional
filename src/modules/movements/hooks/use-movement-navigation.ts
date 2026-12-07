// Prototipo: la navegación a otras pantallas no está replicada.
import type { MovementType, RecentMovement } from "@racional/api/movements";
import type { MovementsSearch } from "@/modules/movements/constants/movements";

const noop = () => Promise.resolve();

export function useMovementNavigation() {
  return {
    goToMovementDetail: (_movementId: string, _type: MovementType) => noop(),
    openMovement: (_movement: RecentMovement) => noop(),
    goBack: noop,
    goDeposit: noop,
    goWithdraw: noop,
    goTransfer: noop,
    goToMovements: (_search: MovementsSearch) => noop(),
  };
}
