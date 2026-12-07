import type { Movement, RecentMovement } from "./types";

const FINISHED_STATUSES = new Set(["complete", "failed", "cancelled"]);
const WAITING_DISTRIBUTION_STATUS = "waiting_contribution_strategy";
const MOVEMENT_LOCALE = "es-CL";

function parseAmount(formatted: string | null | undefined): number {
  const normalized = (formatted ?? "")
    .replace(/[^\d,.-]/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const value = Number(normalized);
  return Number.isFinite(value) ? value : 0;
}

function formatDate(createdAt: string): string {
  return new Intl.DateTimeFormat(MOVEMENT_LOCALE, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(createdAt));
}

export function toRecentMovement(movement: Movement): RecentMovement {
  return {
    id: movement.id,
    label: movement.label,
    date: formatDate(movement.createdAt),
    createdAt: movement.createdAt,
    amount: parseAmount(movement.amountFormatted),
    currency: movement.currency,
    type: movement.type,
    status: FINISHED_STATUSES.has(movement.status) ? "complete" : "pending",
    distribution: movement.status === WAITING_DISTRIBUTION_STATUS ? "pending" : "none",
    isPrize: movement.isPrize === true,
    fromRecurring: movement.fromRecurring === true,
    khipuTransferId: movement.khipuTransferId,
  };
}
