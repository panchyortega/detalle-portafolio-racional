import { usePortfolioDetail } from "@racional/api/portfolios";
import type { PortfolioMenuOption } from "@/modules/portfolios/detail/constants/portfolio-detail";
import { usePortfolioOperations } from "@/modules/portfolios/operations/hooks/use-portfolio-operations";

export function usePortfolioDetailScreen(portfolioId: string) {
  const { data: portfolio } = usePortfolioDetail(portfolioId);
  // Prototipo: los modales del menú (editar nombre, meta, etc.) no están replicados.
  const menu = { select: (_option: PortfolioMenuOption) => {}, openGoal: () => {} };
  const operations = usePortfolioOperations();
  return { portfolio, menu, operations };
}
