import { MARKET_PERIOD } from "@racional/api/market";
import staticAsset0 from "@/static/assets/extended-hours.svg";
import staticAsset1 from "@/static/pro-badge.svg";

export const MARKET_DETAIL_COPY = {
  extendedHours: "Disponible en horario extendido",
  marketOpen: "Mercado abierto",
  preMarket: "Pre-market",
  afterHours: "After-hours",
  today: "Hoy",
  closedAt: "Cierre al",
  closedYesterday: "Al cierre de ayer",
  closedOn: "Al cierre del",
  since: "Desde el",
  marketClosed: "Mercado cerrado",
  ipoListedOn: "Salió a bolsa el",
  chartAriaLabel: "Precio del activo",
  chartValueLabel: "Precio",
  website: "Sitio web",
  financialsTitle: "Resultados financieros",
  financialsPeriod: "Trimestre",
  quarters: "trimestres",
  returnsTitle: "Rendimiento",
  returnsMeta: "Retorno total por período",
  keyStatsTitle: "Estadísticas",
  tradingStatsTitle: "Precios de hoy",
  profileDataTitle: "Datos relevantes del stock",
  company: "Empresa",
  ticker: "Ticker",
  exchange: "Bolsa",
  currency: "Moneda",
  industry: "Industria",
  newsSuffix: "noticias",
  viewMore: "Ver más",
  viewLess: "Ver menos",
  returnsPeriodColumn: "Período",
  ratiosTitle: "Indicadores",
  shortInterestTitle: "Posiciones cortas",
  shortInterestDate: "Fecha de liquidación",
  shortInterestShares: "Acciones en corto",
  avgDailyVolume: "Volumen diario promedio",
  daysToCover: "Días para cubrir",
  shortVolumeShare: "Volumen en corto",
  listedOn: "Listado el",
  tradingSince: "Cotiza desde el",
  ipoTitle: "Apertura en bolsa",
  ipoDate: "Fecha",
  ipoStatus: "Estado",
  ipoPrice: "Precio de apertura",
  earningsTitle: "Ganancias por acción",
  dividendsTitle: "Dividendos",
  annualYield: "Yield anual",
  frequency: "Frecuencia",
  lastPayment: "Último pago",
  lastSplit: "Último split",
  marketCap: "Capitalización de mercado",
  expenseRatio: "Costo anual",
  open: "Precio apertura",
  previousClose: "Cierre anterior",
  rangeStart: "Inicio del período",
  listingPrice: "Precio de salida",
  dayHigh: "Máximo hoy",
  dayLow: "Mínimo hoy",
  priceToEarnings: "Ratio P/E",
  volume: "Volumen",
  amount: "Monto transado",
  dividendYield: "Tasa de dividendos",
  sharesOutstanding: "Acciones en circulación",
  employees: "Empleados",
  administrator: "Administradora",
  administratorCommission: "Comisión administradora",
  holdingsCount: "Cantidad de posiciones",
  taxBenefit: "Beneficio tributario",
} as const;

const MARKET_PHASE_LABEL = {
  pre: MARKET_DETAIL_COPY.preMarket,
  regular: MARKET_DETAIL_COPY.marketOpen,
  post: MARKET_DETAIL_COPY.afterHours,
} as const;

const isPhase = (phase: string): phase is keyof typeof MARKET_PHASE_LABEL =>
  phase in MARKET_PHASE_LABEL;

export const phaseLabel = (phase: string): string =>
  isPhase(phase) ? MARKET_PHASE_LABEL[phase] : phase;

export const MARKET_NEWS_LIMIT = 6;
export const MARKET_NEWS_PREVIEW = 3;
export const EMPTY_METRIC = "—";
export const UNLISTED_IPO_STATUSES = new Set(["pending", "rumor", "postponed", "withdrawn"]);

export const DIVIDEND_FREQUENCY_LABEL = new Map<number, string>([
  [1, "Anual"],
  [2, "Semestral"],
  [4, "Trimestral"],
  [12, "Mensual"],
]);

export const RETURN_PERIODS = [
  MARKET_PERIOD.ONE_MONTH,
  MARKET_PERIOD.YEAR_TO_DATE,
  MARKET_PERIOD.ONE_YEAR,
  MARKET_PERIOD.FIVE_YEARS,
] as const;

export const PRO_BADGE_SRC = staticAsset1;
export const MARKET_EPS_QUARTERS = 6;
export const MARKET_CHART_HEIGHT_PX = 214;
export const MARKET_CHART_TOP_OFFSET_PX = 20;

export const EXTENDED_HOURS_ICON = staticAsset0;

export const EXTENDED_HOURS_HELP_URL =
  "https://ayuda.racional.cl/es/articles/7834650-que-es-el-horario-extendido";
