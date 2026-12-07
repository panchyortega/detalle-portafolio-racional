import { z } from "zod";
import { PORTFOLIO_ERROR_CODE } from "@racional/api/portfolios";
import type { MutationFeedback } from "@/modules/portfolios/detail/constants/portfolio-detail";

export const STRATEGY_EDIT_COPY = {
  title: "Editar estrategia",
  back: "Volver",
  save: "Guardar",
  personalize: "Personalizar",
  addAsset: "+ Añadir acción",
  strategyHeading: "Estrategia",
  personalized: "Personalizado",
  riskLevel: "Nivel de riesgo",
  horizon: "Horizonte (años)",
  decrease: "Disminuir",
  increase: "Aumentar",
  loadError: "Error al cargar el Portafolio",
  retry: "Reintentar",
  helper:
    "Cambiar tu horizonte o nivel de riesgo, actualizará tu estrategia. Los próximos depósitos seguirán esa configuración.",
} as const;

export const STRATEGY_ADD_COPY = {
  removeSelected: (symbol: string) => `Quitar ${symbol}`,
} as const;

export const STRATEGY_FEEDBACK: MutationFeedback = {
  success: "Estrategia actualizada exitosamente",
  fallback: "Error al actualizar la estrategia, inténtalo nuevamente",
  byCode: new Map([
    [
      PORTFOLIO_ERROR_CODE.STRATEGY_DRIVEWEALTH_NOT_EDITABLE,
      "No es posible editar la estrategia de este Portafolio",
    ],
    [PORTFOLIO_ERROR_CODE.UPDATE_NO_FIELDS, "No hay cambios para guardar"],
  ]),
};

export const STRATEGY_VIEW = {
  ADD: "add",
} as const;

export const strategySearchSchema = z.object({
  view: z.enum([STRATEGY_VIEW.ADD]).optional(),
});

export const STRATEGY_PREVIEW_DEBOUNCE_MS = 500;

export const STRATEGY_SKELETON_ROWS = 4;

export const STRATEGY_MODE = {
  RECOMMENDED: "recommended",
  COMPOSITION: "composition",
} as const;

export type StrategyMode = (typeof STRATEGY_MODE)[keyof typeof STRATEGY_MODE];
