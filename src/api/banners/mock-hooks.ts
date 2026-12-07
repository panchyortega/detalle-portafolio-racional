import { useScenario } from "@/scenario/store";
import { bannersFor } from "@/scenario/data";

export function useBanners(placement: string) {
  const state = useScenario((s) => s);
  return { data: bannersFor(state, placement) };
}

export function useDismissBanner() {
  return { mutate: (_id: string) => {} };
}
