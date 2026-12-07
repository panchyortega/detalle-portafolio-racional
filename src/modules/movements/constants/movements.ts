import { z } from "zod";
import type { BannerTone } from "@racional/ui";
import {
  CORPORATE_ACTION_MOVEMENT_TYPE_VALUES,
  MOVEMENT_STATUS_FILTER,
  MOVEMENT_TYPE,
  MOVEMENT_TYPE_VALUES,
  type CorporateActionMovementType,
  type MovementStatusFilter,
  type MovementType,
  type StockMovementDetail,
} from "@racional/api/movements";
import {
  CANCELLABLE_MOVEMENT_TYPE_VALUES,
  type CancellableMovementType,
} from "@racional/api/orders";
import staticAsset0 from "@/static/movements/merger.webp";
import staticAsset1 from "@/static/movements/savings.png";
import staticAsset2 from "@/static/movements/spinoff.webp";
import staticAsset3 from "@/static/movements/stock-split.webp";
import staticAsset4 from "@/static/wallet/boost.svg";
import staticAsset5 from "@/static/wallet/dividends.svg";

export const movementDetailSearchSchema = z.object({
  type: z.enum(MOVEMENT_TYPE_VALUES).optional().catch(undefined),
});

const CANCELLABLE_TYPES: readonly string[] = CANCELLABLE_MOVEMENT_TYPE_VALUES;

export function isCancellableMovementType(
  type: string,
): type is CancellableMovementType {
  return CANCELLABLE_TYPES.includes(type);
}

const CORPORATE_ACTION_TYPES: readonly string[] = CORPORATE_ACTION_MOVEMENT_TYPE_VALUES;

export function isCorporateActionMovementType(
  type: string,
): type is CorporateActionMovementType {
  return CORPORATE_ACTION_TYPES.includes(type);
}

export const CANCEL_PHASE = {
  IDLE: "idle",
  CONFIRM: "confirm",
  CANCELLING: "cancelling",
  ERROR: "error",
} as const;

export type CancelPhase = (typeof CANCEL_PHASE)[keyof typeof CANCEL_PHASE];

export const CANCEL_ORDER_COPY = {
  confirmTitle: "¿Cancelar esta orden?",
  confirm: "Sí, cancelar orden",
  back: "Volver",
  descriptionDefault: "Si continúas, la orden no se ejecutará.",
  descriptionPortfolioSell: (portfolioName: string) =>
    `Vas a cancelar la venta en el Portafolio ${portfolioName}.`,
  cancellingTitle: "Cancelando orden…",
  cancellingBody: "Esto puede tomar unos segundos.",
  successTitle: "¡Orden cancelada!",
  successBody: "Tu orden ha sido cancelada exitosamente",
  errorTitle: "No se pudo cancelar",
  errorBody:
    "Ocurrió un error al cancelar tu orden. Por favor, intenta nuevamente.",
  timeoutBody:
    "La cancelación está tomando más tiempo de lo esperado. Verifica el estado de tu orden más tarde.",
  close: "Listo",
  retry: "Reintentar",
} as const;

export const CANCEL_USD_WITHDRAWAL_COPY = {
  confirmTitle: "¿Quieres cancelar tu retiro?",
  description: "Tus dólares no se venderán y seguirán en tu Billetera.",
  confirm: "Confirmar",
  back: "Mantener retiro",
  cancellingTitle: "Cancelando retiro…",
  amountLabel: "Monto",
  usdAmountRowTitle: "Monto USD",
  destinationLabel: "Destino",
  destinationValue: "Billetera",
  successTitle: "Retiro cancelado",
  unconfirmedTitle: "No pudimos confirmar la cancelación",
  unconfirmedBody: "Revisa el estado de tu retiro en este detalle.",
} as const;

export const PORTFOLIO_CANCEL_ORDER_COPY = {
  errorBody:
    "Ocurrió un error al intentar cancelar tu orden. Por favor, intenta nuevamente.",
  timeoutTitle: "Tiempo de espera agotado",
  timeoutBody:
    "La cancelación está tomando más tiempo de lo esperado. Por favor, verifica el estado de tu orden más tarde.",
} as const;

const CANCEL_SELL_TYPES: readonly string[] = [MOVEMENT_TYPE.STOCK_SELL, MOVEMENT_TYPE.PORTFOLIO_SELL];

