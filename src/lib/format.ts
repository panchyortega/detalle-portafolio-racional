export function formatMoney(value: number, currency: string): string {
  return `${currency} ${value.toLocaleString("es-CL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPercent(
  value: number,
  options?: { sign?: "negative" | "always" },
): string {
  let sign = "";
  if (options?.sign && value < 0) sign = "-";
  if (options?.sign === "always" && value > 0) sign = "+";
  const formatted = Math.abs(value).toLocaleString("es-CL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${sign}${formatted}%`;
}
