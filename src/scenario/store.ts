import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";

export const PORTFOLIO_KIND = {
  PERSONALIZED: "personalizado",
  RECOMMENDED: "recomendado",
} as const;
export type PortfolioKind = (typeof PORTFOLIO_KIND)[keyof typeof PORTFOLIO_KIND];

export const STAGE = {
  NEW: "nuevo",
  FIRST_DEPOSIT: "primer-deposito",
  ACTIVE: "varios-depositos",
} as const;
export type Stage = (typeof STAGE)[keyof typeof STAGE];

export const VIEW = { CHART: "chart", COMPOSITION: "composition" } as const;
export type View = (typeof VIEW)[keyof typeof VIEW];

export interface ScenarioState {
  portfolio: PortfolioKind;
  stage: Stage;
  goal: boolean;
  promoBanners: boolean;
  infoBanners: boolean;
  hidden: boolean;
  view: View;
  dark: boolean;
}

export const DEFAULT_SCENARIO: ScenarioState = {
  portfolio: PORTFOLIO_KIND.PERSONALIZED,
  stage: STAGE.ACTIVE,
  goal: true,
  promoBanners: true,
  infoBanners: true,
  hidden: false,
  view: VIEW.CHART,
  dark: false,
};

const BOOLEAN_KEYS = ["goal", "promoBanners", "infoBanners", "hidden", "dark"] as const;

function readHash(): ScenarioState {
  if (typeof window === "undefined") return DEFAULT_SCENARIO;
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const state: ScenarioState = { ...DEFAULT_SCENARIO };
  const portfolio = params.get("portafolio");
  if (portfolio && Object.values(PORTFOLIO_KIND).includes(portfolio as PortfolioKind)) {
    state.portfolio = portfolio as PortfolioKind;
  }
  const stage = params.get("estado");
  if (stage && Object.values(STAGE).includes(stage as Stage)) state.stage = stage as Stage;
  const view = params.get("vista");
  if (view === VIEW.CHART || view === VIEW.COMPOSITION) state.view = view;
  for (const key of BOOLEAN_KEYS) {
    const value = params.get(key);
    if (value === "1") state[key] = true;
    if (value === "0") state[key] = false;
  }
  return state;
}

function writeHash(state: ScenarioState): void {
  const params = new URLSearchParams({
    portafolio: state.portfolio,
    estado: state.stage,
    vista: state.view,
  });
  for (const key of BOOLEAN_KEYS) params.set(key, state[key] ? "1" : "0");
  window.history.replaceState(null, "", `#${params.toString()}`);
}

export const scenarioStore = new Store<ScenarioState>(readHash());

if (typeof window !== "undefined") {
  scenarioStore.subscribe(() => writeHash(scenarioStore.state));
  window.addEventListener("hashchange", () => scenarioStore.setState(() => readHash()));
}

export function setScenario(update: (state: ScenarioState) => ScenarioState): void {
  scenarioStore.setState(update);
}

export function useScenario<T>(select: (state: ScenarioState) => T): T {
  return useSelector(scenarioStore, select);
}
