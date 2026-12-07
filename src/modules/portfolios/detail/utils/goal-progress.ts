const MAX_PROGRESS_PERCENT = 100;

export function goalCompletedPercent(progress: number): number {
  return Math.min(MAX_PROGRESS_PERCENT, Math.max(0, Math.floor(progress)));
}
