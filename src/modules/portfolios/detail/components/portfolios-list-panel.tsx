import { Link } from "@tanstack/react-router";
import { INVESTMENT_VIEW, useInvestmentSummary } from "@racional/api/investments";
import { usePortfolios } from "@racional/api/portfolios";
import {
  Amount,
  cn,
  Currency,
  formatCurrency,
  GrowthBadge,
  Icon,
  iconButtonVariants,
  Text,
} from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { PortfolioAvatar } from "@/modules/portfolios/components/portfolio-avatar/portfolio-avatar";
import { PORTFOLIOS_COPY, PORTFOLIOS_PANEL_COPY } from "@/modules/portfolios/constants/portfolios";
import { goalCompletedPercent } from "@/modules/portfolios/detail/utils/goal-progress";
import { INVESTMENT_PERIOD } from "@/modules/investments/constants/investment-periods";
import { panelPortfolios } from "@/modules/portfolios/detail/utils/portfolios-panel";

export function PortfoliosListPanel({ selectedId }: { selectedId: string }) {
  const { data } = usePortfolios();
  const hidden = useBalanceHidden();
  const mask = (value: string) => (hidden ? MASKED_AMOUNT : value);

  const rows = panelPortfolios(data.portfolios, selectedId);
  const { data: summary } = useInvestmentSummary();
  const totals = summary.views[INVESTMENT_VIEW.PORTFOLIOS]?.totals;
  const gain = totals?.performance?.[INVESTMENT_PERIOD.ALL_TIME];

  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-2 px-5 py-6">
        <Link
          to="/home"
          aria-label={PORTFOLIOS_PANEL_COPY.back}
          className={iconButtonVariants({ variant: "secondary", size: "small" })}
        >
          <Icon name="arrowLeft" size="sm" />
        </Link>
        <div className="flex items-center gap-2">
          <Text as="span" size="small" variant="secondary">
            {PORTFOLIOS_COPY.title}
          </Text>
          <Text as="span" size="xsmall" variant="secondary">
            {rows.length}
          </Text>
        </div>
        {totals ? <Amount value={mask(totals.totalAmountFormatted)} size="large" /> : null}
        {gain ? (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Text as="span" size="xsmall" variant="tertiary">
              {PORTFOLIOS_PANEL_COPY.totalGain}
            </Text>
            <Text as="span" size="small" variant={gain.amount >= 0 ? "positive" : "negative"}>
              {mask(gain.amountFormatted)}
            </Text>
          </div>
        ) : null}
      </div>
      <nav className="flex flex-col px-4 pb-4">
        {rows.map((portfolio) => {
          const positive = portfolio.profitPercentage >= 0;
          return (
            <Link
              key={portfolio.id}
              to="/portfolios/$portfolioId"
              params={{ portfolioId: portfolio.id }}
              aria-current={portfolio.id === selectedId ? "page" : undefined}
              className={cn(
                "flex h-16 items-center gap-3 rounded-lg px-2 transition-colors",
                portfolio.id === selectedId
                  ? "bg-background-secondary"
                  : "hover:bg-background-secondary",
              )}
            >
              <PortfolioAvatar portfolio={portfolio} />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <Text as="span" size="small" weight="medium" overflow="truncate">
                  {portfolio.portfolioName ?? PORTFOLIOS_COPY.fallbackName}
                </Text>
                <Text as="span" size="xsmall" variant="secondary" overflow="truncate">
                  {portfolio.goalProgress === undefined
                    ? PORTFOLIOS_PANEL_COPY.noGoal
                    : PORTFOLIOS_PANEL_COPY.goalProgress(goalCompletedPercent(portfolio.goalProgress))}
                </Text>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-0.5">
                <Text as="span" size="small">
                  {mask(formatCurrency(portfolio.totalAmount, Currency.CLP))}
                </Text>
                {portfolio.totalAmount > 0 ? (
                  <GrowthBadge
                    direction={positive ? "up" : "down"}
                    frame="plain"
                    size="small"
                    value={formatPercent(portfolio.profitPercentage, { sign: "negative" })}
                  />
                ) : null}
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
