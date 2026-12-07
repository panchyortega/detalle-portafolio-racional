import { PROJECTION_COPY } from "@/modules/portfolios/creation/constants/creation";

export function yearsUnit(years: number): string {
  return years === 1 ? PROJECTION_COPY.yearSuffix : PROJECTION_COPY.yearsSuffix;
}

export function formatYears(years: number): string {
  return `${years} ${yearsUnit(years)}`;
}
