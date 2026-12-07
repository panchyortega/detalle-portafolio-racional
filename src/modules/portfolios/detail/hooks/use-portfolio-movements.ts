import { MOVEMENT_STATUS_FILTER } from "@racional/api/movements";
import { DEPOSIT_SOURCES } from "@/modules/analytics";
import { useDepositEntry } from "@/modules/deposit/hooks/use-deposit-entry";
import { useLiveMovements } from "@/modules/movements/hooks/use-live-movements";
import { useMovementNavigation } from "@/modules/movements/hooks/use-movement-navigation";
import { rowDate } from "@/modules/movements/utils/row-date";
import { MOVEMENTS_VISIBLE_LIMIT } from "@/modules/portfolios/detail/constants/portfolio-detail";

export function usePortfolioMovements(portfolioId: string) {
  const movements = useLiveMovements({ portfolioId, status: MOVEMENT_STATUS_FILTER.ALL });
  const { goToMovements } = useMovementNavigation();
  const goToDeposit = useDepositEntry(DEPOSIT_SOURCES.PORTFOLIO_DETAIL);

  return {
    recent: movements
      .slice(0, MOVEMENTS_VISIBLE_LIMIT)
      .map((movement) => ({ ...movement, date: rowDate(movement) })),
    seeAll: () => void goToMovements({ portfolio: portfolioId }),
    deposit: () => void goToDeposit({ portfolioId }),
  };
}
