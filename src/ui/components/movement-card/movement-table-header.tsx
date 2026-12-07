import { cn } from "../../lib/cn";
import { Text } from "../text/text";

export interface MovementTableHeaderProps {
  date: string;
  label: string;
  details?: readonly string[];
  amount: string;
}

export function MovementTableHeader({ date, label, details, amount }: MovementTableHeaderProps) {
  return (
    <div className="-mx-2 flex items-center gap-4 px-2 pb-2">
      <span className="w-30 shrink-0 max-sm:hidden">
        <Text size="small" variant="secondary">
          {date}
        </Text>
      </span>
      <span className="min-w-0 flex-1">
        <Text size="small" variant="secondary">
          {label}
        </Text>
      </span>
      {details?.map((detail) => (
        <span key={detail} className="hidden w-36 shrink-0 @3xl:block">
          <Text size="small" variant="secondary">
            {detail}
          </Text>
        </span>
      ))}
      <span className={cn("shrink-0 text-right", details ? "w-36 max-sm:w-auto" : undefined)}>
        <Text size="small" variant="secondary">
          {amount}
        </Text>
      </span>
    </div>
  );
}
