// Prototipo: la analítica de racional web se reemplaza por funciones vacías.
export const DEPOSIT_SOURCES = { PORTFOLIO_DETAIL: "portfolio_detail", ALERT_BANNER: "alert_banner" } as const;
export const SELL_SOURCES = { PORTFOLIO_DETAIL: "portfolio_detail" } as const;
export function track(_event: string, _properties?: Record<string, unknown>): void {}
