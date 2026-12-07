import {
  useMovementsInfinite,
  usePendingMovements,
  type MovementsListParams,
  type RecentMovement,
} from "@racional/api/movements";
import { OPTIMISTIC_MOVEMENT_POLL_MS } from "@/modules/movements/constants/movements";
import { useOptimisticMovements } from "@/modules/movements/store/optimistic-movements.store";
import { mergeOptimistic } from "@/modules/movements/utils/merge-optimistic";

const NO_OPTIMISTIC: RecentMovement[] = [];

function pollWhile(optimistic: RecentMovement[]): number | undefined {
  return optimistic.length > 0 ? OPTIMISTIC_MOVEMENT_POLL_MS : undefined;
}

export function useLiveMovementsPage(params: MovementsListParams) {
  const stored = useOptimisticMovements(params.portfolioId);
  const optimistic = params.assetId ? NO_OPTIMISTIC : stored;
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } =
    useMovementsInfinite(params, pollWhile(optimistic));
  return {
    data: mergeOptimistic(data, optimistic),
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  };
}

export function useLiveMovements(params: MovementsListParams): RecentMovement[] {
  return useLiveMovementsPage(params).data;
}

export function useLivePendingMovements(): RecentMovement[] {
  const optimistic = useOptimisticMovements();
  const { data } = usePendingMovements(pollWhile(optimistic));
  return mergeOptimistic(data, optimistic);
}
