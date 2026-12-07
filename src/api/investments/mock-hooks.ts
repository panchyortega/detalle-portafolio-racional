import { useMemo } from "react";
import { useScenario } from "@/scenario/store";
import { investmentSummaryFor } from "@/scenario/data";

export function useInvestmentSummary() {
  const state = useScenario((s) => s);
  return useMemo(() => ({ data: investmentSummaryFor(state) }), [state]);
}
