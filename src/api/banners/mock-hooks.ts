import { useMemo } from "react";
import { useScenario } from "@/scenario/store";
import { bannersFor } from "@/scenario/data";

export function useBanners(placement: string) {
  const state = useScenario((s) => s);
  return useMemo(() => ({ data: bannersFor(state, placement) }), [state, placement]);
}

const DISMISS = { mutate: (_id: string) => {} };

export function useDismissBanner() {
  return DISMISS;
}
