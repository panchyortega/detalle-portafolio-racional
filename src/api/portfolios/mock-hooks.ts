import { useScenario } from "@/scenario/store";
import { portfolioChartFor, portfolioDetailFor, portfolioSummaryFor, tipsFor } from "@/scenario/data";

export function usePortfolioDetail(_portfolioId: string) {
  const state = useScenario((s) => s);
  return { data: portfolioDetailFor(state) };
}

export function usePortfolios() {
  const state = useScenario((s) => s);
  return { data: { portfolios: [portfolioSummaryFor(state)] } };
}

export function usePortfolioChart(_portfolioId: string, period: string) {
  const state = useScenario((s) => s);
  return {
    data: portfolioChartFor(state, period),
    isError: false,
    isFetching: false,
    refetch: () => Promise.resolve(),
  };
}

export function usePortfolioTips() {
  return { data: tipsFor() };
}
