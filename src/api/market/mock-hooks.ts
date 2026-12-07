import { useScenario } from "@/scenario/store";
import { quotesFor } from "@/scenario/data";

export function useAssetQuotesByTicker(_tickers: string[]) {
  const state = useScenario((s) => s);
  return { data: quotesFor(state) };
}
