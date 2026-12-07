import type { ReactNode } from "react";
import { Text } from "../text/text";

export interface TimestampLabelProps {
  children: ReactNode;
}

export function TimestampLabel({ children }: TimestampLabelProps) {
  return (
    <Text as="span" size="xsmall" variant="tertiary">
      {children}
    </Text>
  );
}
