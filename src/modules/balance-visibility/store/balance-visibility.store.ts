// En el prototipo el modo oculto lo controla el escenario (menú flotante).
import { setScenario, useScenario } from "@/scenario/store";

export function toggleBalanceHidden(): void {
  setScenario((state) => ({ ...state, hidden: !state.hidden }));
}

export function resetBalanceHidden(): void {
  setScenario((state) => ({ ...state, hidden: false }));
}

export function useBalanceHidden(): boolean {
  return useScenario((state) => state.hidden);
}
