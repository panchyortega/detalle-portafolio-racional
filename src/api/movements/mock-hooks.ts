import { useScenario } from "@/scenario/store";
import { movementsFor } from "@/scenario/data";
import type { MovementsListParams } from "./movements-constants";

export function useMovementsInfinite(params: MovementsListParams, _pollMs?: number) {
  const state = useScenario((s) => s);
  const data = movementsFor(state).filter((movement) => {
    if (params.status === "complete" && movement.status !== "complete") return false;
    if (params.status === "pending" && movement.status !== "pending") return false;
    if (params.types && !params.types.includes(movement.type)) return false;
    return true;
  });
  return {
    data,
    fetchNextPage: () => Promise.resolve(),
    hasNextPage: false,
    isFetchingNextPage: false,
    isFetchNextPageError: false,
  };
}

export function usePendingMovements(_pollMs?: number) {
  const state = useScenario((s) => s);
  return { data: movementsFor(state).filter((movement) => movement.status === "pending") };
}
