import { Button, Heading, Icon, Text } from "@racional/ui";
import { MovementCards } from "@/modules/movements/components/movement-cards";
import { MOVEMENTS_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";
import { usePortfolioMovements } from "@/modules/portfolios/detail/hooks/use-portfolio-movements";

export interface PortfolioMovementsContentProps {
  portfolioId: string;
}

export function PortfolioMovementsContent({ portfolioId }: PortfolioMovementsContentProps) {
  const { recent, seeAll, deposit } = usePortfolioMovements(portfolioId);

  if (recent.length === 0) {
    return (
      <div className="flex items-center gap-2 rounded-2xl border border-border-primary p-4">
        <Icon name="transactions" size="lg" tone="primary" />
        <div className="flex min-w-0 flex-1 flex-col">
          <Text size="small" weight="medium">
            {MOVEMENTS_COPY.emptyTitle}
          </Text>
          <Text size="xsmall" variant="secondary">
            {MOVEMENTS_COPY.empty}
          </Text>
        </div>
        <Button size="small" variant="secondary" onClick={deposit}>
          {MOVEMENTS_COPY.deposit}
        </Button>
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-2">
      <div className="flex h-9 items-center justify-between gap-4">
        <Heading as="h3">{MOVEMENTS_COPY.title}</Heading>
        <Button size="small" variant="secondary" onClick={seeAll}>
          {MOVEMENTS_COPY.seeAll}
        </Button>
      </div>
      <MovementCards movements={recent} layout="table" />
    </section>
  );
}
