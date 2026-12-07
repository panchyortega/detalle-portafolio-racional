// Prototipo: el flujo de depósito no está replicado, la acción no navega.
export type DepositSource = string;

export function useDepositEntry(_source?: DepositSource) {
  return (_target: { portfolioId?: string; amount?: number } = {}) => Promise.resolve();
}
