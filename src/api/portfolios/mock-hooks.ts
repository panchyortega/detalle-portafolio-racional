import { useMemo } from "react";
import { useScenario } from "@/scenario/store";
import { portfolioChartFor, portfolioDetailFor, portfolioSummaryFor, tipsFor } from "@/scenario/data";

// Igual que React Query en racional web, cada hook devuelve la misma referencia
// mientras el escenario no cambie (el gráfico depende de esto para no re-renderizar en bucle).

export function usePortfolioDetail(_portfolioId: string) {
  const state = useScenario((s) => s);
  return useMemo(() => ({ data: portfolioDetailFor(state) }), [state]);
}

export function usePortfolios() {
  const state = useScenario((s) => s);
  return useMemo(() => ({ data: { portfolios: [portfolioSummaryFor(state)] } }), [state]);
}

const refetch = () => Promise.resolve();

export function usePortfolioChart(_portfolioId: string, period: string) {
  const state = useScenario((s) => s);
  return useMemo(
    () => ({ data: portfolioChartFor(state, period), isError: false, isFetching: false, refetch }),
    [state, period],
  );
}

const TIPS = { data: tipsFor() };

export function usePortfolioTips() {
  return TIPS;
}
