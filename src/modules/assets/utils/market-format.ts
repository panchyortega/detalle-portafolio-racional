import { currencyPrefix, formatCurrency, type Currency } from "@racional/ui";

const LOCALE = "es-CL";
const TRILLION = 1e12;
const BILLION = 1e9;
const MILLION = 1e6;
const THOUSAND = 1e3;
const PERCENT_SCALE = 100;

const decimals = (digits: number) =>
  new Intl.NumberFormat(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits });

const twoDecimals = decimals(2);

const fixedTwo = (value: number) => value.toFixed(2).replace(".", ",");
const appCount = new Intl.NumberFormat("es-ES");

function scaled(value: number, units: readonly (readonly [number, string])[]): string | null {
  const unit = units.find(([threshold]) => value >= threshold);
  return unit ? `${fixedTwo(value / unit[0])}${unit[1]}` : null;
}

const CAP_UNITS = [[TRILLION, "T"], [BILLION, "B"], [MILLION, "M"]] as const;
const VOLUME_UNITS = [[BILLION, "B"], [MILLION, "M"], [THOUSAND, "K"]] as const;
const COMPACT_UNITS = [[TRILLION, "T"], ...VOLUME_UNITS] as const;

function compact(value: number): string {
  return scaled(value, COMPACT_UNITS) ?? twoDecimals.format(value);
}

export function formatMarketCap(value: number, currency: Currency): string {
  return `${currency} ${scaled(value, CAP_UNITS) ?? appCount.format(value)}`;
}

export function formatVolume(value: number): string {
  return scaled(value, VOLUME_UNITS) ?? value.toString();
}

export function formatCount(value: number): string {
  return appCount.format(value);
}

export function formatFixed(value: number): string {
  return fixedTwo(value);
}

export function formatFixedPercent(value: number): string {
  return `${fixedTwo(value)}%`;
}

export function formatMoney(value: number, currency: Currency): string {
  return formatCurrency(value, currency);
}

export function formatQuotePrice(value: number, currency: Currency): string {
  return `${currencyPrefix(currency)}${twoDecimals.format(value)}`;
}

export function formatCompactMoney(value: number, currency: Currency): string {
  const sign = value < 0 ? "-" : "";
  return `${sign}${currencyPrefix(currency)}${compact(Math.abs(value))}`;
}

const upToTwoDecimals = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 2 });

export function formatPlainMoney(value: number, currency: Currency): string {
  return `${currencyPrefix(currency)}${upToTwoDecimals.format(value)}`;
}

export function formatCompactNumber(value: number): string {
  return compact(value);
}

export function formatSignedPercent(value: number): string {
  const sign = value >= 0 ? "+" : "-";
  return `${sign}${twoDecimals.format(Math.abs(value))}%`;
}

export function formatRatio(value: number): string {
  return twoDecimals.format(value);
}

export function formatPercentValue(value: number): string {
  return `${twoDecimals.format(value)}%`;
}

export function formatFractionPercent(value: number): string {
  return formatPercentValue(value * PERCENT_SCALE);
}

export function formatSignedMoney(value: number, currency: Currency): string {
  const sign = value >= 0 ? "+" : "-";
  return `${sign}${formatCurrency(Math.abs(value), currency)}`;
}
