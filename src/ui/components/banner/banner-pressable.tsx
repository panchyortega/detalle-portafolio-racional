import type { ReactNode, SyntheticEvent } from "react";
import { cn } from "../../lib/cn";

const SURFACE = {
  alert: "relative rounded-2xl bg-background-secondary p-4 pr-10",
  pro: "flex w-full items-stretch overflow-hidden rounded-2xl border border-border-secondary bg-background-primary",
} as const;

export const stopThen = (fn: () => void) => (event: SyntheticEvent) => {
  event.stopPropagation();
  fn();
};

export function BannerPressable({
  surface,
  onPress,
  children,
}: {
  surface: keyof typeof SURFACE;
  onPress?: () => void;
  children: ReactNode;
}) {
  if (!onPress) return <div className={SURFACE[surface]}>{children}</div>;

  return (
    <div
      role="button"
      tabIndex={0}
      className={cn(SURFACE[surface], "cursor-pointer transition-opacity hover:opacity-80")}
      onClick={onPress}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") onPress();
      }}
    >
      {children}
    </div>
  );
}
