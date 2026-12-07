import type { PortfolioDetail } from "@racional/api/portfolios";
import { Heading, Table } from "@racional/ui";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import {
  PORTFOLIO_DETAIL_COPY,
  POSITIONS_SORT_COLUMN,
  POSITIONS_TABLE_COLUMNS,
  POSITIONS_TABLE_COPY,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { usePortfolioPositions } from "@/modules/portfolios/detail/hooks/use-portfolio-positions";
import { togglePositionsSort } from "@/modules/portfolios/detail/store/positions-sort.store";
import { ariaSortFor, SortableHeader } from "@/modules/table-sort/components/sortable-header";
import { PortfolioPositionTableRow } from "./portfolio-position-table-row";
import { PortfolioProfileTiles } from "./portfolio-profile-tiles";

export interface PortfolioPositionsProps {
  portfolio: PortfolioDetail;
}

export function PortfolioPositions({ portfolio }: PortfolioPositionsProps) {
  const { rows, sort, invested, goToAsset } = usePortfolioPositions(portfolio);
  if (rows.length === 0) return null;

  return (
    <>
      <hr className="border-border-primary" />
      <section className="flex flex-col gap-4">
        <Heading as="h3">{PORTFOLIO_DETAIL_COPY.investments}</Heading>
        <PortfolioProfileTiles portfolio={portfolio} />
        <Table columns={POSITIONS_TABLE_COLUMNS} layout="auto" spacing="comfortable">
          <Table.Head>
            <tr>
              <Table.HeaderCell tone="subtle" fit="fill">
                {POSITIONS_TABLE_COPY.asset}
              </Table.HeaderCell>
              <Table.HeaderCell
                tone="subtle"
                align="right"
                aria-sort={ariaSortFor(sort, POSITIONS_SORT_COLUMN.VALUE)}
              >
                <SortableHeader
                  label={POSITIONS_TABLE_COPY.value}
                  column={POSITIONS_SORT_COLUMN.VALUE}
                  sort={sort}
                  onSort={togglePositionsSort}
                />
              </Table.HeaderCell>
              <Table.HeaderCell
                tone="subtle"
                align="right"
                aria-sort={ariaSortFor(sort, POSITIONS_SORT_COLUMN.DISTRIBUTION)}
              >
                <SortableHeader
                  label={invested ? POSITIONS_TABLE_COPY.distribution : POSITIONS_TABLE_COPY.target}
                  column={POSITIONS_SORT_COLUMN.DISTRIBUTION}
                  sort={sort}
                  onSort={togglePositionsSort}
                />
              </Table.HeaderCell>
              <Table.HeaderCell
                tone="subtle"
                align="right"
                aria-sort={ariaSortFor(sort, POSITIONS_SORT_COLUMN.PRICE)}
              >
                <SortableHeader
                  label={POSITIONS_TABLE_COPY.price}
                  column={POSITIONS_SORT_COLUMN.PRICE}
                  sort={sort}
                  onSort={togglePositionsSort}
                />
              </Table.HeaderCell>
            </tr>
          </Table.Head>
          <Table.Body>
            {rows.map((row) => (
              <PortfolioPositionTableRow
                key={row.assetId}
                row={row}
                onOpen={row.assetId === CASH_ASSET_ID ? undefined : () => goToAsset(row.assetId)}
              />
            ))}
          </Table.Body>
        </Table>
      </section>
    </>
  );
}
