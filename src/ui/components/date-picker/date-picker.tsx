import { useState } from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Icon } from "../icons/icons";
import { IconButton } from "../icon-button/icon-button";
import { inputContainerVariants, inputFieldVariants } from "../input/input.variants";
import { Popover } from "../popover/popover";
import { Text } from "../text/text";
import {
  CALENDAR_CELLS,
  WEEKDAY_LABELS,
  YEARS_AHEAD,
  YEARS_BEHIND,
} from "./date-picker.constants";
import { datePickerDayVariants, datePickerSelectVariants } from "./date-picker.variants";
import {
  addMonths,
  calendarDays,
  formatDay,
  formatLongDay,
  isSameDay,
  monthNames,
  parseDateValue,
  setMonthOfYear,
  setYear,
  startOfMonth,
  startOfToday,
  toDateValue,
  yearRange,
} from "./date-utils";

export interface DatePickerProps {
  value: string;
  onChange: (value: string) => void;
  "aria-label": string;
  placeholder?: string;
  range?: "any" | "future";
  size?: VariantProps<typeof inputContainerVariants>["size"];
  state?: VariantProps<typeof inputContainerVariants>["state"];
  previousMonthLabel?: string;
  nextMonthLabel?: string;
  monthLabel?: string;
  yearLabel?: string;
}

type DayState = NonNullable<VariantProps<typeof datePickerDayVariants>["state"]>;

function dayState(day: Date, month: Date, selected: Date | null, minDate: Date | null): DayState {
  if (selected && isSameDay(day, selected)) return "selected";
  if (minDate && day < minDate) return "disabled";
  if (day.getMonth() !== month.getMonth()) return "muted";
  return "default";
}

export function DatePicker({
  value,
  onChange,
  placeholder = "",
  range = "any",
  size,
  state,
  previousMonthLabel = "Mes anterior",
  nextMonthLabel = "Mes siguiente",
  monthLabel = "Mes",
  yearLabel = "Año",
  ...props
}: DatePickerProps) {
  const selected = parseDateValue(value);
  const today = startOfToday();
  const minDate = range === "future" ? today : null;
  const firstYear = today.getFullYear() - (range === "future" ? 0 : YEARS_BEHIND);
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => startOfMonth(selected ?? today));
  const days = calendarDays(month, CALENDAR_CELLS);

  const pick = (day: Date) => {
    onChange(toDateValue(day));
    setOpen(false);
  };

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      align="end"
      width="content"
      surface="solid"
      anchor={
        <button
          type="button"
          aria-label={props["aria-label"]}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className={cn(inputContainerVariants({ size, state }), "text-left outline-none")}
        >
          <span className={cn(inputFieldVariants({ size }), "truncate")}>
            <Text
              as="span"
              size="small"
              variant={selected ? "primary" : "secondary"}
              overflow="truncate"
            >
              {selected ? formatDay(selected) : placeholder}
            </Text>
          </span>
          <span className="flex items-center self-stretch px-2 text-content-primary">
            <Icon name="calendar" size="sm" />
          </span>
        </button>
      }
    >
      <div className="flex flex-col gap-3 p-3">
        <div className="flex items-center justify-between gap-2">
          <IconButton
            icon="arrowLeft"
            iconSize="sm"
            variant="ghost"
            size="sm"
            aria-label={previousMonthLabel}
            onClick={() => setMonth(addMonths(month, -1))}
          />
          <div className="flex items-center">
            <select
              aria-label={monthLabel}
              className={datePickerSelectVariants()}
              value={month.getMonth()}
              onChange={(event) => setMonth(setMonthOfYear(month, Number(event.target.value)))}
            >
              {monthNames().map((name, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </select>
            <select
              aria-label={yearLabel}
              className={datePickerSelectVariants()}
              value={month.getFullYear()}
              onChange={(event) => setMonth(setYear(month, Number(event.target.value)))}
            >
              {yearRange(firstYear, today.getFullYear() + YEARS_AHEAD).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <IconButton
            icon="arrowRight"
            iconSize="sm"
            variant="ghost"
            size="sm"
            aria-label={nextMonthLabel}
            onClick={() => setMonth(addMonths(month, 1))}
          />
        </div>
        <div className="grid grid-cols-7 gap-y-1">
          {WEEKDAY_LABELS.map((label, index) => (
            <span key={index} className="flex size-9 items-center justify-center">
              <Text as="span" size="xsmall" variant="tertiary" weight="medium">
                {label}
              </Text>
            </span>
          ))}
          {days.map((day) => {
            const dayStatus = dayState(day, month, selected, minDate);
            return (
              <button
                key={toDateValue(day)}
                type="button"
                disabled={dayStatus === "disabled"}
                aria-label={formatLongDay(day)}
                aria-pressed={dayStatus === "selected"}
                aria-current={isSameDay(day, today) ? "date" : undefined}
                className={datePickerDayVariants({
                  state: dayStatus,
                  emphasis: isSameDay(day, today) ? "today" : "default",
                })}
                onClick={() => pick(day)}
              >
                {day.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    </Popover>
  );
}
