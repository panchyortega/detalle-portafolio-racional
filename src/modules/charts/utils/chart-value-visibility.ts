import type { Currency } from "@racional/ui";
import type { PerformancePanel } from "@/modules/charts/domain/performance-panel";

type ChartValueVisibility = Pick<
  PerformancePanel,
  "axisCurrency" | "tooltip" | "rangeValues"
>;

export function chartValueVisibility(
  balanceHidden: boolean,
  currency: Currency,
): ChartValueVisibility {
  return {
    axisCurrency: balanceHidden ? undefined : currency,
    tooltip: balanceHidden ? "hidden" : "shown",
    rangeValues: balanceHidden ? "hidden" : "shown",
  };
}
