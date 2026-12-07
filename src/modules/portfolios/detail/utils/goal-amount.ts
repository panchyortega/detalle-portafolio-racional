export interface GoalAmountValidation {
  belowValue: boolean;
  canSave: boolean;
}

export function goalAmountValidation(
  goal: number | null,
  initialGoal: number | null,
  currentValue: number,
): GoalAmountValidation {
  const value = goal ?? 0;
  return {
    belowValue: value > 0 && value <= currentValue,
    canSave: value > currentValue && value !== (initialGoal ?? 0),
  };
}
