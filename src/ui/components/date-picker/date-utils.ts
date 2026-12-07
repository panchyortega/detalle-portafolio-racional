import { DATE_PICKER_LOCALE, DAYS_PER_WEEK } from "./date-picker.constants";

const DATE_VALUE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseDateValue(value: string): Date | null {
  const match = DATE_VALUE.exec(value);
  if (!match) return null;
  const [, year, month, day] = match;
  return new Date(Number(year), Number(month) - 1, Number(day));
}

export function toDateValue(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

export function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function mondayOffset(date: Date): number {
  return (date.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;
}

export function calendarDays(month: Date, cells: number): Date[] {
  const first = startOfMonth(month);
  const start = new Date(first.getFullYear(), first.getMonth(), 1 - mondayOffset(first));
  return Array.from({ length: cells }, (_, index) => {
    return new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
  });
}

const dayFormatter = new Intl.DateTimeFormat(DATE_PICKER_LOCALE, {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const longFormatter = new Intl.DateTimeFormat(DATE_PICKER_LOCALE, {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatDay(date: Date): string {
  return dayFormatter.format(date);
}

const monthNameFormatter = new Intl.DateTimeFormat(DATE_PICKER_LOCALE, { month: "long" });

export function monthNames(): string[] {
  return Array.from({ length: 12 }, (_, index) => {
    const label = monthNameFormatter.format(new Date(2000, index, 1));
    return label.charAt(0).toUpperCase() + label.slice(1);
  });
}

export function setMonthOfYear(date: Date, monthIndex: number): Date {
  return new Date(date.getFullYear(), monthIndex, 1);
}

export function setYear(date: Date, year: number): Date {
  return new Date(year, date.getMonth(), 1);
}

export function yearRange(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}

export function formatLongDay(date: Date): string {
  return longFormatter.format(date);
}
