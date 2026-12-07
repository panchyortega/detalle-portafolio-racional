import { SORT_DIRECTION, type TableSort } from "@/modules/table-sort/constants/table-sort";

export function sortRows<Row, Column extends string>(
  rows: readonly Row[],
  sort: TableSort<Column>,
  valueOf: (row: Row, column: Column) => number | undefined,
): Row[] {
  const sign = sort.direction === SORT_DIRECTION.ASC ? 1 : -1;
  return [...rows].sort((a, b) => {
    const left = valueOf(a, sort.column);
    const right = valueOf(b, sort.column);
    if (left === undefined || right === undefined) {
      if (left === right) return 0;
      return left === undefined ? 1 : -1;
    }
    return sign * (left - right);
  });
}
