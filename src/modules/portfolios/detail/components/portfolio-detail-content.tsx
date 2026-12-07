import { BANNER_PLACEMENT } from "@racional/api/banners";
import { cn } from "@racional/ui";
import { ASSET_LAYOUT_CLASS } from "@/modules/assets/constants/asset-detail";
import { PortfolioActionBar } from "@/modules/portfolios/detail/components/portfolio-action-bar";
import { BannersSection } from "@/modules/banners/components/banners-section";
import { PortfolioChartSection } from "@/modules/portfolios/detail/components/portfolio-chart-section";
import { PortfolioGoal } from "@/modules/portfolios/detail/components/portfolio-goal";
import { PortfolioHighlightTiles } from "@/modules/portfolios/detail/components/portfolio-highlight-tiles";
import { PortfolioMenu } from "@/modules/portfolios/detail/components/portfolio-menu";
import { PortfolioMovements } from "@/modules/portfolios/detail/components/portfolio-movements";
import { PortfolioPositions } from "@/modules/portfolios/detail/components/portfolio-positions";
import { PortfolioTips } from "@/modules/portfolios/detail/components/portfolio-tips";
import { PORTFOLIO_MENU_OPTION } from "@/modules/portfolios/detail/constants/portfolio-detail";
import { usePortfolioDetailScreen } from "@/modules/portfolios/detail/hooks/use-portfolio-detail-screen";
import { OperationNarrowPanel } from "@/modules/portfolios/operations/components/operation-narrow-panel";
import { OperationSidePanel } from "@/modules/portfolios/operations/components/operation-side-panel";

export interface PortfolioDetailContentProps {
  portfolioId: string;
}

export function PortfolioDetailContent({ portfolioId }: PortfolioDetailContentProps) {
  const { portfolio, menu, operations } = usePortfolioDetailScreen(portfolioId);

  return (
    <>
      {operations.expanded ? (
        <div className={ASSET_LAYOUT_CLASS.narrowOnly}>
          <OperationNarrowPanel
            portfolio={portfolio}
            operation={operations.operation}
            onSelect={operations.select}
            onClose={operations.close}
          />
        </div>
      ) : null}
      {/* Prototipo: mismas columnas y anchos que el detalle de una stock (ASSET_LAYOUT_CLASS). */}
      <div className={operations.expanded ? "hidden @4xl/asset:block" : "block"}>
        <div className={ASSET_LAYOUT_CLASS.columns}>
          <div className={cn(ASSET_LAYOUT_CLASS.main, "flex flex-col gap-10")}>
            {/* Prototipo: los alert van arriba de todo, antes del hero (propuesta, no existe en racional web). */}
            <BannersSection placement={BANNER_PLACEMENT.PORTFOLIO} types="alerts" />
            <PortfolioChartSection
              portfolio={portfolio}
              trailing={<PortfolioMenu portfolio={portfolio} onSelect={menu.select} />}
              onGoalClick={menu.openGoal}
            />
            <div className={ASSET_LAYOUT_CLASS.narrowOnly}>
              <PortfolioActionBar portfolio={portfolio} onOpen={operations.open} />
            </div>
            {/* Prototipo: el 107 LIR pasa de BenefitBanners a la card "Beneficio tributario". */}
            <div className="flex flex-col gap-3">
              <PortfolioGoal
                portfolio={portfolio}
                onCreateGoal={menu.openGoal}
                onEditGoal={() => menu.select(PORTFOLIO_MENU_OPTION.EDIT_GOAL)}
              />
              <PortfolioHighlightTiles portfolio={portfolio} />
            </div>
            {/* Prototipo: banners no-alert debajo de la meta y las cards. */}
            <BannersSection placement={BANNER_PLACEMENT.PORTFOLIO} types="non-alerts" />
            <PortfolioPositions portfolio={portfolio} />
            <PortfolioMovements portfolioId={portfolio.id} />
            <PortfolioTips />
          </div>
          <div className={cn(ASSET_LAYOUT_CLASS.aside, "@4xl/asset:sticky @4xl/asset:top-6 @4xl/asset:self-start")}>
            <OperationSidePanel
              portfolio={portfolio}
              operation={operations.operation}
              onSelect={operations.select}
            />
          </div>
        </div>
      </div>
    </>
  );
}
