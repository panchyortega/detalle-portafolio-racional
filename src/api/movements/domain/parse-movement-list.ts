import { movementSchema } from "./schemas";
import type { Movement } from "./types";

export function parseMovementList(items: Movement[]): Movement[] {
  return items.flatMap((item) => {
    const parsed = movementSchema.safeParse(item);
    return parsed.success ? [parsed.data] : [];
  });
}
