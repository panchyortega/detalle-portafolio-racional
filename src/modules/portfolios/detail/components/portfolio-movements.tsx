import { QueryBoundary } from "@/lib/query-boundary";
import { PortfolioMovementsContent } from "@/modules/portfolios/detail/components/portfolio-movements-content";

export interface PortfolioMovementsProps {
  portfolioId: string;
}

export function PortfolioMovements({ portfolioId }: PortfolioMovementsProps) {
  return (
    <>
      <hr className="border-border-primary" />
      <QueryBoundary
        fallback={<div className="h-32 w-full animate-pulse rounded-2xl bg-background-skeletons" />}
      >
        <PortfolioMovementsContent portfolioId={portfolioId} />
      </QueryBoundary>
    </>
  );
}
