import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { Icon } from "../icons/icons";
import { Text } from "../text/text";
import { growthBadgeVariants } from "./growth-badge.variants";

type GrowthTone = NonNullable<VariantProps<typeof growthBadgeVariants>["tone"]>;

export interface GrowthBadgeProps
  extends Omit<ComponentProps<"span">, "className"> {
  direction: "up" | "down" | "none";
  value: string;
  tone?: GrowthTone;
  frame?: "pill" | "plain";
  size?: "medium" | "small";
  minChars?: number;
  progressPercent?: number;
}

const DEFAULT_TONE: Record<GrowthBadgeProps["direction"], GrowthTone> = {
  up: "positive",
  down: "negative",
  none: "positive",
};

function clampProgress(value: number): number {
  return Math.min(100, Math.max(0, value));
}

const DIRECTION_ICON = {
  up: "arrowUpRight",
  down: "arrowDownRight",
} as const;

export function GrowthBadge({
  direction,
  value,
  tone,
  frame = "pill",
  size = "medium",
  minChars,
  progressPercent,
  ...props
}: GrowthBadgeProps) {
  const resolvedTone = tone ?? DEFAULT_TONE[direction];
  return (
    <span
      className={growthBadgeVariants({ tone: resolvedTone, frame, size })}
      style={{ "--growth-min-chars": minChars === undefined ? "auto" : `${minChars}ch` }}
      {...props}
    >
      {progressPercent === undefined ? null : (
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 -z-10 w-(--growth-progress) bg-current/15"
          style={{ "--growth-progress": `${clampProgress(progressPercent)}%` }}
        />
      )}
      {direction === "none" ? null : <Icon name={DIRECTION_ICON[direction]} size="xs" />}
      <Text as="span" size={size === "small" ? "xsmall" : "small"} variant={resolvedTone}>
        {value}
      </Text>
    </span>
  );
}
