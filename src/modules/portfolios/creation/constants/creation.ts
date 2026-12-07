import {
  HORIZON_BUCKET,
  INVESTMENT_OBJECTIVE_KEY,
  PORTFOLIO_ERROR_CODE,
  type HorizonBucket,
  type InvestmentObjectiveKey,
} from "@racional/api/portfolios";
import type { IconName, PillTabOption } from "@racional/ui";
import { z } from "zod";
import { API_ERROR_CODE } from "@/modules/errors/constants/api-error-copy";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import {
  STRATEGY_MODE,
  strategySearchSchema,
} from "@/modules/portfolios/strategy/constants/strategy";

export const CREATION_SCREEN = {
  OBJECTIVE: "objective",
  HORIZON: "horizon",
  GOAL: "goal",
  SUMMARY: "summary",
} as const;

export type CreationScreen = (typeof CREATION_SCREEN)[keyof typeof CREATION_SCREEN];

export const CREATION_SCREEN_PATH = {
  [CREATION_SCREEN.OBJECTIVE]: "/portfolios/new/objective",
  [CREATION_SCREEN.HORIZON]: "/portfolios/new/horizon",
  [CREATION_SCREEN.GOAL]: "/portfolios/new/goal",
  [CREATION_SCREEN.SUMMARY]: "/portfolios/new/summary",
} as const;

export const CREATION_ENTRY = {
  FIRST_INVESTMENT: "first-investment",
  DEPOSIT: "deposit",
  REGULAR: "regular",
} as const;

export const creationSearchSchema = z.object({
  entry: z.enum([CREATION_ENTRY.FIRST_INVESTMENT, CREATION_ENTRY.DEPOSIT]).optional(),
  entryPoint: z.enum(["header", "home_portfolios"]).optional().catch(undefined),
  objective: z.enum(INVESTMENT_OBJECTIVE_KEY).optional(),
});

export type CreationSearch = z.infer<typeof creationSearchSchema>;

export const CREATION_STRATEGY_START = {
  EMPTY: "empty",
} as const;

export type CreationStrategyStart =
  (typeof CREATION_STRATEGY_START)[keyof typeof CREATION_STRATEGY_START];

export const CREATION_STRATEGY_PATH = "/portfolios/new/strategy";

export const CREATION_STRATEGY_ROUTE_ID = "/(auth)/portfolios/new/strategy";

export const CREATION_SCREEN_BY_PATH: ReadonlyMap<string, CreationScreen> = new Map([
  ...Object.values(CREATION_SCREEN).map((screen) => [CREATION_SCREEN_PATH[screen], screen] as const),
  [CREATION_STRATEGY_PATH, CREATION_SCREEN.SUMMARY],
]);

export const creationStrategySearchSchema = strategySearchSchema.extend({
  mode: z.enum([STRATEGY_MODE.COMPOSITION]).optional(),
  start: z.enum([CREATION_STRATEGY_START.EMPTY]).optional(),
});

export interface CreationStep {
  id: CreationScreen;
  label: string;
}

export const CREATION_STEPS: CreationStep[] = [
  { id: CREATION_SCREEN.OBJECTIVE, label: "Portafolio" },
  { id: CREATION_SCREEN.HORIZON, label: "Inversión" },
  { id: CREATION_SCREEN.GOAL, label: "Meta" },
  { id: CREATION_SCREEN.SUMMARY, label: "Resumen" },
];

export const ASSET_PORTFOLIO_ASSET_PERCENTAGE = 99.5;

export const ASSET_PORTFOLIO_CASH_PERCENTAGE = 0.5;

const OBJECTIVE_IMAGES_BASE_URL =
  "https://storage.googleapis.com/racional-images/portfolios";

export const OBJECTIVE_IMAGE_SIZE = {
  MEDIUM: "medium",
  LARGE: "large",
} as const;

export type ObjectiveImageSize = (typeof OBJECTIVE_IMAGE_SIZE)[keyof typeof OBJECTIVE_IMAGE_SIZE];

export const OBJECTIVE_LAYOUT = {
  LIST: "list",
  GRID: "grid",
} as const;

