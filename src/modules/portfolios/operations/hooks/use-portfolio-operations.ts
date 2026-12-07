import { useState } from "react";
import {
  PORTFOLIO_OPERATION,
  type PortfolioOperation,
} from "@/modules/portfolios/operations/constants/operations";

export function usePortfolioOperations() {
  const [operation, setOperation] = useState<PortfolioOperation>(PORTFOLIO_OPERATION.DEPOSIT);
  const [expanded, setExpanded] = useState(false);

  return {
    operation,
    expanded,
    select: setOperation,
    open: (next: PortfolioOperation) => {
      setOperation(next);
      setExpanded(true);
    },
    close: () => setExpanded(false),
  };
}
