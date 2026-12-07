import { Amount, Icon } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { BalanceToggle } from "@/modules/balance-visibility/components/balance-toggle";
import { PLACEHOLDER_PERCENTAGE } from "@/modules/balance-visibility/constants/balance-visibility.constants";

interface HiddenBalancePerformanceProps {
  gain?: { percentage: number };
  percentage?: "shown" | "hidden";
  toggle?: "shown" | "hidden";
}

export function HiddenBalancePerformance({
  gain,
  percentage = "shown",
  toggle = "shown",
}: HiddenBalancePerformanceProps) {
  const isPositive = (gain?.percentage ?? 0) >= 0;
  const hasValue = gain !== undefined && percentage === "shown";
  const value = hasValue
    ? formatPercent(gain.percentage, { sign: "negative" })
    : PLACEHOLDER_PERCENTAGE;
  const trendTone = isPositive ? "positive" : "negative";

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <Icon
          name={isPositive ? "arrowUpRight" : "arrowDownRight"}
          strokeWidth={2.25}
          size="lg"
          tone={trendTone}
        />
        <Amount as="span" size="large" value={value} tone={hasValue ? trendTone : "primary"} />
      </div>
      {toggle === "shown" ? <BalanceToggle /> : null}
    </div>
  );
}
