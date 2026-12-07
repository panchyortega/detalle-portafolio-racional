import type { FallbackProps } from "react-error-boundary";
import { Button, Text } from "@racional/ui";
import { PORTFOLIO_DETAIL_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";

export function PortfolioDetailError({ resetErrorBoundary }: FallbackProps) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-start gap-4 pt-6">
      <Text variant="secondary">{PORTFOLIO_DETAIL_COPY.error}</Text>
      <Button size="small" onClick={resetErrorBoundary}>
        {PORTFOLIO_DETAIL_COPY.retry}
      </Button>
    </div>
  );
}