export function cancelDescription(
  order: StockMovementDetail,
  movementType: CancellableMovementType,
): string {
  if (movementType === MOVEMENT_TYPE.USD_SELL) return CANCEL_USD_WITHDRAWAL_COPY.description;
  if (movementType === MOVEMENT_TYPE.PORTFOLIO_SELL) {
    const portfolioName = order.portfolioData?.distribution?.[0]?.portfolioName ?? "";
    return `${CANCEL_ORDER_COPY.descriptionPortfolioSell(portfolioName)}\n${CANCEL_ORDER_COPY.descriptionDefault}`;
  }
  const verb = CANCEL_SELL_TYPES.includes(movementType) ? "la venta" : "la compra";
  return `Vas a cancelar ${verb} de ${order.assetId} por ${order.amountFormatted}. ${CANCEL_ORDER_COPY.descriptionDefault}`;
}

export const MOVEMENTS_TITLE_COPY = {
  all: "Movimientos",
  portfolio: "Movimientos del Portafolio",
  asset: (assetId: string) => `Movimientos ${assetId}`,
} as const;

export const RECENT_MOVEMENTS_TITLE = "Últimos movimientos";

export const RECENT_MOVEMENTS_VIEW_ALL_LABEL = "Ver todos";

export const RECENT_MOVEMENTS_COLUMNS = {
  date: "Fecha",
  label: "Movimiento",
  amount: "Monto",
} as const;

export const RECENT_MOVEMENTS_ERROR_MESSAGE =
  "No pudimos cargar tus movimientos.";

export const RECENT_MOVEMENTS_RETRY_LABEL = "Reintentar";

export const RECENT_MOVEMENTS_SKELETON_ROWS = 5;

export const IN_PROGRESS_MOVEMENTS_TITLE = "En progreso";

export const OPTIMISTIC_MOVEMENT_TTL_MS = 15 * 60 * 1000;

export const OPTIMISTIC_MOVEMENT_POLL_MS = 10_000;

export const MOVEMENTS_ROUTE_ID = "/(auth)/movements";

export const PORTFOLIO_MOVEMENT_DETAIL_PATH = "/portfolios/$portfolioId/movements/$movementId";

export const PORTFOLIO_MOVEMENT_EXIT_PATH = "/portfolios/$portfolioId";

export const ASSET_MOVEMENT_DETAIL_PATH = "/assets/$assetId/movements/$movementId";

export const ASSET_MOVEMENT_EXIT_PATH = "/assets/$assetId";

export const FAVORITE_MOVEMENT_DETAIL_PATH = "/favorites/$assetId/movements/$movementId";

export const FAVORITE_MOVEMENT_EXIT_PATH = "/favorites/$assetId";

export const POSITION_MOVEMENT_DETAIL_PATH = "/positions/$assetId/movements/$movementId";

export const POSITION_MOVEMENT_EXIT_PATH = "/positions/$assetId";

export const MOVEMENT_DETAIL_PATH = "/movements/$movementId";

export const MOVEMENT_DETAIL_EXIT_PATH = "/movements";

export const MOVEMENTS_LIST_COPY = {
  emptyList: "No tienes movimientos para mostrar.",
  emptyFiltered: "No hay movimientos disponibles para mostrar.",
  errorTitle: "No pudimos cargar tus movimientos",
  errorBody: "Vuelve a intentarlo en unos segundos.",
  nextPageError: "No pudimos cargar más movimientos",
  retry: "Reintentar",
} as const;

type MovementFilterTone =
  | "positive"
  | "brand"
  | "money"
  | "info"
  | "stocks"
  | "primary"
  | "tertiary";

export interface MovementFilterConfig {
  id: MovementCategory;
  label: string;
  tone: MovementFilterTone;
  types: readonly string[];
}

const MOVEMENT_CATEGORY = {
  DEPOSITS: "deposits",
  BUYS: "buys",
  SELLS: "sells",
  DIVIDENDS: "dividends",
  INTERESTS: "interests",
  BOOST_INTERESTS: "boost-interests",
  WITHDRAWALS: "withdrawals",
  COMMISSIONS: "commissions",
  CORPORATE_EVENTS: "corporate-events",
} as const;

export type MovementCategory = (typeof MOVEMENT_CATEGORY)[keyof typeof MOVEMENT_CATEGORY];

