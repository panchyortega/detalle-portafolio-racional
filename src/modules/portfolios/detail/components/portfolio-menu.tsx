import type { PortfolioDetail } from "@racional/api/portfolios";
import { DropdownMenu, IconButton } from "@racional/ui";
import {
  PORTFOLIO_MENU_COPY,
  PORTFOLIO_MENU_OPTION,
  type PortfolioMenuOption,
} from "@/modules/portfolios/detail/constants/portfolio-detail";

export interface PortfolioMenuProps {
  portfolio: PortfolioDetail;
  onSelect: (option: PortfolioMenuOption) => void;
}

function removalOption(portfolio: PortfolioDetail) {
  if (portfolio.canDelete) {
    return [{ value: PORTFOLIO_MENU_OPTION.DELETE, label: PORTFOLIO_MENU_COPY.delete }];
  }
  if (portfolio.canArchive) {
    return [{ value: PORTFOLIO_MENU_OPTION.ARCHIVE, label: PORTFOLIO_MENU_COPY.archive }];
  }
  return [];
}

export function PortfolioMenu({ portfolio, onSelect }: PortfolioMenuProps) {
  const goalOption = portfolio.goalAmount ? PORTFOLIO_MENU_OPTION.EDIT_GOAL : PORTFOLIO_MENU_OPTION.CREATE_GOAL;
  const options = [
    { value: PORTFOLIO_MENU_OPTION.EDIT_NAME, label: PORTFOLIO_MENU_COPY.editName },
    { value: PORTFOLIO_MENU_OPTION.EDIT_STRATEGY, label: PORTFOLIO_MENU_COPY.editStrategy },
    { value: goalOption, label: PORTFOLIO_MENU_COPY[goalOption] },
    ...removalOption(portfolio),
  ];

  return (
    <DropdownMenu<PortfolioMenuOption>
      align="end"
      size="small"
      value={PORTFOLIO_MENU_OPTION.IDLE}
      options={options}
      onValueChange={onSelect}
      trigger={
        <IconButton
          variant="plain"
          size="sm"
          icon="slidersHorizontal"
          iconSize="sm"
          aria-label={PORTFOLIO_MENU_COPY.trigger}
        />
      }
    />
  );
}
