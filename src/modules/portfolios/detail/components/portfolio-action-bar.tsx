import type { PortfolioDetail } from "@racional/api/portfolios";
import { Button, Icon } from "@racional/ui";
import { hasFunds } from "@/modules/portfolios/detail/utils/has-funds";
import {
  OPERATIONS_COPY,
  PORTFOLIO_OPERATION,
  type PortfolioOperation,
} from "@/modules/portfolios/operations/constants/operations";

export interface PortfolioActionBarProps {
  portfolio: PortfolioDetail;
  onOpen: (operation: PortfolioOperation) => void;
}

export function PortfolioActionBar({ portfolio, onOpen }: PortfolioActionBarProps) {
  const funded = hasFunds(portfolio);

  return (
    <div className="flex flex-wrap gap-2">
      <Button size="small" onClick={() => onOpen(PORTFOLIO_OPERATION.DEPOSIT)}>
        <Icon name="plus" size="sm" />
        {OPERATIONS_COPY.deposit}
      </Button>
      {funded ? (
        <>
          <Button size="small" variant="secondary" onClick={() => onOpen(PORTFOLIO_OPERATION.WITHDRAW)}>
            <Icon name="arrowUp" size="sm" />
            {OPERATIONS_COPY.withdraw}
          </Button>
          <Button size="small" variant="secondary" onClick={() => onOpen(PORTFOLIO_OPERATION.TRANSFER)}>
            <Icon name="transactions" size="sm" />
            {OPERATIONS_COPY.transfer}
          </Button>
        </>
      ) : null}
    </div>
  );
}
