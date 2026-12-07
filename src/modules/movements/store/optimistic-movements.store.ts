import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import type { RecentMovement } from "@racional/api/movements";
import { OPTIMISTIC_MOVEMENT_TTL_MS } from "@/modules/movements/constants/movements";

export interface OptimisticMovement {
  movement: RecentMovement;
  portfolioId?: string;
  expiresAt: number;
}

const optimisticStore = new Store<OptimisticMovement[]>([]);

export function addOptimisticMovement(movement: RecentMovement, portfolioId?: string): void {
  optimisticStore.setState((items) => [
    { movement, portfolioId, expiresAt: Date.now() + OPTIMISTIC_MOVEMENT_TTL_MS },
    ...items.filter((item) => item.movement.id !== movement.id),
  ]);
}

export function useOptimisticMovements(portfolioId?: string): RecentMovement[] {
  return useSelector(optimisticStore, (items) =>
    items
      .filter((item) => item.expiresAt > Date.now())
      .filter((item) => portfolioId === undefined || item.portfolioId === portfolioId)
      .map((item) => item.movement),
  );
}
