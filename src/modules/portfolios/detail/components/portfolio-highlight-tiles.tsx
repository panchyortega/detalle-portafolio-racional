import type { PortfolioDetail } from "@racional/api/portfolios";
import { Badge, IconButton, Text, Tooltip, type BadgeProps } from "@racional/ui";
import { RISK_LEVEL_MAX } from "@/modules/portfolios/creation/constants/creation";
import { riskProfileLabel } from "@/modules/portfolios/creation/utils/risk-profile";
import { HIGHLIGHT_TILES_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";

interface Highlight {
  id: string;
  label: string;
  help: string;
  value: string;
  caption: string;
  verdict?: { label: string; tone: NonNullable<BadgeProps["tone"]> };
}

function highlightsFor(portfolio: PortfolioDetail): Highlight[] {
  const highlights: Highlight[] = [];

  if (portfolio.isPersonalizedPortfolio) {
    highlights.push({
      id: "risk",
      label: HIGHLIGHT_TILES_COPY.risk,
      help: HIGHLIGHT_TILES_COPY.riskHelp,
      value: HIGHLIGHT_TILES_COPY.riskPersonalized,
      caption: HIGHLIGHT_TILES_COPY.riskPersonalizedCaption,
    });
  } else if (portfolio.riskLevel !== undefined) {
    highlights.push({
      id: "risk",
      label: HIGHLIGHT_TILES_COPY.risk,
      help: HIGHLIGHT_TILES_COPY.riskHelp,
      value: `${riskProfileLabel(portfolio.riskLevel)} (${portfolio.riskLevel}/${RISK_LEVEL_MAX})`,
      caption: HIGHLIGHT_TILES_COPY.riskCaption,
    });
  }

  if ((portfolio.benefits ?? []).length > 0) {
    highlights.push({
      id: "tax-benefit",
      label: HIGHLIGHT_TILES_COPY.taxBenefit,
      help: HIGHLIGHT_TILES_COPY.taxBenefitHelp,
      value: HIGHLIGHT_TILES_COPY.taxBenefitValue,
      caption: HIGHLIGHT_TILES_COPY.taxBenefitCaption,
      verdict: { label: HIGHLIGHT_TILES_COPY.taxBenefitBadge, tone: "positive" },
    });
  }

  highlights.push({
    id: "commission",
    label: HIGHLIGHT_TILES_COPY.commission,
    help: HIGHLIGHT_TILES_COPY.commissionHelp,
    value: HIGHLIGHT_TILES_COPY.commissionValue,
    caption: HIGHLIGHT_TILES_COPY.commissionCaption,
  });

  return highlights;
}

// Prototipo: misma card que EtfHighlightCard (detalle de stock/ETF, "Lo clave de este ETF"):
// label + botón (i) con tooltip, valor, caption y badge opcional.
function HighlightCard({ highlight }: { highlight: Highlight }) {
  return (
    <li className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border-primary p-4">
      <div className="flex items-center justify-between gap-2">
        <Text as="span" size="small" variant="tertiary" overflow="truncate">
          {highlight.label}
        </Text>
        <Tooltip content={highlight.help} side="top">
          <IconButton
            variant="ghost"
            size="sm"
            icon="info"
            iconSize="sm"
            aria-label={HIGHLIGHT_TILES_COPY.help(highlight.label)}
          />
        </Tooltip>
      </div>
      <div className="flex flex-col gap-1">
        <Text as="span" size="large" weight="medium" overflow="truncate">
          {highlight.value}
        </Text>
        <Text as="span" size="xsmall" variant="secondary">
          {highlight.caption}
        </Text>
      </div>
      {highlight.verdict ? (
        <div className="mt-auto flex">
          <Badge tone={highlight.verdict.tone} size="xsmall" weight="medium">
            {highlight.verdict.label}
          </Badge>
        </div>
      ) : null}
    </li>
  );
}

export function PortfolioHighlightTiles({ portfolio }: { portfolio: PortfolioDetail }) {
  const highlights = highlightsFor(portfolio);

  return (
    <ul aria-label={HIGHLIGHT_TILES_COPY.label} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {highlights.map((highlight) => (
        <HighlightCard key={highlight.id} highlight={highlight} />
      ))}
    </ul>
  );
}
