// Datos de prueba para cada escenario. Los textos de UI vienen del código de racional web;
// los montos, fechas y nombres de portafolio son datos inventados para el prototipo.
import type { Banner } from "@racional/api/banners";
import type { InvestmentSummary } from "@racional/api/investments";
import type { MarketQuote } from "@racional/api/market";
import type { RecentMovement } from "@racional/api/movements";
import type { PortfolioChart, PortfolioDetail, PortfolioSummary, PortfolioTips } from "@racional/api/portfolios";
import { Currency, formatCurrency } from "@racional/ui";
import { MARKET, PORTFOLIO_KIND, STAGE, type AlertTone, type ScenarioState } from "./store";

const clp = (amount: number) => formatCurrency(Math.round(amount), Currency.CLP);
const signedClp = (amount: number) => `${amount >= 0 ? "+" : "-"}${clp(Math.abs(amount))}`;

// --- Textos reales del backend (racional-bff-api) ---

// services/asset-benefits/benefits.constants.ts → BENEFIT_CONTENT.art107
const BENEFIT_107_LIR = {
  iconUrl: "https://storage.googleapis.com/racional-images/benefits/107-lir.png",
  text: "Solo pagas 10% de impuesto sobre tus ganancias al vender con el 107 LIR.",
  url: "https://ayuda.racional.cl/es/articles/5884283-es-verdad-que-con-el-107-lir-solo-pago-10-en-impuestos-por-ganancias-de-capital",
};

// utils/pro-portfolios-campaign/pro-portfolios-campaign-content.utils.ts → buildBanner(PORTFOLIO)
const PRO_PORTFOLIOS_CAMPAIGN_BANNER: Banner = {
  id: "pro-portfolios-campaign-portfolio",
  type: "pro_cta",
  placements: ["portfolio"],
  content: {
    title: "Hazte Pro y desde enero pagas 0,35% anual en tus Portafolios.",
    message: "",
    actionLabel: "Ver más",
    dismissible: true,
  },
  action: { kind: "route", value: "/(subscription)/pro-portfolios-campaign" },
};

// Hoy el BFF solo manda pro_cta al placement "portfolio". Para ver los demás tipos se usan
// copys reales de otros placements (indicado en cada uno) o placeholders si el copy es dinámico.

// Campaign: título/mensaje/imagen vienen de Firestore (campaign-banner.source.ts) → placeholder.
const CAMPAIGN_BANNER: Banner = {
  id: "campaign-prototipo",
  type: "campaign",
  placements: ["portfolio"],
  content: {
    title: "[Título de campaña · Firestore, no verificado]",
    message: "[Mensaje de campaña · no verificado]",
    bgImage: null,
    textColor: null,
  },
  action: { kind: "none", value: "" },
};

// Pro checkbox: withdrawal-usd-pro-banner.source.ts (placement withdrawal_usd).
const PRO_CHECKBOX_BANNER: Banner = {
  id: "withdrawal-usd-pro",
  type: "pro_checkbox",
  placements: ["portfolio"],
  content: {
    title: "Ahorra $9.200/mes en promedio",
    message: "por ser Pro, al cambiar dólares",
    label: "Quiero recibir mi retiro al instante con Racional PRO",
  },
  action: { kind: "none", value: "" },
};

const alertBanner = (id: string, variant: AlertTone, title: string, message: string, actionLabel: string): Banner => ({
  id,
  type: "alert",
  placements: ["portfolio"],
  content: { title, message, actionLabel, variant, dismissible: true },
  action: { kind: "none", value: "" },
});

// Alert: un copy real por tono, de otros placements del BFF. Success no tiene ninguno → placeholder.
const ALERT_BANNERS: Record<AlertTone, Banner> = {
  // restart-banner.source.ts (home)
  info: alertBanner(
    "restart-banner",
    "info",
    "Tu historial parte desde tu retiro",
    "Retiraste todo el 5 dic 2026, así que desde ese día tu rentabilidad y tus gráficos parten de cero. Puedes cambiarlo en Preferencias.",
    "Ir a Preferencias",
  ),
  success: alertBanner(
    "alert-success-prototipo",
    "success",
    "[Título alert success · no verificado]",
    "[Mensaje · no hay alert success en el BFF]",
    "[Acción]",
  ),
  // subscription-status-banner.source.ts (my_subscription)
  warning: alertBanner(
    "subscription-awaiting-payment-method",
    "warning",
    "Agrega una tarjeta para seguir con Pro",
    "Tu mes gratis dura hasta el 5 ene. Con una tarjeta, el primer cobro es ese día y sigues con todos tus beneficios Pro.",
    "Agregar tarjeta",
  ),
  // subscription-status-banner.source.ts (my_subscription)
  error: alertBanner(
    "subscription-failed-payment",
    "error",
    "Tu pago fue rechazado",
    "No pudimos procesar el cobro de tu suscripción. Actualiza tu medio de pago para mantener tus beneficios Pro.",
    "Actualizar medio de pago",
  ),
};