export type ObjectiveLayout = (typeof OBJECTIVE_LAYOUT)[keyof typeof OBJECTIVE_LAYOUT];

export interface ObjectiveOption {
  value: InvestmentObjectiveKey;
  label: string;
  image: string;
  imageSize: ObjectiveImageSize;
}

export const OBJECTIVE_OPTIONS: ObjectiveOption[] = [
  { value: INVESTMENT_OBJECTIVE_KEY.GROW_MONEY, label: "Crecer mi plata", image: `${OBJECTIVE_IMAGES_BASE_URL}/money-bag.png`, imageSize: OBJECTIVE_IMAGE_SIZE.MEDIUM },
  { value: INVESTMENT_OBJECTIVE_KEY.RETIREMENT, label: "Aumentar mi pensión", image: `${OBJECTIVE_IMAGES_BASE_URL}/retire.png`, imageSize: OBJECTIVE_IMAGE_SIZE.MEDIUM },
  { value: INVESTMENT_OBJECTIVE_KEY.NEW_HOME, label: "Vivienda", image: `${OBJECTIVE_IMAGES_BASE_URL}/sofa.png`, imageSize: OBJECTIVE_IMAGE_SIZE.MEDIUM },
  { value: INVESTMENT_OBJECTIVE_KEY.VACATION, label: "Viajar", image: `${OBJECTIVE_IMAGES_BASE_URL}/plane.png`, imageSize: OBJECTIVE_IMAGE_SIZE.MEDIUM },
  { value: INVESTMENT_OBJECTIVE_KEY.EMERGENCY, label: "Emergencias", image: `${OBJECTIVE_IMAGES_BASE_URL}/bill.png`, imageSize: OBJECTIVE_IMAGE_SIZE.LARGE },
  { value: INVESTMENT_OBJECTIVE_KEY.EDUCATION, label: "Estudio", image: `${OBJECTIVE_IMAGES_BASE_URL}/college.png`, imageSize: OBJECTIVE_IMAGE_SIZE.LARGE },
  { value: INVESTMENT_OBJECTIVE_KEY.CHILDREN, label: "Hijo/hija", image: `${OBJECTIVE_IMAGES_BASE_URL}/teenagers.png`, imageSize: OBJECTIVE_IMAGE_SIZE.LARGE },
];

export interface ChoiceOption {
  value: number;
  label: string;
}

export const INITIAL_AMOUNT_OPTIONS: ChoiceOption[] = [
  { value: 100_000, label: "CLP 100.000" },
  { value: 200_000, label: "CLP 200.000" },
  { value: 500_000, label: "CLP 500.000" },
  { value: 1_000_000, label: "CLP 1.000.000" },
];

export const MONTHLY_AMOUNT_OPTIONS: ChoiceOption[] = [
  { value: 50_000, label: "CLP 50.000" },
  { value: 100_000, label: "CLP 100.000" },
  { value: 150_000, label: "CLP 150.000" },
  { value: 1_000_000, label: "CLP 1.000.000" },
];

export const GOAL_AMOUNT_OPTIONS: ChoiceOption[] = [
  { value: 250_000, label: "CLP 250.000" },
  { value: 1_000_000, label: "CLP 1.000.000" },
  { value: 25_000_000, label: "CLP 25.000.000" },
];

export const RISK_LEVEL_MIN = 1;

export const RISK_LEVEL_MAX = 10;

export const DEFAULT_RISK_LEVEL = 5;

export const DEFAULT_INVESTMENT_HORIZON = 1;

