import { PORTFOLIO_ERROR_CODE } from "@racional/api/portfolios";
import type { PillTabOption, TableColumnWidth } from "@racional/ui";
import { SORT_DIRECTION, type TableSort } from "@/modules/table-sort/constants/table-sort";

export const PORTFOLIO_CREATED_SEARCH = "1";

export const DETAIL_PERIOD = {
  ONE_DAY: "1D",
  ONE_WEEK: "1S",
  MONTH_TO_DATE: "MTD",
  ONE_MONTH: "1M",
  YEAR_TO_DATE: "YTD",
  ONE_YEAR: "1A",
  ALL_TIME: "Inicio",
  FUTURE: "Futuro",
} as const;

export type DetailPeriod = (typeof DETAIL_PERIOD)[keyof typeof DETAIL_PERIOD];

export const DETAIL_PERIOD_OPTIONS: { value: DetailPeriod; label: string }[] = [
  { value: DETAIL_PERIOD.ONE_DAY, label: "1D" },
  { value: DETAIL_PERIOD.ONE_WEEK, label: "1S" },
  { value: DETAIL_PERIOD.MONTH_TO_DATE, label: "MTD" },
  { value: DETAIL_PERIOD.ONE_MONTH, label: "1M" },
  { value: DETAIL_PERIOD.YEAR_TO_DATE, label: "YTD" },
  { value: DETAIL_PERIOD.ONE_YEAR, label: "1A" },
  { value: DETAIL_PERIOD.ALL_TIME, label: "Inicio" },
  { value: DETAIL_PERIOD.FUTURE, label: "Futuro" },
];

export const INTRADAY_DETAIL_PERIODS: DetailPeriod[] = [DETAIL_PERIOD.ONE_DAY];

export const MIN_CHART_POINTS = 2;

export const FUTURE_ONLY_PERIOD_OPTIONS = DETAIL_PERIOD_OPTIONS.filter(
  (option) => option.value === DETAIL_PERIOD.FUTURE,
);

export const DETAIL_VIEW = {
  CHART: "chart",
  COMPOSITION: "composition",
} as const;

export type DetailView = (typeof DETAIL_VIEW)[keyof typeof DETAIL_VIEW];

export const DETAIL_VIEW_OPTIONS: PillTabOption<DetailView>[] = [
  { value: DETAIL_VIEW.CHART, label: "Evolución" },
  { value: DETAIL_VIEW.COMPOSITION, label: "Estrategia" },
];

export const STRATEGY_DONUT = {
  FRAME_PX: 300,
  SIZE_PX: 262,
  STROKE_WIDTH_PX: 17,
} as const;

export const STRATEGY_VIEW_COPY = {
  targetDistribution: "Distribución objetivo",
  titlePrefix: "Tu estrategia:",
  description: "Así se distribuirán tus depósitos entre los instrumentos de tu Portafolio.",
  hint: "Toca un segmento o un instrumento para ver su peso objetivo y detalle.",
} as const;

export const POSITIONS_TABLE_COLUMNS: readonly TableColumnWidth[] = ["auto", "20%", "20%", "20%"];

export const POSITIONS_SORT_COLUMN = {
  VALUE: "value",
  DISTRIBUTION: "distribution",
  PRICE: "price",
} as const;

export type PositionsSortColumn = (typeof POSITIONS_SORT_COLUMN)[keyof typeof POSITIONS_SORT_COLUMN];

export type PositionsSort = TableSort<PositionsSortColumn>;

export const DEFAULT_POSITIONS_SORT: PositionsSort = {
  column: POSITIONS_SORT_COLUMN.VALUE,
  direction: SORT_DIRECTION.DESC,
};

export const POSITIONS_TABLE_COPY = {
  asset: "Nombre y Ticker",
  value: "Valor inversión",
  distribution: "Distribución",
  target: "Estrategia",
  price: "Precio",
  cashCaption: "Efectivo",
} as const;

export const GOAL_RING_SIZE = 68;

// Avatar del hero del prototipo: mismo tamaño que PortfolioAvatar (PORTFOLIO_AVATAR_SIZE_PX).
export const HERO_AVATAR_SIZE_PX = 36;

export const GOAL_SUMMARY_RING_SIZE = 240;

// Card de meta del prototipo: tamaño lg del Avatar de @racional/ui (size-10 = 40px).
export const GOAL_CARD_RING_SIZE = 40;