// Los tips vienen de Firestore (no están en el código): se muestran como placeholder.
const TIPS: PortfolioTips = {
  tips: [1, 2, 3].map((n) => ({
    id: `tip-${n}`,
    title: `[Tip ${n} · contenido de Firestore, no verificado]`,
    subtitle: "[no verificado]",
    icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><rect width='32' height='32' rx='8' fill='%23d4d4d8'/></svg>",
    displayOrder: n,
  })),
};

// --- Portafolios ---

interface Holding {
  assetId: string;
  assetName?: string;
  target: number;
  price: number;
  dayPercent: number;
  art107?: boolean;
}

// Caja: racional-bff-api exige mínimo 0,5% de CASH en toda estrategia
// (constants/portfolios/strategy-validation.constants.ts → CASH_MINIMUM_PERCENTAGE).
const CASH: Holding = { assetId: "CASH", target: 0.5, price: 1, dayPercent: 0 };

const PERSONALIZED_HOLDINGS: Holding[] = [
  { assetId: "BCI", assetName: "Banco de Crédito e Inversiones", target: 99.5, price: 31_250, dayPercent: 0.84, art107: true },
  CASH,
];

const RECOMMENDED_HOLDINGS: Holding[] = [
  { assetId: "CFIETFGE", target: 55, price: 1_842, dayPercent: 0.42 },
  { assetId: "CFMDIVO", target: 25, price: 2_315, dayPercent: -0.18, art107: true },
  { assetId: "CFIETFCC", target: 19.5, price: 1_203, dayPercent: 0.05 },
  CASH,
];

const BASE = {
  [PORTFOLIO_KIND.PERSONALIZED]: {
    id: "portafolio-personalizado-bci",
    portfolioName: "Portafolio BCI",
    isPersonalizedPortfolio: true,
    holdings: PERSONALIZED_HOLDINGS,
  },
  [PORTFOLIO_KIND.RECOMMENDED]: {
    id: "portafolio-recomendado",
    portfolioName: "Vivienda",
    isPersonalizedPortfolio: false,
    investmentObjective: "new_home" as const,
    investmentHorizon: 10,
    riskLevel: 6,
    holdings: RECOMMENDED_HOLDINGS,
  },
};

const FIRST_DEPOSIT_AMOUNT = 500_000;
const ACTIVE = { total: 2_384_512, input: 2_150_000, day: 6_120, dayPct: 0.26 };
const GOAL_AMOUNT = 10_000_000;

function zeroAmounts() {
  return {
    totalAmount: 0,
    totalAmountFormatted: clp(0),
    profitAmount: 0,
    profitAmountFormatted: clp(0),
    profitPercentage: 0,
    dailyProfitAmount: 0,
    dailyProfitAmountFormatted: clp(0),
    dailyProfitPercentage: 0,
    accumulatedInputAmount: 0,
    accumulatedInputAmountFormatted: clp(0),
  };
}

function activeAmounts() {
  const profit = ACTIVE.total - ACTIVE.input;
  const pct = (profit / ACTIVE.input) * 100;
  const period = (p: number) => ({ pct: p, amount: signedClp((ACTIVE.total * p) / 100) });
  const week = period(0.9);
  const mtd = period(1.4);
  const month = period(2.1);
  const ytd = period(7.8);
  const year = period(8.6);
  return {
    totalAmount: ACTIVE.total,
    totalAmountFormatted: clp(ACTIVE.total),
    profitAmount: profit,
    profitAmountFormatted: signedClp(profit),
    profitPercentage: pct,
    dailyProfitAmount: ACTIVE.day,
    dailyProfitAmountFormatted: signedClp(ACTIVE.day),
    dailyProfitPercentage: ACTIVE.dayPct,
    accumulatedInputAmount: ACTIVE.input,
    accumulatedInputAmountFormatted: clp(ACTIVE.input),
    weekProfitPercentage: week.pct,
    weekProfitAmountFormatted: week.amount,
    mtdProfitPercentage: mtd.pct,
    mtdProfitAmountFormatted: mtd.amount,
    monthProfitPercentage: month.pct,
    monthProfitAmountFormatted: month.amount,
    ytdProfitPercentage: ytd.pct,
    ytdProfitAmountFormatted: ytd.amount,
    yearProfitPercentage: year.pct,
    yearProfitAmountFormatted: year.amount,
  };
}

