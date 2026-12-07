import { SegmentedControl } from "@racional/ui";
import {
  PORTFOLIO_OPERATION_OPTIONS,
  type PortfolioOperation,
} from "@/modules/portfolios/operations/constants/operations";

interface OperationTabsProps {
  value: PortfolioOperation;
  onChange: (value: PortfolioOperation) => void;
}

export function OperationTabs({ value, onChange }: OperationTabsProps) {
  return (
    <SegmentedControl
      variant="track"
      tone="surface"
      width="full"
      size="medium"
      options={PORTFOLIO_OPERATION_OPTIONS}
      value={value}
      onChange={onChange}
    />
  );
}
