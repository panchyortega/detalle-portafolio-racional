import { SHARES_COPY } from "@/modules/portfolios/constants/portfolios";

export function sharesLabel(sharesFormatted: string): string {
  return `${sharesFormatted} ${sharesFormatted === "1" ? SHARES_COPY.share : SHARES_COPY.shares}`;
}

export function formatShareCount(shares: number): string {
  return sharesLabel(shares.toLocaleString("es-CL", { maximumFractionDigits: 0 }));
}
