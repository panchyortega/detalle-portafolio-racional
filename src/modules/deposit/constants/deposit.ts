import { z } from "zod";
import { MIN_DEPOSIT_AMOUNT_CLP } from "@racional/api/deposit";
import { API_ERROR_CODE, API_ERROR_COPY } from "@/modules/errors/constants/api-error-copy";
import { formatClp } from "@/modules/deposit/utils/format-clp";
import staticAsset0 from "@/static/deposit/khipu.png";

const MIN_DEPOSIT_FORMATTED = formatClp(MIN_DEPOSIT_AMOUNT_CLP);

export const DEPOSIT_COPY = {
  title: "Depositar",
  methodTitle: "¿Cómo quieres depositar?",
  paymentMethodTitle: "Forma de pago",
  paymentTitle: "Pagar",
  khipuOption: "Depositar sin salir de Racional",
  bankOption: "Depositar desde mi banco",
  amountHeading: "Ingrese el monto",
  amountPlaceholder: "0",
  minHint: `Deposita desde ${MIN_DEPOSIT_FORMATTED}`,
  fxApproxPrefix: "≈",
  fxApproxSuffix: "aprox",
  fxRatePrefix: "≈ USD/CLP",
  fxRateSuffix: "aprox.",
  drivewealthDisclaimer:
    "Al continuar, los dólares serán enviados a tu cuenta en DriveWealth LLC.",
  continue: "Continuar",
  creating: "Estamos creando la orden",
  preparing: "Preparando tu pago…",
  successHeading: "¡Depósito creado!",
  successWalletBody: "Te avisaremos cuando tus dólares estén comprados.",
  viewDetails: "Ver detalles",
  createAnother: "Crear otro depósito",
  errorHeading: "No pudimos procesar tu pago",
  createError: "No pudimos crear tu depósito. Inténtalo nuevamente.",
  portfolioError:
    "No pudimos preparar el depósito para este Portafolio. Inténtalo nuevamente.",
  restricted:
    "No se pudo crear el depósito porque tu cuenta está restringida, para resolver esto contáctate con Soporte",
  retry: "Reintentar",
  back: "Volver",
  close: "Cerrar",
  help: "Cómo depositar",
  startHint: "Comienza con solo CLP 5.000",
  vectorDisclaimer: "Tus depósitos serán recibidos por Vector Capital, corredora regulada por la CMF.",
} as const;

export const bankSubtitleFor = (amount: string) =>
  `Deposita ${amount} con una cuenta con tu RUT`;

export const khipuSubtitleFor = (amount: string) =>
  `Transfiere ${amount} directo con Khipu`;

export const DEPOSIT_DESTINATION = {
  PORTFOLIO: "portfolio",
  WALLET: "wallet",
} as const;

export type DepositDestination =
  (typeof DEPOSIT_DESTINATION)[keyof typeof DEPOSIT_DESTINATION];

export const DEPOSIT_SAVED_DISTRIBUTION = "distribution";

export const DEPOSIT_TARGET = {
  WALLET: "wallet",
  PORTFOLIO: "portfolio",
  PORTFOLIOS: "portfolios",
  SAVED: "saved",
} as const;

export const BANK_PROMPT_COPY = {
  wallet: {
    title: "¿Comprar dólares con cada depósito?",
    description:
      "Tus próximos depósitos se convertirán a dólares automáticamente y quedarán en tu Billetera de Stocks. Puedes modificar cuando quieras.",
  },
  portfolio: (name: string) => ({
    title: `¿Invertir en ${name || "este Portafolio"} con cada depósito?`,
    description:
      "Tus próximos depósitos se distribuirán automáticamente entre las acciones del Portafolio, según su estrategia. Puedes modificar cuando quieras.",
  }),
  confirm: "Confirmar",
  dismiss: "No por ahora",
} as const;

export const DEPOSIT_DESTINATION_VALUES = [
  DEPOSIT_DESTINATION.PORTFOLIO,
  DEPOSIT_DESTINATION.WALLET,
] as const;

export const DEPOSIT_DESTINATION_COPY = {
  title: "Dónde depositar",
  portfolios: "Portafolios",
  wallet: "Billetera de Stocks",
  createNewPortfolio: "Crear nuevo Portafolio",
  destination: "Destino:",
  fallbackPortfolio: "Portafolio",
} as const;

export const DEPOSIT_VIEW = {
  AMOUNT: "amount",
  METHOD: "method",
  BANK: "bank",
  MONEY: "money",
} as const;

