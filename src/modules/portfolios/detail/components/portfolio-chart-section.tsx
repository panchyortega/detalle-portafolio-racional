import { useMemo, type ReactNode } from "react";
import { PORTFOLIO_KIND, setScenario, STAGE, useScenario } from "@/scenario/store";
import type { PortfolioDetail } from "@racional/api/portfolios";
import { PillTabs, SegmentedControl } from "@racional/ui";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { CHART_TOOLTIP_COPY } from "@/modules/charts/constants/line-chart";
import { PortfolioChartBody } from "@/modules/portfolios/detail/components/portfolio-chart-body";
import { PortfolioHero } from "@/modules/portfolios/detail/components/portfolio-hero";
import { PortfolioStrategyView } from "@/modules/portfolios/detail/components/portfolio-strategy-view";
import {
  DETAIL_PERIOD,
  DETAIL_VIEW,
  DETAIL_VIEW_OPTIONS,
  PORTFOLIO_DETAIL_COPY,
  type DetailView,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { usePortfolioChartPanel } from "@/modules/portfolios/detail/hooks/use-portfolio-chart-panel";

export interface PortfolioChartSectionProps {
  portfolio: PortfolioDetail;
  trailing: ReactNode;
  onGoalClick: () => void;
}

export function PortfolioChartSection({ portfolio, trailing, onGoalClick }: PortfolioChartSectionProps) {
  const panel = usePortfolioChartPanel(portfolio);
  // Prototipo: la pestaña Evolución/Estrategia también se controla desde el menú flotante.
  // Personalizado recién creado: sin tabs, solo el gráfico de Estrategia.
  const isNew = useScenario(
    (state) => state.stage === STAGE.NEW && state.portfolio === PORTFOLIO_KIND.PERSONALIZED,
  );
  const selectedView = useScenario((state) => state.view) as DetailView;
  const view = isNew ? DETAIL_VIEW.COMPOSITION : selectedView;
  const setView = (next: DetailView) => setScenario((state) => ({ ...state, view: next }));
  const isFuture = panel.period === DETAIL_PERIOD.FUTURE;
  const history = portfolio.restartEmpty && !isFuture ? "restarted" : "available";
  const goal = useMemo(
    () =>
      panel.period === DETAIL_PERIOD.FUTURE && portfolio.goalAmount && portfolio.goalAmountFormatted
        ? {
            value: portfolio.goalAmount,
            label: `${PORTFOLIO_DETAIL_COPY.goal} ${
              panel.hidden ? MASKED_AMOUNT : portfolio.goalAmountFormatted
            }`,
          }
        : undefined,
    [panel.period, panel.hidden, portfolio.goalAmount, portfolio.goalAmountFormatted],
  );

  return (
    <div className="flex flex-col gap-7">
      <div className="flex items-start justify-between gap-4">
        <PortfolioHero
          portfolio={portfolio}
          period={panel.period}
          hover={panel.hover}
          onGoalClick={onGoalClick}
        />
        <div className="shrink-0">{trailing}</div>
      </div>
      <div className="flex flex-col gap-4">
        {isNew ? null : (
          <PillTabs
            options={DETAIL_VIEW_OPTIONS}
            value={view}
            onChange={setView}
            label={PORTFOLIO_DETAIL_COPY.viewTabs}
          />
        )}
        {view === DETAIL_VIEW.CHART ? (
          <>
              <PortfolioChartBody
                state={panel.status}
                onRetry={panel.retry}
                history={panel.periodOptions.length === 0 ? "empty" : history}
                contributions={panel.contributions}
                contributionsLabel={panel.contributionsLabel}
                selection={isFuture ? "disabled" : "enabled"}
                area={isFuture ? "none" : "gradient"}
                data={panel.data}
                valueLabel={isFuture ? CHART_TOOLTIP_COPY.expected : PORTFOLIO_DETAIL_COPY.investmentsLine}
                goal={goal}
                formatValue={panel.formatValue}
                axisCurrency={panel.axisCurrency}
                formatDate={panel.formatDate}
                tooltip={panel.tooltip}
                rangePercent={panel.rangePercent}
                rangeValues={panel.rangeValues}
                onFocusChange={panel.setHovered}
                onRangeChange={panel.setRange}
              />
            {panel.periodsLoading ? (
              <div className="flex justify-center">
                <span className="h-9 w-80 max-w-full animate-pulse rounded-full bg-background-skeletons" />
              </div>
            ) : null}
            {panel.periodOptions.length > 0 ? (
              <SegmentedControl
                options={panel.periodOptions}
                value={panel.period}
                onChange={panel.setPeriod}
              />
            ) : null}
          </>
        ) : (
          <PortfolioStrategyView portfolio={portfolio} />
        )}
      </div>
    </div>
  );
}