export const MOVEMENT_FILTER_CONFIGS: readonly MovementFilterConfig[] = [
  {
    id: "deposits",
    label: "Depósitos",
    tone: "positive",
    types: ["usd_deposit", "deposit", "khipu_transfer"],
  },
  { id: "buys", label: "Compras", tone: "brand", types: ["stock_buy"] },
  { id: "sells", label: "Ventas", tone: "money", types: ["stock_sell"] },
  { id: "dividends", label: "Dividendos", tone: "info", types: ["dividend"] },
  {
    id: "interests",
    label: "Intereses Billetera",
    tone: "stocks",
    types: ["interest"],
  },
  {
    id: "boost-interests",
    label: "Intereses Boost",
    tone: "info",
    types: ["boost_interest"],
  },
  {
    id: "withdrawals",
    label: "Retiros",
    tone: "primary",
    types: ["usd_withdrawal", "withdrawal"],
  },
  {
    id: "commissions",
    label: "Comisiones",
    tone: "tertiary",
    types: ["commission"],
  },
  {
    id: "corporate-events",
    label: "Eventos corporativos",
    tone: "money",
    types: [
      "corporate_action_split",
      "corporate_action_merger",
      "corporate_action_spinoff",
    ],
  },
];

export const MOVEMENTS_PERIOD = {
  ALL: "all",
  LAST_30_DAYS: "30d",
  LAST_3_MONTHS: "3m",
  YEAR_TO_DATE: "ytd",
} as const;

export type MovementsPeriod = (typeof MOVEMENTS_PERIOD)[keyof typeof MOVEMENTS_PERIOD];

export const MOVEMENTS_PERIOD_OPTIONS: { value: MovementsPeriod; label: string }[] = [
  { value: MOVEMENTS_PERIOD.ALL, label: "Todo el historial" },
  { value: MOVEMENTS_PERIOD.LAST_30_DAYS, label: "Últimos 30 días" },
  { value: MOVEMENTS_PERIOD.LAST_3_MONTHS, label: "Últimos 3 meses" },
  { value: MOVEMENTS_PERIOD.YEAR_TO_DATE, label: "Este año" },
];

export const MOVEMENTS_STATUS_OPTIONS: { value: MovementStatusFilter; label: string }[] = [
  { value: MOVEMENT_STATUS_FILTER.ALL, label: "Todos los estados" },
  { value: MOVEMENT_STATUS_FILTER.COMPLETE, label: "Completados" },
  { value: MOVEMENT_STATUS_FILTER.PENDING, label: "Pendientes" },
];

export const MOVEMENT_CATEGORY_OPTIONS: { value: MovementCategory; label: string }[] =
  MOVEMENT_FILTER_CONFIGS.map((config) => ({ value: config.id, label: config.label }));

export const MOVEMENTS_TOOLBAR_COPY = {
  search: "Buscar",
  category: "Filtrar",
  removeCategory: "Quitar filtro",
  status: "Estado",
  period: "Fecha",
} as const;

export const MOVEMENTS_ACTIONS_COPY = {
  deposit: "Depositar",
  withdraw: "Retirar",
  transfer: "Traspasar",
} as const;

export const MOVEMENTS_EMPTY_STATE_COPY = {
  onboardingIncomplete: {
    title: "Tus movimientos aparecerán acá",
    action: "Completar cuenta",
  },
  firstInvestment: {
    title: "Haz tu primer movimiento",
    description: "Cuando inviertas o deposites, cada movimiento quedará acá.",
    action: "Realizar mi primera inversión",
  },
} as const;

export const movementsSearchSchema = z.object({
  categories: z
    .array(
      z.enum([
        MOVEMENT_CATEGORY.DEPOSITS,
        MOVEMENT_CATEGORY.BUYS,
        MOVEMENT_CATEGORY.SELLS,
        MOVEMENT_CATEGORY.DIVIDENDS,
        MOVEMENT_CATEGORY.INTERESTS,
        MOVEMENT_CATEGORY.BOOST_INTERESTS,
        MOVEMENT_CATEGORY.WITHDRAWALS,
        MOVEMENT_CATEGORY.COMMISSIONS,
        MOVEMENT_CATEGORY.CORPORATE_EVENTS,
      ]),
    )
    .optional(),
  status: z.enum([MOVEMENT_STATUS_FILTER.COMPLETE, MOVEMENT_STATUS_FILTER.PENDING]).optional(),
  period: z
    .enum([MOVEMENTS_PERIOD.LAST_30_DAYS, MOVEMENTS_PERIOD.LAST_3_MONTHS, MOVEMENTS_PERIOD.YEAR_TO_DATE])
    .optional(),
  portfolio: z.string().optional(),
  asset: z.string().optional(),
});