// Cards bajo la meta (prototipo), con la estructura de EtfHighlightCard.
// Copys PROVISORIOS: falta definirlos con diseño/producto.
export const HIGHLIGHT_TILES_COPY = {
  label: "Lo clave de este Portafolio",
  help: (label: string) => `Qué significa ${label.toLowerCase()}`,
  risk: "Riesgo",
  riskCaption: "Nivel de riesgo de tu estrategia",
  riskPersonalized: "Personalizado",
  riskPersonalizedCaption: "Tú eliges cómo se distribuye",
  riskHelp: "Qué tanto puede subir y bajar tu Portafolio. A mayor riesgo, más variación en el corto plazo.",
  taxBenefit: "Beneficio tributario",
  taxBenefitValue: "0% impuesto",
  taxBenefitCaption: "Al vender desde 2027",
  taxBenefitBadge: "107 LIR",
  taxBenefitHelp: "Con el 107 LIR no pagas impuesto sobre tus ganancias al vender desde 2027.",
  commission: "Comisión",
  // portfolios-commission.constants.ts (BFF): Free 1% anual, Pro 0,35% anual.
  // Por millón al mes: 1.000.000 × 1% / 12 ≈ 833 y 1.000.000 × 0,35% / 12 ≈ 292.
  commissionValue: "1% anual",
  commissionCaption: "CLP 833 mensual por cada millón en el Portafolio, y solo CLP 292 con Pro",
  commissionHelp: "Lo que cobra Racional cada año por administrar tu Portafolio.",
} as const;

export const MIN_FUNDED_AMOUNT_CLP = 1;

export const PORTFOLIO_DETAIL_COPY = {
  chartAriaLabel: "Evolución del valor del Portafolio en el período",
  fallbackName: "Portafolio",
  currency: "CLP",
  gain: "Ganancia",
  gainTotal: "Ganancia total",
  // Copy del hero de referencia que entregó diseño (no está en racional web).
  gains: "Ganancias",
  deposited: "Depositado",
  viewTabs: "Vista del Portafolio",
  investmentsLine: "Valor inversión",
  depositsLine: "Depósitos netos",
  goal: "Meta",
  goalTrigger: "Ver meta del Portafolio",
  goalTitle: "Tu meta",
  goalCompleted: "completado",
  createGoal: "Crea una meta para tu Portafolio",
  createGoalAction: "Crear meta",
  strategy: "Estrategia",
  riskLevel: "Nivel de riesgo",
  strategyPersonalized: "Personalizada",
  horizon: "Plazo",
  strategyHelper:
    "Cambiar tu horizonte o nivel de riesgo actualizará tu estrategia. Los próximos depósitos seguirán esa configuración.",
  investments: "Inversiones",
  tips: "Tips para invertir",
  error: "No pudimos cargar este Portafolio.",
  chartError: "Error al cargar los datos",
  retry: "Reintentar",
} as const;

export const PORTFOLIO_CREATED_COPY = {
  title: "¡Portafolio creado!",
  goalPrefix: "Podrías alcanzar",
  goalJoin: "el",
  horizon: "Plazo",
  horizonPrefix: "+",
  riskLevel: "Nivel de riesgo",
  hint: "Puedes editar la distribución y riesgo cuando quieras.",
  deposit: "Depositar",
  close: "Cerrar",
} as const;

export const GOAL_SUMMARY_COPY = {
  amountJoin: "de",
  completed: "Completado",
  saved: "Aportado",
  remaining: "Te falta para llegar",
  deposit: "Depositar",
  editGoal: "Editar meta",
  close: "Cerrar",
} as const;

export const PORTFOLIO_MENU_OPTION = {
  EDIT_NAME: "editName",
  EDIT_STRATEGY: "editStrategy",
  EDIT_GOAL: "editGoal",
  CREATE_GOAL: "createGoal",
  GOAL_SUMMARY: "goalSummary",
  ARCHIVE: "archive",
  DELETE: "delete",
  IDLE: "idle",
} as const;

export type PortfolioMenuOption = (typeof PORTFOLIO_MENU_OPTION)[keyof typeof PORTFOLIO_MENU_OPTION];

