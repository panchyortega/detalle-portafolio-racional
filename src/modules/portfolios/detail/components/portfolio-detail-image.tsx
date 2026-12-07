import type { PortfolioDetail } from "@racional/api/portfolios";
import { Icon } from "@racional/ui";
import { portfolioImageFor } from "@/modules/portfolios/utils/portfolio-image";
import { getPortfolioIcon } from "@/modules/portfolios/utils/portfolio-icon";

export interface PortfolioDetailImageProps {
  portfolio: PortfolioDetail;
}

export function PortfolioDetailImage({ portfolio }: PortfolioDetailImageProps) {
  const image = portfolioImageFor(portfolio);

  return image ? (
    <img src={image} alt="" className="size-12 object-contain" />
  ) : (
    <Icon name={getPortfolioIcon(portfolio)} size="lg" tone="primary" />
  );
}