export type MovementsSearch = z.infer<typeof movementsSearchSchema>;

export const MOVEMENT_DETAIL_COPY = {
  back: "Cerrar",
  drawerTitle: "Detalle del movimiento",
  orderTitlePrefix: "Orden de",
  estimatedAmountPrefix: "~ ",
  passiveTitle: (label: string, amount: string) => `${label} de ${amount}`,
  progressTitle: "Progreso",
  stepInProgress: "En progreso",
  stepFailed: "Rechazada",
  stepUnderReview: "En revisión",
  distributionTitle: "Distribución",
  errorTitle: "No pudimos cargar este movimiento",
  errorBody: "Vuelve a intentarlo en unos segundos.",
  invalidType: "Tipo de movimiento inválido",
  fetchError: "Error al cargar el detalle del movimiento",
  dividendNotFound: "No pudimos encontrar este dividendo",
  dividendAccessDenied: "No tienes acceso a este dividendo",
  interestNotFound: "No pudimos encontrar este interés",
  interestAccessDenied: "No tienes acceso a este interés",
  commissionNotFound: "No pudimos encontrar esta comisión",
  commissionAccessDenied: "No tienes acceso a esta comisión",
  retry: "Reintentar",
  copyValue: "Copiar",
} as const;

export const MOVEMENT_DETAIL_ERROR_COPY_BY_CODE: ReadonlyMap<string, string> = new Map([
  ["INVALID_MOVEMENT_TYPE", MOVEMENT_DETAIL_COPY.invalidType],
  ["INVALID_MOVEMENT_ID", MOVEMENT_DETAIL_COPY.fetchError],
  ["MOVEMENT_DETAIL_FETCH_ERROR", MOVEMENT_DETAIL_COPY.fetchError],
  ["DIVIDEND_NOT_FOUND", MOVEMENT_DETAIL_COPY.dividendNotFound],
  ["DIVIDEND_ACCESS_DENIED", MOVEMENT_DETAIL_COPY.dividendAccessDenied],
  ["INTEREST_NOT_FOUND", MOVEMENT_DETAIL_COPY.interestNotFound],
  ["INTEREST_ACCESS_DENIED", MOVEMENT_DETAIL_COPY.interestAccessDenied],
  ["COMMISSION_NOT_FOUND", MOVEMENT_DETAIL_COPY.commissionNotFound],
  ["COMMISSION_ACCESS_DENIED", MOVEMENT_DETAIL_COPY.commissionAccessDenied],
]);

export const TRANSFER_LINK_COPY = {
  viewDeposit: "Ver depósito",
  viewWithdrawal: "Ver retiro",
} as const;

export const REDISTRIBUTABLE_MOVEMENT_TYPE = "portfolio_buy";

export const ORDER_SENT_STEP_TYPE = "order_sent";

export const MOVEMENT_DETAIL_EMPHASIZED_ROWS: ReadonlySet<string> = new Set(["Tipo de orden", "Total"]);

export const MOVEMENT_PORTFOLIO_COPY = {
  cash: "Caja",
  sharePriceSeparator: " · ",
} as const;

export const CASH_REINVESTMENT_NOTICE_TOKEN = "reinversión automática";

export const CASH_REINVESTMENT_INFO_COPY = {
  title: "Reinversión de la caja",
  body: "Esta funcionalidad te permite reinvertir automáticamente el exceso de caja de los Portafolios en los que deposites. De esta manera, puedes reinvertir, junto con tus depósitos, los dividendos que vas recibiendo, y optimizar así tus Portafolios.",
  cashExcessDefinition:
    "El exceso de caja se mide como toda la caja que tengas por sobre la composición estratégica (o estrategia) de tus Portafolios.",
  cashExcessAmount: (amount: string) =>
    `Actualmente, tienes ${amount} como exceso de caja en todos tus Portafolios.`,
  understood: "Entiendo",
  close: "Cerrar",
} as const;

export const MOVEMENT_FAILURE_ACTION = {
  RETRY_BUY: "retry_buy",
  RETRY_SELL: "retry_sell",
  UPDATE_BANK_DATA: "update_bank_data",
  CONTACT_SUPPORT: "contact_support",
} as const;

