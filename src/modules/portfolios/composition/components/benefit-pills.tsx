import { Badge } from "@racional/ui";

import type { SearchBenefit } from "@racional/api/unified-search";

interface BenefitPillsProps {
  benefits: readonly SearchBenefit[];
}

export function BenefitPills({ benefits }: BenefitPillsProps) {
  return (
    <>
      {benefits
        .filter((benefit) => benefit.label)
        .map((benefit) => (
          <Badge key={benefit.id} tone="neutral" size="xsmall">
            {benefit.label}
          </Badge>
        ))}
    </>
  );
}
