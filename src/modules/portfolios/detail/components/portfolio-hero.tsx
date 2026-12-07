import type { ReactNode } from "react";
import type { PortfolioDetail } from "@racional/api/portfolios";
import { Amount, Heading, Text, TimestampLabel } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { QueryBoundary } from "@/lib/query-boundary";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { PortfolioDetailImage } from "@/modules/portfolios/detail/components/portfolio-detail-image";
import { PortfolioUpdatedAt } from "@/modules/portfolios/detail/components/portfolio-updated-at";
import {
  HERO_AVATAR_SIZE_PX,
  PORTFOLIO_DETAIL_COPY,
  type DetailPeriod,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import type { HoverSnapshot } from "@/modules/portfolios/detail/utils/hover-snapshot";
import {
  gainLabelFor,
  performanceForPeriod,
} from "@/modules/portfolios/detail/utils/performance-for-period";

export interface PortfolioHeroProps {
  portfolio: PortfolioDetail;
  period: DetailPeriod;
  hover?: HoverSnapshot;
  /** Ya no se usa: la meta se abre desde su card. */
  onGoalClick?: () => void;
}

function HeroFigure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <Text as="span" size="medium" variant="secondary">
        {label}
      </Text>
      {children}
    </div>
  );
}

// La meta ya no se muestra en el avatar (vive en la card de Meta): siempre imagen sola.
function HeroAvatar({ portfolio }: { portfolio: PortfolioDetail }) {
  return (
    <span
      className="flex size-(--avatar-size) shrink-0 items-center justify-center"
      style={{ "--avatar-size": `${HERO_AVATAR_SIZE_PX}px` }}
    >
      <PortfolioDetailImage portfolio={portfolio} size="medium" />
    </span>
  );
}

// Depositado tiene ancho fijo (12rem) para que Ganancias no se mueva al hacer hover.
export function PortfolioHero({ portfolio, period, hover }: PortfolioHeroProps) {
  const hidden = useBalanceHidden();
  const mask = (value: string) => (hidden ? MASKED_AMOUNT : value);
  const funded = portfolio.totalAmount > 0;
  const performance = funded ? (hover?.performance ?? performanceForPeriod(portfolio, period)) : null;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <HeroAvatar portfolio={portfolio} />
          <Heading as="h1" size="xsmall">
            {portfolio.portfolioName ?? PORTFOLIO_DETAIL_COPY.fallbackName}
          </Heading>
        </div>
        {/* Monto y fecha comparten línea base. */}
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <Amount value={mask(hover?.valueFormatted ?? portfolio.totalAmountFormatted)} size="xlarge" />
          {hover ? (
            <TimestampLabel>{hover.dateLabel}</TimestampLabel>
          ) : (
            <QueryBoundary fallback={null}>
              {/* Recién creado (sin saldo): solo el estado del mercado, sin fecha. */}
              <PortfolioUpdatedAt date={funded ? "shown" : "hidden"} />
            </QueryBoundary>
          )}
        </div>
      </div>
      {funded ? (
        <div className="grid grid-cols-[12rem_auto] gap-6">
          <HeroFigure label={PORTFOLIO_DETAIL_COPY.deposited}>
            <Text as="span" size="large">
              {mask(hover?.depositedFormatted ?? portfolio.accumulatedInputAmountFormatted)}
            </Text>
          </HeroFigure>
          {performance ? (
            <HeroFigure label={gainLabelFor(period)}>
              <Text
                as="span"
                size="large"
                variant={performance.percentage >= 0 ? "positive" : "negative"}
              >
                {`${mask(performance.amountFormatted)} (${formatPercent(performance.percentage, { sign: "negative" })})`}
              </Text>
            </HeroFigure>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
