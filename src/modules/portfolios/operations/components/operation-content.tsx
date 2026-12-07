import type { PortfolioDetail } from "@racional/api/portfolios";
import { hasFunds } from "@/modules/portfolios/detail/utils/has-funds";
import {
  PORTFOLIO_OPERATION,
  type PortfolioOperation,
} from "@/modules/portfolios/operations/constants/operations";
import { DepositOperation } from "@/modules/portfolios/operations/components/deposit-operation";
import { Text } from "@racional/ui";
import { OperationLocked } from "@/modules/portfolios/operations/components/operation-locked";

interface OperationContentProps {
  portfolio: PortfolioDetail;
  operation: PortfolioOperation;
}

export function OperationContent({ portfolio, operation }: OperationContentProps) {
  if (operation === PORTFOLIO_OPERATION.DEPOSIT) return <DepositOperation portfolioId={portfolio.id} />;
  if (!hasFunds(portfolio)) return <OperationLocked operation={operation} />;

  // Prototipo: los formularios de retiro y traspaso no están replicados.
  return (
    <Text size="xsmall" variant="tertiary">
      Formulario no incluido en este prototipo.
    </Text>
  );
}
