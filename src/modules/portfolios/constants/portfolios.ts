import type { IconName, TableColumnWidth, TableMobileColumn } from "@racional/ui";

export const PORTFOLIOS_COPY = {
  title: "Mis Portafolios",
  create: "Crear",
  deposit: "Depositar",
  error: "No pudimos cargar tus Portafolios.",
  retry: "Reintentar",
  fallbackName: "Portafolio",
  noProgress: "—",
  noData: "—",
} as const;

export const PORTFOLIOS_COLUMNS = {
  portfolios: "Portafolio",
  progress: "Progreso de la meta",
  value: "Valor Inversión",
  evolution: "Evolución",
  performance: "Ganancia total",
} as const;

export const PORTFOLIOS_VISIBLE_LIMIT = 8;

export const PORTFOLIOS_TABLE_COLUMNS: readonly TableColumnWidth[] = ["auto", "18%", "18%", "18%", "18%"];

export const PORTFOLIOS_MOBILE_COLUMNS: readonly TableMobileColumn[] = [
  "auto",
  "hidden",
  "md",
  "hidden",
  "hidden",
];

export const PORTFOLIO_AVATAR_SIZE_PX = 36;

export const CASH_ASSET_ID = "CASH";

export const CASH_LABEL = "Caja";

export const SHARES_COPY = {
  share: "acción",
  shares: "acciones",
} as const;

export const FLOW_COPY = {
  back: "Volver",
  retry: "Reintentar",
  total: "Total",
  loadError: "No pudimos cargar la información. Por favor, inténtalo nuevamente.",
  balance: (amount: string) => `Tienes ${amount}`,
  amount: "Monto",
  amountPlaceholder: "0",
  select: "Selecciona",
  selectPortfolio: "Selecciona un Portafolio",
  selectPortfolios: "Selecciona uno o más Portafolios",
  asset: "Acción",
  selectAsset: "Selecciona la acción",
  portfolio: "Portafolio",
  portfolios: "Portafolios",
  sourcePortfolio: "Portafolio origen",
  noPortfoliosTitle: "Sin Portafolios",
  noPortfoliosBody: "No tienes Portafolios disponibles.",
} as const;

export const ALLOCATION_INPUT_DECIMALS = 2;

export const ALLOCATION_DISPLAY_DECIMALS = 1;

export const ALLOCATION_PRECISION = 1000;

export const ALLOCATION_COPY = {
  remaining: (percent: string) => `Te falta ${percent}% por distribuir`,
} as const;

export const FLOW_SOURCE_ICON = {
  portfolios: "pieChart",
  wallet: "zap",
} as const satisfies Record<string, IconName>;

export const ASSET_IDENTITY_VARIANT = {
  ROW: "row",
  HEADER: "header",
} as const;

export type AssetIdentityVariant =
  (typeof ASSET_IDENTITY_VARIANT)[keyof typeof ASSET_IDENTITY_VARIANT];

export const PORTFOLIOS_PANEL_COPY = {
  back: "Volver al inicio",
  totalGain: "Ganancia total",
  goalProgress: (percent: number) => `${percent}% de la meta`,
  noGoal: "Sin meta",
} as const;
