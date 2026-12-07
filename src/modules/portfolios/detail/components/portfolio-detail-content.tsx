import { BANNER_PLACEMENT } from "@racional/api/banners";
import { cn } from "@racional/ui";
import { PAGE_WIDTH_CLASS } from "@/lib/page-width";
import { PortfolioActionBar } from "@/modules/portfolios/detail/components/portfolio-action-bar";
import { BannersSection } from "@/modules/banners/components/banners-section";
import { BenefitBanners } from "@/modules/banners/components/benefit-banners";
import { PortfolioChartSection } from "@/modules/portfolios/detail/components/portfolio-chart-section";
import { PortfolioGoal } from "@/modules/portfolios/detail/components/portfolio-goal";
import { PortfolioMenu } from "@/modules/portfolios/detail/components/portfolio-menu";
import { PortfolioMovements } from "@/modules/portfolios/detail/components/portfolio-movements";
import { PortfolioPositions } from "@/modules/portfolios/detail/components/portfolio-positions";
import { PortfolioTips } from "@/modules/portfolios/detail/components/portfolio-tips";
import { PORTFOLIO_MENU_OPTION } from "@/modules/portfolios/detail/constants/portfolio-detail";
import { usePortfolioDetailScreen } from "@/modules/portfolios/detail/hooks/use-portfolio-detail-screen";
import { OperationNarrowPanel } from "@/modules/portfolios/operations/components/operation-narrow-panel";
import { OperationSidePanel } from "@/modules/portfolios/operations/components/operation-side-panel";

const GRID_CLASS = cn(PAGE_WIDTH_CLASS.width, PAGE_WIDTH_CLASS.columns, "pt-6 lg:grid");

export interface PortfolioDetailContentProps {
  portfolioId: string;
}

export function PortfolioDetailContent({ portfolioId }: PortfolioDetailContentProps) {
  const { portfolio, menu, operations } = usePortfolioDetailScreen(portfolioId);

  return (
    <>
      {operations.expanded ? (
        <div className="lg:hidden">
          <OperationNarrowPanel
            portfolio={portfolio}
            operation={operations.operation}
            onSelect={operations.select}
            onClose={operations.close}
          />
        </div>
      ) : null}
      <div className={PAGE_WIDTH_CLASS.container}>
        <div className={cn(GRID_CLASS, operations.expanded ? "hidden" : "grid")}>
          <div className="flex min-w-0 flex-col gap-10">
            <PortfolioChartSection
              portfolio={portfolio}
              trailing={<PortfolioMenu portfolio={portfolio} onSelect={menu.select} />}
              onGoalClick={menu.openGoal}
            />
            <div className="lg:hidden">
              <PortfolioActionBar portfolio={portfolio} onOpen={operations.open} />
            </div>
            <BannersSection placement={BANNER_PLACEMENT.PORTFOLIO} />
            <BenefitBanners benefits={portfolio.benefits ?? []} />
            <PortfolioGoal
              portfolio={portfolio}
              onCreateGoal={menu.openGoal}
              onEditGoal={() => menu.select(PORTFOLIO_MENU_OPTION.EDIT_GOAL)}
            />
            <PortfolioPositions portfolio={portfolio} />
            <PortfolioMovements portfolioId={portfolio.id} />
            <PortfolioTips />
          </div>
          <div className="flex min-w-0 flex-col gap-10">
            <div className="hidden lg:block">
              <OperationSidePanel
                portfolio={portfolio}
                operation={operations.operation}
                onSelect={operations.select}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
