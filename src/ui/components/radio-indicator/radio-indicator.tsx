import { cn } from "../../lib/cn";

export interface RadioIndicatorProps {
  state: "selected" | "default";
}

export function RadioIndicator({ state }: RadioIndicatorProps) {
  return (
    <span aria-hidden className="flex size-6 shrink-0 items-center justify-center">
      <span
        className={cn(
          "size-5 rounded-full",
          state === "selected" ? "border-[6px] border-content-primary" : "border border-border-primary",
        )}
      />
    </span>
  );
}
