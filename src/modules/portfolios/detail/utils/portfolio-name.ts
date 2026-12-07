import { PORTFOLIO_NAME_MAX_LENGTH, RESTRICTED_PORTFOLIO_NAME } from "@racional/api/portfolios";
import { EDIT_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";

export interface PortfolioNameValidation {
  hint: string | undefined;
  canSave: boolean;
}

export function portfolioNameValidation(name: string, initialName: string): PortfolioNameValidation {
  const trimmed = name.trim();
  const reserved =
    trimmed.length > 0 && trimmed.toLowerCase() === RESTRICTED_PORTFOLIO_NAME.toLowerCase();
  const valid = trimmed.length > 0 && trimmed.length <= PORTFOLIO_NAME_MAX_LENGTH && !reserved;
  return {
    hint: reserved ? EDIT_COPY.nameReserved : undefined,
    canSave: valid && trimmed !== initialName.trim(),
  };
}
