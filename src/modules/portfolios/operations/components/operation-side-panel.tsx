import type { PortfolioDetail } from "@racional/api/portfolios";
import { Card, Heading } from "@racional/ui";
import {
  OPERATIONS_COPY,
  PORTFOLIO_OPERATION,
  type PortfolioOperation,
} from "@/modules/portfolios/operations/constants/operations";
import { OperationContent } from "@/modules/portfolios/operations/components/operation-content";
import { OperationTabs } from "@/modules/portfolios/operations/components/operation-tabs";

const OPERATION_LABEL: Record<PortfolioOperation, string> = {
  [PORTFOLIO_OPERATION.DEPOSIT]: OPERATIONS_COPY.deposit,
  [PORTFOLIO_OPERATION.WITHDRAW]: OPERATIONS_COPY.withdraw,
  [PORTFOLIO_OPERATION.TRANSFER]: OPERATIONS_COPY.transfer,
};

interface OperationSidePanelProps {
  portfolio: PortfolioDetail;
  operation: PortfolioOperation;
  onSelect: (operation: PortfolioOperation) => void;
}

export function OperationSidePanel({ portfolio, operation, onSelect }: OperationSidePanelProps) {
  return (
    <Card>
      <div className="flex flex-col gap-4">
        <OperationTabs value={operation} onChange={onSelect} />
        <Heading as="h2" size="xsmall">
          {OPERATION_LABEL[operation]}
        </Heading>
        <OperationContent portfolio={portfolio} operation={operation} />
      </div>
    </Card>
  );
}
