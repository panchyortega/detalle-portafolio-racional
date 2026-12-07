import { QueryBoundary } from "@/lib/query-boundary";
import { PortfolioTipsContent } from "@/modules/portfolios/detail/components/portfolio-tips-content";

export function PortfolioTips() {
  return (
    <QueryBoundary fallback={null}>
      <PortfolioTipsContent />
    </QueryBoundary>
  );
}