export const CREATION_COPY = {
  exit: "Volver al inicio",
  back: "Volver",
  next: "Continuar",
  skip: "Completar más tarde",
  createPersonalized: "Crear Portafolio personalizado",
  create: "Crear Portafolio",
  personalizeTitle: "Personalizar estrategia",
  objectiveTitle: "Qué objetivo te representa mejor",
  objectiveSubtitle: "Te haremos una recomendación según tu meta y perfil. Puedes personalizarla después.",
  horizonTitle: "Simula tus ahorros",
  horizonSubtitle:
    "Estos montos son sólo referenciales, tú decides cada vez que realizas un depósito.",
  horizonLabel: "¿Por cuánto tiempo?",
  horizonPlaceholder: "Selecciona",
  initialLabel: "Inversión inicial",
  monthlyLabel: "Inversión mensual",
  goalTitle: "Cuánto te gustaría juntar",
  amountPlaceholder: "0",
  selectOption: "Selecciona una opción",
  summaryTitle: "Tu Portafolio recomendado",
  summaryTitlePrefix: "Así invertirá tu Portafolio",
  riskLevel: "Nivel de riesgo",
  horizon: "Horizonte",
  composition: "En qué invierte",
  edit: "Editar",
  personalize: "Personalizar",
  summaryPanelLabel: "Vista del Portafolio recomendado",
  previewError: "No pudimos armar tu Portafolio recomendado.",
  createError: "No pudimos crear tu Portafolio. Intenta nuevamente",
  restricted:
    "No se pudo crear el Portafolio porque tu cuenta está restringida, para resolver esto contáctate con Soporte",
  onboardingIncomplete: "Completa tu registro para crear un Portafolio",
  retry: "Reintentar",
} as const;

export const CREATION_ERROR_BY_CODE: ReadonlyMap<string, string> = new Map([
  [API_ERROR_CODE.USER_OPERATION_RESTRICTED, CREATION_COPY.restricted],
  [API_ERROR_CODE.ONBOARDING_INCOMPLETE, CREATION_COPY.onboardingIncomplete],
  [PORTFOLIO_ERROR_CODE.RISK_INFO_REQUIRED, CREATION_COPY.onboardingIncomplete],
]);

export const SUMMARY_PANEL = {
  PROJECTION: "projection",
  COMPOSITION: "composition",
} as const;

export type SummaryPanel = (typeof SUMMARY_PANEL)[keyof typeof SUMMARY_PANEL];

export const SUMMARY_PANEL_OPTIONS: PillTabOption<SummaryPanel>[] = [
  { value: SUMMARY_PANEL.PROJECTION, label: "Proyección", icon: "trendingUp" },
  { value: SUMMARY_PANEL.COMPOSITION, label: "Composición", icon: "chartPie" },
];

export const PROJECTION_COPY = {
  ariaLabel: "Proyección optimista, esperada y pesimista del valor de tu Portafolio en el tiempo",
  titlePrefix: "Proyección a",
  yearSuffix: "año",
  yearsSuffix: "años",
  estimateSuffix: "estimado",
  contributionsLabel: "Aportes",
  disclaimer: "Nota: No podemos predecir el futuro; estas proyecciones son sólo referenciales.",
  disclaimerLink: "Ver más.",
  disclaimerUrl:
    "https://ayuda.racional.cl/es/articles/16313318-proyeccion-referencial-en-la-creacion-de-tus-portafolios",
} as const;

export const RISK_LEVEL_TITLES = [
  "Muy conservador",
  "Conservador",
  "Conservador +",
  "Moderado bajo",
  "Moderado",
  "Moderado +",
  "Crecimiento",
  "Crecimiento +",
  "Casi al límite",
  "Al límite",
];

export const RISK_BUCKET = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
} as const;

export type RiskBucket = (typeof RISK_BUCKET)[keyof typeof RISK_BUCKET];

export const RISK_BUCKET_THRESHOLDS = { LOW_MAX: 3, MEDIUM_MAX: 7 } as const;

export const RISK_BUCKET_LABEL: Record<RiskBucket, string> = {
  [RISK_BUCKET.LOW]: "Riesgo bajo",
  [RISK_BUCKET.MEDIUM]: "Riesgo medio",
  [RISK_BUCKET.HIGH]: "Riesgo alto",
};

