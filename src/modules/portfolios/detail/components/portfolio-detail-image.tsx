import type { PortfolioDetail } from "@racional/api/portfolios";
import { Icon } from "@racional/ui";
import { portfolioImageFor } from "@/modules/portfolios/utils/portfolio-image";
import { getPortfolioIcon } from "@/modules/portfolios/utils/portfolio-icon";

// default: hero original de racional web. small / medium: hero del prototipo
// (small dentro del anillo de meta, medium cuando no hay meta y no hay anillo).
const IMAGE_CLASS = { default: "size-12", medium: "size-9", small: "size-6" } as const;
const ICON_SIZE = { default: "lg", medium: "lg", small: "md" } as const;

export interface PortfolioDetailImageProps {
  portfolio: PortfolioDetail;
  size?: keyof typeof IMAGE_CLASS;
}

export function PortfolioDetailImage({ portfolio, size = "default" }: PortfolioDetailImageProps) {
  const image = portfolioImageFor(portfolio);

  return image ? (
    <img src={image} alt="" className={`${IMAGE_CLASS[size]} object-contain`} />
  ) : (
    <Icon name={getPortfolioIcon(portfolio)} size={ICON_SIZE[size]} tone="primary" />
  );
}