export const DEPOSIT_STEP = {
  DESTINATION: "destination",
  PORTFOLIOS: "portfolios",
  AMOUNT: "amount",
  METHOD: "method",
  BANK: "bank",
  MONEY: "money",
} as const;

export type DepositStep =
  | { kind: typeof DEPOSIT_STEP.DESTINATION }
  | { kind: typeof DEPOSIT_STEP.PORTFOLIOS }
  | { kind: typeof DEPOSIT_STEP.AMOUNT }
  | { kind: typeof DEPOSIT_STEP.METHOD; amount: number }
  | { kind: typeof DEPOSIT_STEP.BANK; amount: number }
  | { kind: typeof DEPOSIT_STEP.MONEY; amount: number };

export const DEPOSIT_MONEY_COPY = {
  usdAction: "Comprar",
  depositAmount: "Depositarás",
  fxRate: "Tipo de cambio estimado",
  receive: "Recibirás estimado",
  usdSuccessAction: "Compra de dólares creada por",
  usdSuccessBody: (usd: string) =>
    `Recibirás aprox. ${usd} en tu Billetera de Stocks. Te avisaremos cuando estén listos.`,
  usdSuccessBodyWithoutRate: "Te avisaremos cuando tus dólares estén comprados.",
  portfolioAction: "Invertir",
  portfolioConnector: "en",
  sendToMarket: "Se enviará al mercado",
  estimatedBuy: "Se comprará estimado",
  commission: "Comisión por transacción",
  negativeCash: "Monto de caja negativa",
  risk: "Riesgo del Portafolio",
  assets: "Acciones a comprar",
  viewAssets: "Ver más",
  emptyValue: "--",
  invest: "Invertir",
  close: "Cerrar",
  assetsTitle: (name: string) => `Inversión en ${name}`,
  estimatedBuyInfo: "Más información sobre el monto estimado",
  previewError: "No pudimos cargar la información",
  portfolioSuccessAction: "Depósito creado de",
  portfolioSuccessConnector: "en tu",
  portfolioSuccessSubject: (name: string) => `Portafolio ${name}`,
  portfolioSuccessBody: "Te avisaremos cuando tu inversión esté completada.",
} as const;

export const DEPOSIT_MONEY_SHEET = {
  ESTIMATED_BUY: "estimated-buy",
  ASSETS: "assets",
} as const;

export type DepositMoneySheet = (typeof DEPOSIT_MONEY_SHEET)[keyof typeof DEPOSIT_MONEY_SHEET];

export const DEPOSIT_MOVEMENT_TYPE = {
  [DEPOSIT_DESTINATION.PORTFOLIO]: "portfolio_buy",
  [DEPOSIT_DESTINATION.WALLET]: "usd_buy",
} as const;

export const OPTIMISTIC_DEPOSIT_COPY = {
  heroPortfolio: "Estamos procesando tu depósito. Te avisaremos cuando tu inversión esté completada.",
  heroWallet: "Estamos procesando tu depósito. Te avisaremos cuando tus dólares estén comprados.",
  titlePortfolio: "Depósito de",
  titleWallet: "Compra de USD",
  detailsWallet: "Tu orden para comprar USD",
  stepReceived: "Depósito recibido",
  stepSent: "Orden enviada",
  stepPortfolioBought: "Acciones compradas",
  stepUsdBought: "Dólares comprados",
  amountRow: "Monto CLP",
  usdAssetId: "USD",
  listLabel: "Depósito",
} as const;

export const depositSuccessBody = (amount: string, destination: DepositDestination) =>
  destination === DEPOSIT_DESTINATION.PORTFOLIO
    ? `Hemos ingresado ${amount} a tu Portafolio para comprar tus acciones`
    : `Depositaste ${amount}`;

const DEPOSIT_ERROR_CODE = {
  PORTFOLIO_NOT_FOUND: "PORTFOLIO_NOT_FOUND",
  PORTFOLIO_USER_MISMATCH: "PORTFOLIO_USER_MISMATCH",
  NO_STRATEGIC_COMPOSITION: "NO_STRATEGIC_COMPOSITION",
} as const;