export const PORTFOLIO_MENU_COPY = {
  trigger: "Opciones del Portafolio",
  [PORTFOLIO_MENU_OPTION.EDIT_NAME]: "Editar nombre",
  [PORTFOLIO_MENU_OPTION.EDIT_STRATEGY]: "Editar estrategia",
  [PORTFOLIO_MENU_OPTION.EDIT_GOAL]: "Editar meta",
  [PORTFOLIO_MENU_OPTION.CREATE_GOAL]: "Crear meta",
  [PORTFOLIO_MENU_OPTION.ARCHIVE]: "Archivar Portafolio",
  [PORTFOLIO_MENU_OPTION.DELETE]: "Eliminar Portafolio",
} as const;

export const EDIT_COPY = {
  nameTitle: "Editar nombre",
  nameLabel: "Nombre",
  namePlaceholder: "Mi Portafolio",
  nameReserved: "Este nombre está reservado y no puede ser utilizado",
  goalTitle: "Editar meta",
  createGoalTitle: "Crear meta",
  goalLabel: "Meta (CLP)",
  goalPlaceholder: "0",
  goalHelper:
    "Define el monto total que deseas alcanzar con esta meta. El progreso se actualizará según el nuevo objetivo.",
  goalBelowValue: "La meta debe ser mayor a",
  save: "Guardar",
  cancel: "Cancelar",
  close: "Cerrar",
} as const;

export interface MutationFeedback {
  success: string;
  fallback: string;
  byCode: ReadonlyMap<string, string>;
}

export const EDIT_NAME_FEEDBACK: MutationFeedback = {
  success: "Portafolio actualizado exitosamente",
  fallback: "Error al actualizar el Portafolio, inténtalo nuevamente",
  byCode: new Map([
    [PORTFOLIO_ERROR_CODE.NAME_DUPLICATE, "Ya tienes un Portafolio con este nombre"],
    [PORTFOLIO_ERROR_CODE.NAME_RESTRICTED, EDIT_COPY.nameReserved],
  ]),
};

export const EDIT_GOAL_FEEDBACK: MutationFeedback = {
  success: "Meta guardada",
  fallback: "Error al actualizar la meta, inténtalo nuevamente",
  byCode: new Map([
    [
      PORTFOLIO_ERROR_CODE.GOAL_DRIVEWEALTH_NOT_EDITABLE,
      "No es posible editar la meta para este tipo de Portafolio",
    ],
  ]),
};

const PENDING_MOVEMENTS_ERROR =
  "Este Portafolio tiene movimientos en proceso. Inténtalo más tarde.";

export const ARCHIVE_FEEDBACK: MutationFeedback = {
  success: "Portafolio archivado",
  fallback: "No se pudo archivar el Portafolio",
  byCode: new Map([
    [PORTFOLIO_ERROR_CODE.HAS_PENDING_MOVEMENTS, PENDING_MOVEMENTS_ERROR],
    [
      PORTFOLIO_ERROR_CODE.NOT_FUNDED,
      "Este Portafolio nunca tuvo fondos; elimínalo en vez de archivarlo.",
    ],
  ]),
};

export const DELETE_FEEDBACK: MutationFeedback = {
  success: "Portafolio eliminado",
  fallback: "No se pudo eliminar el Portafolio",
  byCode: new Map([
    [PORTFOLIO_ERROR_CODE.HAS_PENDING_MOVEMENTS, PENDING_MOVEMENTS_ERROR],
    [
      PORTFOLIO_ERROR_CODE.ALREADY_FUNDED,
      "Este Portafolio tuvo fondos; archívalo en vez de eliminarlo.",
    ],
  ]),
};

export const REMOVAL_COPY = {
  [PORTFOLIO_MENU_OPTION.ARCHIVE]: {
    title: "¿Archivar este Portafolio?",
    description: "¿Estás seguro/a que quieres archivar este Portafolio?",
    confirm: "Archivar",
  },
  [PORTFOLIO_MENU_OPTION.DELETE]: {
    title: "¿Eliminar este Portafolio?",
    description:
      "¿Estás seguro/a que quieres eliminar este Portafolio? Esta acción es irreversible.",
    confirm: "Eliminar",
  },
} as const;

export const MOVEMENTS_COPY = {
  title: "Movimientos recientes",
  seeAll: "Ver más",
  emptyTitle: "Movimientos",
  empty: "Todavía no hay movimientos en este Portafolio.",
  deposit: "Depositar",
} as const;

export const MOVEMENTS_VISIBLE_LIMIT = 4;
