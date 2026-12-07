import type { PortfolioDetail } from "@racional/api/portfolios";
import { Card, IconButton } from "@racional/ui";
import {
  OPERATIONS_COPY,
  type PortfolioOperation,
} from "@/modules/portfolios/operations/constants/operations";
import { OperationContent } from "@/modules/portfolios/operations/components/operation-content";
import { OperationTabs } from "@/modules/portfolios/operations/components/operation-tabs";

interface OperationNarrowPanelProps {
  portfolio: PortfolioDetail;
  operation: PortfolioOperation;
  onSelect: (operation: PortfolioOperation) => void;
  onClose: () => void;
}

export function OperationNarrowPanel({
  portfolio,
  operation,
  onSelect,
  onClose,
}: OperationNarrowPanelProps) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4 pt-6">
      <div className="flex items-center gap-2">
        <IconButton
          variant="plain"
          size="sm"
          icon="arrowLeft"
          iconSize="md"
          aria-label={OPERATIONS_COPY.back}
          onClick={onClose}
        />
        <div className="min-w-0 flex-1">
          <OperationTabs value={operation} onChange={onSelect} />
        </div>
      </div>
      <Card padding="compact">
        <OperationContent portfolio={portfolio} operation={operation} />
      </Card>
    </div>
  );
}
