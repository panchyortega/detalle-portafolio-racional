import { INVESTMENT_VIEW, type InvestmentView } from "@racional/api/investments";

export const INVESTMENT_VIEW_LABELS: Record<InvestmentView, string> = {
  [INVESTMENT_VIEW.TOTAL]: "Total Inversiones",
  [INVESTMENT_VIEW.STOCKS]: "Stocks",
  [INVESTMENT_VIEW.PORTFOLIOS]: "Portafolios",
};

export const DEFAULT_INVESTMENT_VIEW = INVESTMENT_VIEW.TOTAL;

export const SUMMARY_ERROR_MESSAGE = "No pudimos cargar tus inversiones.";

export const RETRY_LABEL = "Reintentar";

export const PERFORMANCE_CHART_ARIA_LABEL =
  "Evolución del valor de tus inversiones y de tus depósitos netos en el período. Mueve el cursor o usa las flechas para ver el valor en cada fecha.";

export const PERFORMANCE_CHART_HEIGHT_PX = 220;

export const CHART_EMPTY_REASON = {
  NO_INVESTMENTS: "no-investments",
  UNAVAILABLE: "unavailable",
} as const;

export type ChartEmptyReason = (typeof CHART_EMPTY_REASON)[keyof typeof CHART_EMPTY_REASON];

export const CHART_EMPTY_COPY: Record<ChartEmptyReason, { title: string; description: string }> = {
  [CHART_EMPTY_REASON.NO_INVESTMENTS]: {
    title: "Haz tu primer movimiento",
    description: "Cuando inviertas o deposites, cada movimiento quedará acá.",
  },
  [CHART_EMPTY_REASON.UNAVAILABLE]: {
    title: "Tu gráfico no está disponible",
    description: "Lo estamos actualizando. Vuelve a revisar en unos instantes.",
  },
};
