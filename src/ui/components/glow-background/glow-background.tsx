import { cn } from "../../lib/cn";

export const GLOW_DEFAULT_COLOR = "#768B9A";

export interface GlowBackgroundProps {
  color?: string;
  state?: "visible" | "hidden";
  position?: "top-right" | "top-center";
}

export function GlowBackground({
  color = GLOW_DEFAULT_COLOR,
  state = "visible",
  position = "top-right",
}: GlowBackgroundProps) {
  return (
    <span
      aria-hidden
      style={{ "--glow": color }}
      className={cn(
        "pointer-events-none absolute top-0 -z-10 aspect-square transition-opacity duration-700 ease-out",
        position === "top-right" ? "right-[-125%] -mt-[150%] w-[250%]" : "left-1/2 w-[min(130%,56rem)] -translate-x-1/2 -translate-y-1/2",
        "bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--glow)_60%,transparent)_0%,color-mix(in_srgb,var(--glow)_47%,transparent)_20%,color-mix(in_srgb,var(--glow)_31%,transparent)_40%,color-mix(in_srgb,var(--glow)_16%,transparent)_60%,color-mix(in_srgb,var(--glow)_6%,transparent)_80%,transparent_100%)]",
        state === "visible" ? "opacity-70" : "opacity-0",
      )}
    />
  );
}
