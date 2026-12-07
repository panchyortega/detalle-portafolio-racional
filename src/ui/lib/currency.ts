export const Currency = {
  CLP: "CLP",
  USD: "USD",
} as const;

export type Currency = (typeof Currency)[keyof typeof Currency];

const CURRENCY_LOCALE = "es-CL";

const CURRENCY_PREFIX: Record<Currency, string> = {
  CLP: "CLP ",
  USD: "USD ",
};

const CURRENCY_DECIMALS: Record<Currency, number> = {
  CLP: 0,
  USD: 2,
};

export function toCurrency(code: string): Currency {
  return code === Currency.CLP ? Currency.CLP : Currency.USD;
}

export function currencyPrefix(currency: Currency): string {
  return CURRENCY_PREFIX[currency];
}

export function formatCurrency(amount: number, currency: Currency): string {
  const decimals = CURRENCY_DECIMALS[currency];
  const number = new Intl.NumberFormat(CURRENCY_LOCALE, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
  return `${CURRENCY_PREFIX[currency]}${number}`;
}
