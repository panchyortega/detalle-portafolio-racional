import { Text } from "@racional/ui";
import type { KeyStat } from "@/modules/portfolios/detail/utils/key-stats";

export interface PortfolioKeyStatsProps {
  stats: KeyStat[];
}

export function PortfolioKeyStats({ stats }: PortfolioKeyStatsProps) {
  if (stats.length === 0) return null;

  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-3">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1">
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
      ))}
    </dl>
  );
}
