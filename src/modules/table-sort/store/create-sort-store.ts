import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import { useHydrated } from "@tanstack/react-router";
import { z } from "zod";
import { SORT_DIRECTION, type TableSort } from "@/modules/table-sort/constants/table-sort";

interface SortStoreOptions<Column extends string> {
  storageKey: string;
  columns: Readonly<Record<string, Column>>;
  defaultSort: TableSort<Column>;
}

export function createSortStore<Column extends string>({
  storageKey,
  columns,
  defaultSort,
}: SortStoreOptions<Column>) {
  const schema = z.object({
    column: z.enum(columns),
    direction: z.enum(SORT_DIRECTION),
  });

  function readStoredSort(): TableSort<Column> {
    if (typeof window === "undefined") return defaultSort;
    try {
      const parsed = schema.safeParse(JSON.parse(window.localStorage.getItem(storageKey) ?? ""));
      return parsed.success ? parsed.data : defaultSort;
    } catch {
      return defaultSort;
    }
  }

  const store = new Store<TableSort<Column>>(readStoredSort());

  if (typeof window !== "undefined") {
    store.subscribe(() => {
      window.localStorage.setItem(storageKey, JSON.stringify(store.state));
    });
  }

  function toggleSort(column: Column): void {
    store.setState((current) => {
      if (current.column !== column) return { column, direction: SORT_DIRECTION.DESC };
      const direction =
        current.direction === SORT_DIRECTION.DESC ? SORT_DIRECTION.ASC : SORT_DIRECTION.DESC;
      return { column, direction };
    });
  }

  function useSort(): TableSort<Column> {
    const sort = useSelector(store, (state) => state);
    return useHydrated() ? sort : defaultSort;
  }

  return { toggleSort, useSort };
}
