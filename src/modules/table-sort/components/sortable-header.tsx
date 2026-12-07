import { Icon, TextLink } from "@racional/ui";
import { type AriaSort, SORT_DIRECTION, type TableSort } from "@/modules/table-sort/constants/table-sort";

export function ariaSortFor<Column extends string>(sort: TableSort<Column>, column: Column): AriaSort {
  if (sort.column !== column) return "none";
  return sort.direction === SORT_DIRECTION.ASC ? "ascending" : "descending";
}

interface SortableHeaderProps<Column extends string> {
  label: string;
  column: Column;
  sort: TableSort<Column>;
  onSort: (column: Column) => void;
}

export function SortableHeader<Column extends string>({
  label,
  column,
  sort,
  onSort,
}: SortableHeaderProps<Column>) {
  const ariaSort = ariaSortFor(sort, column);
  return (
    <TextLink variant="inherit" decoration="none" size="small" onClick={() => onSort(column)}>
      <span className="relative inline-flex items-center align-middle whitespace-nowrap">
        {ariaSort === "none" ? null : (
          <span className="absolute top-1/2 right-full mr-1 -translate-y-1/2" aria-hidden="true">
            <Icon name={ariaSort === "ascending" ? "arrowUp" : "arrowDown"} size="sm" />
          </span>
        )}
        {label}
      </span>
    </TextLink>
  );
}
