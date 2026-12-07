import {
  DEFAULT_POSITIONS_SORT,
  POSITIONS_SORT_COLUMN,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { createSortStore } from "@/modules/table-sort/store/create-sort-store";

const positionsSortStore = createSortStore({
  storageKey: "racional.portfolio-positions-sort",
  columns: POSITIONS_SORT_COLUMN,
  defaultSort: DEFAULT_POSITIONS_SORT,
});

export const togglePositionsSort = positionsSortStore.toggleSort;

export const usePositionsSort = positionsSortStore.useSort;
