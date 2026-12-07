import { Table, Text } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { formatQuotePrice } from "@/modules/assets/utils/market-format";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { AssetAvatar } from "@/modules/portfolios/components/asset-avatar/asset-avatar";
import { BenefitPills } from "@/modules/portfolios/composition/components/benefit-pills";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import { POSITIONS_TABLE_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";
import type { PositionsTableRow } from "@/modules/portfolios/detail/utils/positions-table";
import { assetDisplayName } from "@/modules/portfolios/utils/asset-display-name";
import { formatShareCount } from "@/modules/portfolios/utils/format-shares";

interface PortfolioPositionTableRowProps {
  row: PositionsTableRow;
  onOpen?: () => void;
}

export function PortfolioPositionTableRow({ row, onOpen }: PortfolioPositionTableRowProps) {
  const hidden = useBalanceHidden();
  const mask = (value: string) => (hidden ? MASKED_AMOUNT : value);

  return (
    <Table.Row interaction={onOpen ? "clickable" : "static"} onClick={onOpen}>
      <Table.Cell fit="fill">
        <div className="flex min-h-10 items-center gap-3.5">
          <AssetAvatar assetId={row.assetId} src={row.displayIcon} size="sm" />
          <div className="flex min-w-0 flex-col gap-1">
            <Text as="span" size="small" overflow="truncate">
              {assetDisplayName(row)}
            </Text>
            <div className="flex min-w-0 items-center gap-1.5 overflow-hidden">
              <Text as="span" size="xsmall" variant="tertiary">
                {row.assetId === CASH_ASSET_ID ? POSITIONS_TABLE_COPY.cashCaption : row.assetId}
              </Text>
              <BenefitPills benefits={row.benefits} />
            </div>
          </div>
        </div>
      </Table.Cell>
      <Table.Cell align="right" wrap="nowrap">
        <div className="flex flex-col items-end gap-1">
          <Text as="span" size="small">
            {mask(row.amountFormatted)}
          </Text>
          {row.sharesCount === undefined ? null : (
            <Text as="span" size="xsmall" variant="tertiary">
              {mask(formatShareCount(row.sharesCount))}
            </Text>
          )}
        </div>
      </Table.Cell>
      <Table.Cell align="right" wrap="nowrap">
        {row.percentage === undefined ? (
          <Text as="span" size="small">
            {formatPercent(row.targetPercentage)}
          </Text>
        ) : (
          <div className="flex flex-col gap-1">
            <Text as="span" size="small">
              {formatPercent(row.percentage)}
            </Text>
            <Text as="span" size="xsmall" variant="tertiary">
              {`${POSITIONS_TABLE_COPY.target} ${formatPercent(row.targetPercentage)}`}
            </Text>
          </div>
        )}
      </Table.Cell>
      <Table.Cell align="right" wrap="nowrap">
        {row.quote?.price == null ? null : (
          <div className="flex flex-col gap-1">
            <Text as="span" size="small">
              {formatQuotePrice(row.quote.price, row.quote.currency)}
            </Text>
            {row.quote.dayPercent === null ? null : (
              <Text as="span" size="xsmall" variant={row.quote.dayPercent >= 0 ? "positiveMuted" : "negative"}>
                {formatPercent(row.quote.dayPercent, { sign: "always" })}
              </Text>
            )}
          </div>
        )}
      </Table.Cell>
    </Table.Row>
  );
}
