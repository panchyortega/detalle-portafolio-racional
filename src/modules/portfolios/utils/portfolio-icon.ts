import type { IconName } from "@racional/ui";
import type { PortfolioSummary } from "@racional/api/portfolios";

const OBJECTIVE_ICONS = new Map<number, IconName>([
  [0, "plane"],
  [1, "house"],
  [2, "umbrella"],
  [3, "graduationCap"],
  [4, "piggyBank"],
  [5, "armchair"],
  [6, "baby"],
  [7, "landmark"],
]);

const OBJECTIVE_BY_NAME = new Map<string, IconName>([
  ["Viajar", "plane"],
  ["vacation", "plane"],
  ["Vivienda", "house"],
  ["new_home", "house"],
  ["Emergencias", "umbrella"],
  ["emergency", "umbrella"],
  ["Estudios", "graduationCap"],
  ["education", "graduationCap"],
  ["Generales", "piggyBank"],
  ["grow_money", "piggyBank"],
  ["Conservador", "piggyBank"],
  ["Moderado", "piggyBank"],
  ["Agresivo", "piggyBank"],
  ["Pensión", "armchair"],
  ["Pension", "armchair"],
  ["retirement", "armchair"],
  ["Hijos", "baby"],
  ["Children", "baby"],
  ["children", "baby"],
  ["Depósito a Plazo", "landmark"],
  ["DAP", "landmark"],
]);

const DEFAULT_ICON: IconName = "target";

export function getPortfolioIcon(
  portfolio: Pick<PortfolioSummary, "childInfo" | "investmentObjective">,
): IconName {
  if (portfolio.childInfo?.icon != null) return "baby";

  const objective = portfolio.investmentObjective;
  const asNumber = Number(objective);

  if (Number.isInteger(asNumber)) {
    const byNumber = OBJECTIVE_ICONS.get(asNumber);
    if (byNumber) return byNumber;
  }

  return OBJECTIVE_BY_NAME.get(String(objective)) ?? DEFAULT_ICON;
}
