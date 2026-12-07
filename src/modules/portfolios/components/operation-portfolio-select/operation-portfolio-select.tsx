import { Select } from "@racional/ui";
import { PortfolioAvatar } from "@/modules/portfolios/components/portfolio-avatar/portfolio-avatar";
import { FLOW_COPY } from "@/modules/portfolios/constants/portfolios";
import type { PortfolioAmountOption } from "@/modules/portfolios/utils/portfolio-amount-options";

interface PortfolioSelection {
  selection?: "single";
  value: string;
  onChange: (portfolioId: string) => void;
}

interface PortfoliosSelection {
  selection: "multiple";
  value: string[];
  onChange: (portfolioIds: string[]) => void;
}

type OperationPortfolioSelectProps = (PortfolioSelection | PortfoliosSelection) & {
  label: string;
  portfolios: PortfolioAmountOption[];
};

export function OperationPortfolioSelect(props: OperationPortfolioSelectProps) {
  const options = props.portfolios.map((portfolio) => ({
    value: portfolio.id,
    label: portfolio.name,
    trailing: portfolio.amount,
    leading: <PortfolioAvatar portfolio={portfolio.summary} />,
  }));

  return props.selection === "multiple" ? (
    <Select
      selection="multiple"
      label={props.label}
      value={props.value}
      onValueChange={props.onChange}
      placeholder={FLOW_COPY.selectPortfolios}
      options={options}
    />
  ) : (
    <Select
      label={props.label}
      value={props.value}
      onValueChange={props.onChange}
      placeholder={FLOW_COPY.selectPortfolio}
      options={options}
    />
  );
}
