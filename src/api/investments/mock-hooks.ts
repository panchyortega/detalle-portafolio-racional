import { useScenario } from "@/scenario/store";
import { investmentSummaryFor } from "@/scenario/data";

export function useInvestmentSummary() {
  const state = useScenario((s) => s);
  return { data: investmentSummaryFor(state) };
}
