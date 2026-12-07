import { useMemo } from "react";
import { useScenario } from "@/scenario/store";
import { movementsFor } from "@/scenario/data";
import type { MovementsListParams } from "./movements-constants";

const noop = () => Promise.resolve();

export function useMovementsInfinite(params: MovementsListParams, _pollMs?: number) {
  const state = useScenario((s) => s);
  const { status, types } = params;
  const typesKey = types?.join(",") ?? "";
  return useMemo(() => {
    const data = movementsFor(state).filter((movement) => {
      if (status === "complete" && movement.status !== "complete") return false;
      if (status === "pending" && movement.status !== "pending") return false;
      if (typesKey && !typesKey.split(",").includes(movement.type)) return false;
      return true;
    });
    return { data, fetchNextPage: noop, hasNextPage: false, isFetchingNextPage: false, isFetchNextPageError: false };
  }, [state, status, typesKey]);
}

export function usePendingMovements(_pollMs?: number) {
  const state = useScenario((s) => s);
  return useMemo(() => ({ data: movementsFor(state).filter((movement) => movement.status === "pending") }), [state]);
}
