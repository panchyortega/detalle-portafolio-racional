import type { RecentMovement } from "@racional/api/movements";

const rowDateFormatter = new Intl.DateTimeFormat("es-CL", {
  timeZone: "America/Santiago",
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function rowDate(movement: RecentMovement): string {
  return rowDateFormatter.format(new Date(movement.createdAt));
}