export const MOVEMENT_FAILURE_ACTION_LABEL: ReadonlyMap<string, string> = new Map([
  [MOVEMENT_FAILURE_ACTION.RETRY_BUY, "Reintentar compra"],
  [MOVEMENT_FAILURE_ACTION.RETRY_SELL, "Reintentar venta"],
  [MOVEMENT_FAILURE_ACTION.UPDATE_BANK_DATA, "Actualizar datos bancarios"],
  [MOVEMENT_FAILURE_ACTION.CONTACT_SUPPORT, "Contactar a Soporte"],
]);

export const PORTFOLIO_FAILURE_ACTION_LABEL: ReadonlyMap<string, string> = new Map([
  [MOVEMENT_FAILURE_ACTION.RETRY_BUY, "Reintentar compra"],
  [MOVEMENT_FAILURE_ACTION.RETRY_SELL, "Reintentar venta"],
  [MOVEMENT_FAILURE_ACTION.UPDATE_BANK_DATA, "Actualizar datos"],
  [MOVEMENT_FAILURE_ACTION.CONTACT_SUPPORT, "Contactar soporte"],
]);

const MOVEMENT_FAILURE_KIND = {
  ORDER_REJECTED: "order_rejected",
  TRANSFER_FAILED: "transfer_failed",
  UNDER_REVIEW: "under_review",
} as const;

export const PORTFOLIO_FAILURE_TONE: ReadonlyMap<string, BannerTone> = new Map([
  [MOVEMENT_FAILURE_KIND.ORDER_REJECTED, "warning"],
  [MOVEMENT_FAILURE_KIND.TRANSFER_FAILED, "error"],
  [MOVEMENT_FAILURE_KIND.UNDER_REVIEW, "warning"],
]);

export const DEFAULT_PORTFOLIO_FAILURE_TONE: BannerTone = "error";

export const PORTFOLIO_FAILURE_ABOVE_HERO_KINDS: ReadonlySet<string> = new Set([
  MOVEMENT_FAILURE_KIND.TRANSFER_FAILED,
]);

export const ORDER_TYPE_ROW_TITLE = "Tipo de orden";

export const ASSET_LOGO_BASE_URL =
  "https://storage.googleapis.com/racional-images/assets";

export const USD_ORDER_TYPES: readonly MovementType[] = [
  "usd_deposit",
  "usd_withdrawal",
  "usd_buy",
];

export const KHIPU_TRANSFER_ORDER_TYPES: readonly MovementType[] = [
  "khipu_transfer",
];

export const PORTFOLIO_ORDER_TYPES: readonly MovementType[] = [
  "portfolio_buy",
  "portfolio_sell",
];

export const STOCK_ORDER_TYPES: readonly MovementType[] = [
  "stock_buy",
  "stock_sell",
];

export const SELL_MOVEMENT_TYPES: readonly MovementType[] = [
  "stock_sell",
];

export const BUY_MOVEMENT_TYPES: readonly MovementType[] = [
  "stock_buy",
  "usd_buy",
  "portfolio_buy",
];

export const ORDER_TITLE_TYPES: readonly MovementType[] = [
  "stock_buy",
  "stock_sell",
  "usd_deposit",
  "usd_withdrawal",
];

export const PASSIVE_HERO_IMAGES = {
  dividends: staticAsset5,
  boostInterest: staticAsset4,
  commission: staticAsset1,
} as const;

export const PASSIVE_TITLE_LABEL: ReadonlyMap<MovementType, string> = new Map([
  [MOVEMENT_TYPE.DIVIDEND, "Dividendo"],
  [MOVEMENT_TYPE.INTEREST, "Interés"],
  [MOVEMENT_TYPE.BOOST_INTEREST, "Interés Boost"],
  [MOVEMENT_TYPE.COMMISSION, "Comisión"],
]);

export const CORPORATE_ACTION_HERO_IMAGES = {
  split: staticAsset3,
  merger: staticAsset0,
  spinoff: staticAsset2,
} as const;

export const PASSIVE_BREAKDOWN_LABELS = {
  dividendGross: "Dividendo bruto",
  interestGross: "Interés bruto",
  withholdingTax: "Withholding tax USA",
  dividendReceived: "Dividendo recibido",
  interestReceived: "Interés recibido",
  dividendOriginalUSD: "Dividendo original (USD)",
  fxRate: "Tipo de cambio",
  dividendReceivedCLP: "Dividendo recibido (CLP)",
} as const;

export const COMMISSION_BREAKDOWN_COPY = {
  title: "Distribución por Portafolios",
  total: "Total comisión",
} as const;
