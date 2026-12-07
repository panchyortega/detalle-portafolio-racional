import type { RecentMovement } from "@racional/api/movements";

function isReplacedBy(real: RecentMovement[]) {
  const realIds = new Set(real.map((movement) => movement.id));
  const realKhipuTransferIds = new Set(real.map((movement) => movement.khipuTransferId));
  return (movement: RecentMovement) =>
    realIds.has(movement.id) || realKhipuTransferIds.has(movement.id);
}

export function mergeOptimistic(
  real: RecentMovement[],
  optimistic: RecentMovement[],
): RecentMovement[] {
  const replaced = isReplacedBy(real);
  return [...optimistic.filter((movement) => !replaced(movement)), ...real];
}