export function portfolioDetailFor(state: ScenarioState): PortfolioDetail {
  const base = BASE[state.portfolio];
  const active = state.stage === STAGE.ACTIVE;
  const amounts = active ? activeAmounts() : zeroAmounts();
  const strategic = base.holdings.map((holding) => ({
    assetId: holding.assetId,
    assetName: holding.assetName,
    percentage: holding.target,
    benefits: holding.art107 ? [{ id: "art107", label: "107 LIR" }] : undefined,
  }));
  const composition = active
    ? base.holdings.map((holding, index) => {
        // Pequeña desviación respecto de la estrategia para que se vea real.
        const invested = base.holdings.filter((h) => h.assetId !== "CASH").length;
        const drift =
          holding.assetId === "CASH" || invested < 2 ? 0 : index === 0 ? 1.2 : -1.2 / (invested - 1);
        const percentage = holding.target + drift;
        const amount = (ACTIVE.total * percentage) / 100;
        return {
          assetId: holding.assetId,
          assetName: holding.assetName,
          amount,
          amountFormatted: clp(amount),
          percentage,
          amountOfShares: holding.assetId === "CASH" ? undefined : amount / holding.price,
        };
      })
    : [];
  const goalProgress = active ? (ACTIVE.total / GOAL_AMOUNT) * 100 : 0;

  return {
    id: base.id,
    portfolioName: base.portfolioName,
    investmentObjective: "investmentObjective" in base ? base.investmentObjective : undefined,
    investmentHorizon: "investmentHorizon" in base ? base.investmentHorizon : undefined,
    riskLevel: "riskLevel" in base ? base.riskLevel : undefined,
    isPersonalizedPortfolio: base.isPersonalizedPortfolio,
    ...amounts,
    composition,
    strategicPortfolioComposition: { portfolio: strategic },
    benefits: base.holdings.some((holding) => holding.art107) ? [BENEFIT_107_LIR] : [],
    canDelete: state.stage === STAGE.NEW,
    canArchive: active,
    createdAtYear: 2026,
    ...(state.goal
      ? {
          goalAmount: GOAL_AMOUNT,
          goalAmountFormatted: clp(GOAL_AMOUNT),
          goalProgress,
          goalYear: 2036,
        }
      : {}),
  } as PortfolioDetail;
}

export function portfolioSummaryFor(state: ScenarioState): PortfolioSummary {
  const detail = portfolioDetailFor(state);
  return {
    id: detail.id,
    portfolioName: detail.portfolioName,
    investmentObjective: detail.investmentObjective,
    totalAmount: detail.totalAmount,
    totalAmountFormatted: detail.totalAmountFormatted,
    profitAmount: detail.profitAmount,
    profitAmountFormatted: detail.profitAmountFormatted,
    profitPercentage: detail.profitPercentage,
    dailyProfitAmount: detail.dailyProfitAmount,
    dailyProfitPercentage: detail.dailyProfitPercentage,
    goalProgress: detail.goalAmount ? detail.goalProgress : undefined,
  };
}

// --- Gráfico ---

const DAY_MS = 24 * 60 * 60 * 1000;
const TODAY = new Date("2026-12-07T15:00:00-03:00").getTime();
const MONTHS_OF_HISTORY = 14;

function historyPoints(): { timestamp: number; value: number; contributions: number }[] {
  const days = MONTHS_OF_HISTORY * 30;
  const monthlyInput = ACTIVE.input / MONTHS_OF_HISTORY;
  const points = [];
  for (let day = 0; day <= days; day += 3) {
    const monthsElapsed = Math.min(MONTHS_OF_HISTORY, Math.floor(day / 30) + 1);
    const contributions = monthlyInput * monthsElapsed;
    const progress = day / days;
    const growth = 1 + 0.109 * progress + 0.018 * Math.sin(day / 11) + 0.01 * Math.sin(day / 3.7);
    points.push({ timestamp: TODAY - (days - day) * DAY_MS, value: contributions * growth, contributions });
  }
  const last = points[points.length - 1];
  last.value = ACTIVE.total;
  last.contributions = ACTIVE.input;
  return points;
}

const PERIOD_DAYS: Record<string, number> = { "1D": 1, "1S": 7, MTD: 7, "1M": 30, YTD: 340, "1A": 365 };

