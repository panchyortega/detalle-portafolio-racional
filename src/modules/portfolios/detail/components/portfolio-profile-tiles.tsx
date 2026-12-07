import type { PortfolioDetail } from "@racional/api/portfolios";
import { Icon, Text } from "@racional/ui";
import { keyStatsFor } from "@/modules/portfolios/detail/utils/key-stats";

export function PortfolioProfileTiles({ portfolio }: { portfolio: PortfolioDetail }) {
  const stats = keyStatsFor(portfolio);
  if (stats.length === 0) return null;

  return (
    <dl className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex min-w-40 flex-col gap-2 rounded-xl bg-background-secondary px-4 py-3"
        >
          {stat.icon ? <Icon name={stat.icon} size="sm" tone="secondary" /> : null}
          <div className="flex flex-col gap-0.5">
            <dt>
              <Text as="span" size="xsmall" variant="tertiary">
                {stat.label}
              </Text>
            </dt>
            <dd>
              <Text as="span" size="small" weight="medium">
                {stat.value}
              </Text>
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
