import type { FallbackProps } from "react-error-boundary";
import { Button, Text } from "@racional/ui";
import { FLOW_COPY } from "@/modules/portfolios/constants/portfolios";

export function FlowLoadError({ resetErrorBoundary }: FallbackProps) {
  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Text variant="secondary">{FLOW_COPY.loadError}</Text>
      <Button variant="secondary" size="small" onClick={resetErrorBoundary}>
        {FLOW_COPY.retry}
      </Button>
    </div>
  );
}