function projection(state: ScenarioState): PortfolioChart {
  const active = state.stage === STAGE.ACTIVE;
  const start = active ? ACTIVE.total : FIRST_DEPOSIT_AMOUNT;
  const years = 10;
  const monthly = 100_000;
  const data = [];
  const pessimistic = [];
  const optimistic = [];
  for (let month = 0; month <= years * 12; month += 3) {
    const contributions = start + monthly * month;
    const rate = (r: number) => contributions * Math.pow(1 + r / 12, month * 0.55);
    const timestamp = new Date(TODAY + month * 30 * DAY_MS).toISOString();
    data.push({ timestamp, value: rate(0.07), contributions, isProjected: true });
    pessimistic.push({ timestamp, value: rate(0.03), isProjected: true });
    optimistic.push({ timestamp, value: rate(0.11), isProjected: true });
  }
  return { data, scenarios: { pessimistic, optimistic } };
}

export function portfolioChartFor(state: ScenarioState, period: string): PortfolioChart {
  if (period === "Futuro") return projection(state);
  if (state.stage !== STAGE.ACTIVE) return { data: [] };
  const all = historyPoints();
  if (period === "1D") {
    const points = [];
    for (let minute = 0; minute <= 390; minute += 10) {
      const value = ACTIVE.total - ACTIVE.day + ACTIVE.day * (minute / 390) + 2_500 * Math.sin(minute / 23);
      points.push({ timestamp: new Date(TODAY - (390 - minute) * 60_000).toISOString(), value, contributions: ACTIVE.total - ACTIVE.day });
    }
    return { data: points };
  }
  const days = PERIOD_DAYS[period];
  const from = days === undefined ? -Infinity : TODAY - days * DAY_MS;
  return {
    data: all
      .filter((point) => point.timestamp >= from)
      .map((point) => ({ timestamp: new Date(point.timestamp).toISOString(), value: point.value, contributions: point.contributions })),
  };
}

// --- Movimientos ---

function movement(id: string, daysAgo: number, amount: number, status: "complete" | "pending"): RecentMovement {
  const createdAt = new Date(TODAY - daysAgo * DAY_MS).toISOString();
  return {
    id,
    // Label real del BFF: constants/movements/types.ts → DEPOSIT = 'Depósito'
    label: "Depósito",
    date: new Intl.DateTimeFormat("es-CL", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(createdAt)),
    createdAt,
    amount,
    currency: "CLP",
    type: "deposit",
    status,
    distribution: "none",
    isPrize: false,
    fromRecurring: false,
  };
}

export function movementsFor(state: ScenarioState): RecentMovement[] {
  if (state.stage === STAGE.NEW) return [];
  if (state.stage === STAGE.FIRST_DEPOSIT) return [movement("mov-1", 0, FIRST_DEPOSIT_AMOUNT, "pending")];
  return [
    movement("mov-6", 2, 150_000, "complete"),
    movement("mov-5", 33, 150_000, "complete"),
    movement("mov-4", 64, 200_000, "complete"),
    movement("mov-3", 95, 150_000, "complete"),
    movement("mov-2", 126, 1_000_000, "complete"),
    movement("mov-1", 157, 500_000, "complete"),
  ];
}

// --- Banners, tips, resumen y precios ---

export function bannersFor(state: ScenarioState, placement: string): Banner[] {
  if (placement !== "portfolio") return [];
  return [
    state.alert ? ALERT_BANNERS[state.alertTone] : null,
    state.campaign ? CAMPAIGN_BANNER : null,
    state.proCta ? PRO_PORTFOLIOS_CAMPAIGN_BANNER : null,
    state.proCheckbox ? PRO_CHECKBOX_BANNER : null,
  ].filter((banner): banner is Banner => banner !== null);
}

export function tipsFor(): PortfolioTips {
  return TIPS;
}

export function investmentSummaryFor(state: ScenarioState): InvestmentSummary {
  const detail = portfolioDetailFor(state);
  return {
    views: {
      total: null,
      stocks: null,
      portfolios: {
        currency: "CLP",
        totals: {
          totalAmount: detail.totalAmount,
          totalAmountFormatted: detail.totalAmountFormatted,
          performance:
            detail.totalAmount > 0
              ? { Inicio: { percentage: detail.profitPercentage, amount: detail.profitAmount, amountFormatted: detail.profitAmountFormatted } }
              : undefined,
        },
        isMarketOpen: state.market === MARKET.OPEN,
        updatedAtLabel: "Hoy",
      },
    },
  };
}

export function quotesFor(state: ScenarioState): Map<string, MarketQuote> {
  const holdings = BASE[state.portfolio].holdings.filter((holding) => holding.assetId !== "CASH");
  return new Map(
    holdings.map((holding) => [
      `${holding.assetId}.CL`,
      {
        ticker: `${holding.assetId}.CL`,
        name: holding.assetName ?? holding.assetId,
        type: "stock",
        currency: "CLP",
        iconUrl: null,
        ytdPercent: null,
        price: holding.price,
        dayPercent: holding.dayPercent,
      } as unknown as MarketQuote,
    ]),
  );
}
