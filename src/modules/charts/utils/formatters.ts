import { currencyPrefix, formatCurrency, type Currency } from "@racional/ui";

const LOCALE = "es-CL";

const yearFormatter = new Intl.DateTimeFormat(LOCALE, { year: "numeric" });

export function makeValueFormatter(currency: Currency) {
  return (value: number) => formatCurrency(value, currency);
}

export function makeAxisFormatter(currency: Currency) {
  const formatter = new Intl.NumberFormat(LOCALE, {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  return (value: number) => `${currencyPrefix(currency)}${formatter.format(value)}`;
}

export const AXIS_MAX_DECIMALS = 2;

const unitOf = (value: number) => [1_000_000, 1_000].find((unit) => value >= unit) ?? 1;
const representable = (value: number, unit: number, digits: number) =>
  Math.abs(value / unit - Number((value / unit).toFixed(digits))) < 1e-9;

export function distinctAxisLabels(values: number[], currency: Currency): string[] {
  const distinct = (labels: string[]) => new Set(labels).size === values.length;
  const compact = values.map(makeAxisFormatter(currency));
  if (distinct(compact) && values.every((value) => representable(value, unitOf(value), 1))) {
    return compact;
  }

  const exact = (digits: number) =>
    values.map(
      (value) =>
        `${currencyPrefix(currency)}${value.toLocaleString(LOCALE, {
          minimumFractionDigits: digits,
          maximumFractionDigits: digits,
        })}`,
    );
  for (let digits = 0; digits < AXIS_MAX_DECIMALS; digits += 1) {
    const labels = exact(digits);
    if (distinct(labels) && values.every((value) => representable(value, 1, digits))) return labels;
  }
  return exact(AXIS_MAX_DECIMALS);
}

export function makeDateFormatter(intraday: boolean) {
  const options: Intl.DateTimeFormatOptions = intraday
    ? { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }
    : { day: "numeric", month: "short", year: "numeric" };
  const formatter = new Intl.DateTimeFormat(LOCALE, options);
  return (timestamp: number) => formatter.format(new Date(timestamp));
}

export function formatYear(timestamp: number): string {
  return yearFormatter.format(timestamp);
}
