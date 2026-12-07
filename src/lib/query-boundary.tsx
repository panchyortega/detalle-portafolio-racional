import { Suspense, type ComponentType, type ReactNode } from "react";
import { ErrorBoundary, type FallbackProps } from "react-error-boundary";

interface QueryBoundaryProps {
  fallback: ReactNode;
  errorFallback?: ComponentType<FallbackProps>;
  children: ReactNode;
}

export function QueryBoundary({ fallback, errorFallback, children }: QueryBoundaryProps) {
  return (
    <ErrorBoundary
      onError={(error) => console.error("[QueryBoundary]", error)}
      {...(errorFallback ? { FallbackComponent: errorFallback } : { fallback: null })}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </ErrorBoundary>
  );
}