export const DEPOSIT_ERROR_COPY_BY_CODE: ReadonlyMap<string, string> = new Map([
  [API_ERROR_CODE.USER_OPERATION_RESTRICTED, DEPOSIT_COPY.restricted],
  [API_ERROR_CODE.DRIVEWEALTH_ACCESS_DENIED, API_ERROR_COPY.drivewealthDenied],
  [DEPOSIT_ERROR_CODE.PORTFOLIO_NOT_FOUND, DEPOSIT_COPY.portfolioError],
  [DEPOSIT_ERROR_CODE.PORTFOLIO_USER_MISMATCH, DEPOSIT_COPY.portfolioError],
  [DEPOSIT_ERROR_CODE.NO_STRATEGIC_COMPOSITION, DEPOSIT_COPY.portfolioError],
]);

export const AMOUNT_BELOW_MINIMUM_MESSAGE = "Amount must be greater than";

export const BANK_ACCOUNT_COPY = {
  copyData: "Copiar datos",
  copied: "Copiado",
  copyField: "Copiar",
  copyError: "No se pudo copiar al portapapeles",
  scheduleDeposits: "Programar depósitos",
  footer:
    "Tus transferencias serán recibidas y operadas por Vector Capital, Corredora de Bolsa regulada por la CMF.",
  errorMessage:
    "No pudimos cargar los datos de la cuenta. Por favor, intenta de nuevo.",
} as const;

export const BANK_ACCOUNT_ROW_LABELS = {
  beneficiaryName: "Nombre",
  rut: "RUT",
  email: "Email",
  bankName: "Banco",
  accountType: "Tipo de cuenta",
  accountNumber: "N° cuenta",
} as const;

export const REFERRAL_PROMO_COPY = {
  title: "¿Tienes un código promocional?",
  subtitle: "Recibe tu primera inversión gratis en Stocks o Portafolios",
  cta: "Canjear",
} as const;

export const KHIPU_STYLE = {
  light: { theme: "light", backgroundColor: "#FFFFFF" },
  dark: { theme: "dark", backgroundColor: "#000000" },
} as const;

export const KHIPU_LOAD_FALLBACK_MS = 6000;

export const DEPOSIT_PATH = "/deposit";

export const DEPOSIT_CLOSE_BUTTON_ID = "deposit-close";

export const DEPOSIT_EXIT_PATH = "/home";

export const KHIPU_LOGO = staticAsset0;

export const KHIPU_LOCALE = "es_CL";

export const DEPOSIT_QUICK_AMOUNTS_CLP = [100_000, 500_000, 1_000_000];

export const FIRST_INVESTMENT_QUICK_AMOUNTS_CLP = [20_000, 50_000, 250_000];

export const START_HINT_AMOUNT_CLP = 5000;

export const DEPOSIT_ENTRY = {
  FIRST_INVESTMENT: "first-investment",
} as const;

export type DepositEntry = (typeof DEPOSIT_ENTRY)[keyof typeof DEPOSIT_ENTRY];

export function quickAmountsFor(entry: DepositEntry | undefined): number[] {
  return entry === DEPOSIT_ENTRY.FIRST_INVESTMENT
    ? FIRST_INVESTMENT_QUICK_AMOUNTS_CLP
    : DEPOSIT_QUICK_AMOUNTS_CLP;
}

export const DEPOSIT_VIDEO_TUTORIAL_URL =
  "https://ayuda.racional.cl/es/articles/11408329-como-depositar-por-la-app-video";

export const SCHEDULE_DEPOSITS_HELP_URL =
  "https://ayuda.racional.cl/es/articles/5552204-como-puedo-automatizar-y-programar-mis-depositos";

const RETURN_PATH = /^\/(?!\/)/;

export const depositSearchSchema = z.object({
  portfolioId: z.string().optional(),
  destination: z.enum([...DEPOSIT_DESTINATION_VALUES, DEPOSIT_SAVED_DISTRIBUTION]).optional(),
  allocations: z
    .array(z.object({ portfolioId: z.string().min(1), percentage: z.number().min(0).max(100) }))
    .optional(),
  view: z
    .enum([DEPOSIT_VIEW.AMOUNT, DEPOSIT_VIEW.METHOD, DEPOSIT_VIEW.BANK, DEPOSIT_VIEW.MONEY])
    .optional(),
  from: z.string().regex(RETURN_PATH).optional().catch(undefined),
  amount: z.coerce.number().int().positive().optional(),
  funding: z.string().min(1).optional().catch(undefined),
  entry: z.enum([DEPOSIT_ENTRY.FIRST_INVESTMENT]).optional(),
});

export type DepositSearch = z.infer<typeof depositSearchSchema>;
