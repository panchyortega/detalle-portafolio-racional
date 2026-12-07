import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export interface CardProps extends Omit<ComponentProps<"section">, "className"> {
  padding?: "default" | "compact";
  height?: "auto" | "fill";
  overflow?: "visible" | "clip";
}

export function Card({ padding = "default", height = "auto", overflow = "visible", ...props }: CardProps) {
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col rounded-2xl border border-border-primary bg-background-primary",
        padding === "default" ? "p-4 md:p-6" : "p-4",
        height === "fill" && "flex-1",
        overflow === "clip" && "relative isolate overflow-hidden",
      )}
      {...props}
    />
  );
}
