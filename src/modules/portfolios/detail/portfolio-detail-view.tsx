import { Layout, Sidebar, SIDEBAR_COLLAPSIBLE, SIDEBAR_VARIANT } from "@racional/ui";
import { QueryBoundary } from "@/lib/query-boundary";
import { ASSET_LAYOUT_CLASS } from "@/modules/assets/constants/asset-detail";
import { PortfolioDetailContent } from "@/modules/portfolios/detail/components/portfolio-detail-content";
import { PortfolioDetailError } from "@/modules/portfolios/detail/components/portfolio-detail-error";
import { PortfolioDetailSkeleton } from "@/modules/portfolios/detail/components/portfolio-detail-skeleton";
import { PortfoliosListPanel } from "@/modules/portfolios/detail/components/portfolios-list-panel";
import { PositionsListSkeleton } from "@/modules/stocks/components/position-page/positions-list-skeleton";

export interface PortfolioDetailViewProps {
  portfolioId: string;
}

export function PortfolioDetailView({ portfolioId }: PortfolioDetailViewProps) {
  return (
    <Layout.Main>
      <div className="flex min-h-0 flex-1">
        <Sidebar collapsible={SIDEBAR_COLLAPSIBLE.NONE} variant={SIDEBAR_VARIANT.PANEL} data-selected>
          <Sidebar.Content>
              <QueryBoundary fallback={<PositionsListSkeleton />}>
                <PortfoliosListPanel selectedId={portfolioId} />
              </QueryBoundary>
          </Sidebar.Content>
        </Sidebar>
        <section className="flex min-w-0 flex-1 flex-col">
          {/* Prototipo: mismo contenedor que el detalle de una stock (ASSET_LAYOUT_CLASS.root) en vez de Layout.Content. */}
          <div data-scroll-restoration-id="layout-content" className={ASSET_LAYOUT_CLASS.root}>
              <QueryBoundary
                key={portfolioId}
                fallback={<PortfolioDetailSkeleton />}
                errorFallback={PortfolioDetailError}
              >
                <PortfolioDetailContent portfolioId={portfolioId} />
              </QueryBoundary>
          </div>
        </section>
      </div>
    </Layout.Main>
  );
}