export const RISK_DESCRIPTION: Record<RiskBucket, Record<HorizonBucket, string>> = {
  [RISK_BUCKET.LOW]: {
    [HORIZON_BUCKET.SHORT_TERM]:
      "Estabilidad para el día a día. Casi todo en renta fija: tu plata está lista cuando la necesites, con mínimos vaivenes.",
    [HORIZON_BUCKET.MEDIUM_TERM]:
      "Crecer con red de seguridad. Priorizamos la estabilidad y sumamos un poco de retorno para no quedarte atrás de la inflación.",
    [HORIZON_BUCKET.LONG_TERM]:
      "Crecer sin jugártela de más. Ya trae una buena base de acciones, pero mantiene un colchón estable que amortigua.",
  },
  [RISK_BUCKET.MEDIUM]: {
    [HORIZON_BUCKET.SHORT_TERM]:
      "Un poco más de retorno, sin grandes vaivenes. Algo de acciones sobre una base sólida de renta fija.",
    [HORIZON_BUCKET.MEDIUM_TERM]:
      "El equilibrio justo entre crecer y cuidar. Mezclamos acciones y renta fija aceptando los vaivenes normales del mercado.",
    [HORIZON_BUCKET.LONG_TERM]:
      "Mayoría en acciones, con un respaldo estable. Aprovecha el tiempo largo para crecer, con una porción que amortigua.",
  },
  [RISK_BUCKET.HIGH]: {
    [HORIZON_BUCKET.SHORT_TERM]:
      "Más potencial, dentro de lo razonable para el plazo. La mayoría sigue en renta fija; las acciones aportan el empuje.",
    [HORIZON_BUCKET.MEDIUM_TERM]:
      "Foco en crecer, con espacio para recuperar. Mayoría en acciones locales y globales; espera vaivenes en el camino.",
    [HORIZON_BUCKET.LONG_TERM]:
      "Crecimiento puro, para el largo plazo. Prácticamente todo en acciones; las caídas pueden ser fuertes, pero el tiempo juega a tu favor.",
  },
};

export interface PortfolioFeature {
  id: string;
  icon: IconName;
  label: string;
}

export const PORTFOLIO_FEATURES: PortfolioFeature[] = [
  { id: "fee", icon: "circleCheck", label: "Comisión 1,00% al año" },
  { id: "withdraw", icon: "arrowDownToLine", label: "Retira cuando quieras" },
  { id: "indexed", icon: "chartPie", label: "Fondos indexados" },
];

export const SUMMARY_PANEL_EXTRA_HEIGHT = 84;

export interface AssetInfo {
  tags: string;
  description: string;
}

export const ASSET_INFO_BY_ID: ReadonlyMap<string, AssetInfo> = new Map([
  [
    "CFIETFCD",
    {
      tags: "Renta fija · Chile · Riesgo muy bajo",
      description: "Depósitos a plazo de los principales bancos chilenos.",
    },
  ],
  [
    "CFIETFCC",
    {
      tags: "Renta fija · Chile · Riesgo bajo",
      description: "Bonos de grandes empresas chilenas. Más retorno, con riesgo acotado.",
    },
  ],
  [
    "LQDCL",
    {
      tags: "Renta fija · Internacional (USD) · Riesgo bajo–medio",
      description: "Bonos de empresas de EE.UU. Exposición internacional y al dólar.",
    },
  ],
  [
    "CFIETFIPSA",
    {
      tags: "Renta variable · Chile · Riesgo medio–alto",
      description: "Las 30 empresas más grandes de Chile. Mayor potencial de crecimiento.",
    },
  ],
  [
    "CFIETFGE",
    {
      tags: "Renta variable · Internacional · Riesgo alto",
      description: "Cerca de 10.000 acciones de todo el mundo. Te diversifica más allá de Chile.",
    },
  ],
  [
    "CFIETFEM",
    {
      tags: "Renta variable · Emergentes · Riesgo muy alto",
      description: "Acciones de economías emergentes. Mayor potencial de retorno, con mayor riesgo.",
    },
  ],
  [
    CASH_ASSET_ID,
    {
      tags: "Liquidez · Sin riesgo de mercado",
      description: "Disponible al instante para que retires sin esperas.",
    },
  ],
]);

export const ASSET_INFO_COPY = {
  fallbackDescription: "Fondo indexado de bajo costo, seleccionado para tu estrategia.",
  confirm: "Entendido",
  close: "Cerrar",
} as const;

export const GOAL_PREFIX = "Meta";
