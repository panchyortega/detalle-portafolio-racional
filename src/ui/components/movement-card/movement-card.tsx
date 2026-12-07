import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Currency, formatCurrency } from "../../lib/currency";
import { Icon, type IconName } from "../icons/icons";
import { Text } from "../text/text";
import {
  DEFAULT_MOVEMENT_DOT_COLOR,
  MASKED_AMOUNT,
  MOVEMENT_DOT_COLOR,
  MOVEMENT_DOT_PENDING_FILL,
  MovementStatus,
  type MovementType,
} from "./movement-card.constants";

export interface MovementCardProps
  extends Omit<ComponentProps<"div">, "className"> {
  label: string;
  labelIcon?: IconName;
  leading?: ReactNode;
  date: string;
  amount: number;
  currency: Currency;
  type: MovementType;
  status: MovementStatus;
  amountVisibility?: "shown" | "masked";
  amountTone?: "primary" | "positive";
  details?: readonly string[];
  layout?: "list" | "compact" | "table";
}

export function MovementCard({
  label,
  labelIcon,
  leading,
  date,
  amount,
  currency,
  type,
  status,
  amountVisibility = "shown",
  amountTone = "primary",
  details,
  layout = "list",
  ...props
}: MovementCardProps) {
  const dot = MOVEMENT_DOT_COLOR[type] ?? DEFAULT_MOVEMENT_DOT_COLOR;
  const dotClassName = cn(
    "shrink-0 rounded-full border-2",
    layout === "compact" ? "size-3.5" : "size-4",
    dot.border,
    status === MovementStatus.COMPLETE ? dot.fill : MOVEMENT_DOT_PENDING_FILL,
  );
  const formattedAmount =
    amountVisibility === "masked" ? MASKED_AMOUNT : formatCurrency(amount, currency);

  if (layout === "table") {
    return (
      <div
        className="-mx-2 flex cursor-pointer items-center gap-4 rounded-lg px-2 py-4 hover:bg-background-secondary max-sm:gap-3 max-sm:py-3"
        {...props}
      >
        <span className="w-30 shrink-0 max-sm:hidden">
          <Text size="small">{date}</Text>
        </span>
        {leading ?? <span className={dotClassName} />}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex min-w-0 items-center gap-1.5">
            <Text size="small" overflow="truncate">
              {label}
            </Text>
            {labelIcon ? <Icon name={labelIcon} size="xs" tone="secondary" /> : null}
          </span>
          <span className="sm:hidden">
            <Text size="xsmall" variant="secondary">
              {date}
            </Text>
          </span>
        </span>
        {details?.map((detail, index) => (
          <span key={index} className="hidden w-36 shrink-0 @3xl:block">
            <Text size="small" overflow="truncate">
              {detail}
            </Text>
          </span>
        ))}
        <span className={cn("shrink-0 text-right", details ? "w-36 max-sm:w-auto" : undefined)}>
          <Text size="small" variant={amountTone}>
            {formattedAmount}
          </Text>
        </span>
      </div>
    );
  }

  const isList = layout === "list";
  return (
    <div
      className={cn(
        "flex cursor-pointer items-center justify-between rounded-lg hover:bg-background-secondary",
        isList ? "gap-4 px-4 py-4" : "-mx-2 gap-3 px-2 py-2.5",
      )}
      {...props}
    >
      <div className={cn("flex min-w-0 flex-1 items-center", isList ? "gap-4" : "gap-3")}>
        {leading ?? <span className={dotClassName} />}
        <div className={cn("flex min-w-0 flex-col", isList ? "gap-1" : "gap-0.5")}>
          <span className="flex items-center gap-1.5">
            <Text size="small" weight={isList ? "medium" : undefined}>
              {label}
            </Text>
            {labelIcon ? <Icon name={labelIcon} size="xs" tone="secondary" /> : null}
          </span>
          {date ? (
            <span className={isList ? "@md:hidden" : undefined}>
              <Text size={isList ? "small" : "xsmall"} variant={isList ? "secondary" : "tertiary"}>
                {date}
              </Text>
            </span>
          ) : null}
        </div>
      </div>
      {isList ? (
        <span className="hidden flex-1 @md:block">
          <Text size="small" variant="secondary">
            {date}
          </Text>
        </span>
      ) : null}
      <Text size="small" variant={amountTone}>
          {formattedAmount}
        </Text>
    </div>
  );
}
