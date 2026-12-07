import type { ReactNode } from "react";
import { Button } from "../button/button";
import { Icon, type IconName } from "../icons/icons";
import { Text } from "../text/text";
import { toastCardVariants, toastIconVariants } from "./toast.variants";

export type ToastTone = "positive" | "negative" | "neutral";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastCardProps {
  title: string;
  description?: string;
  tone?: ToastTone;
  action?: ToastAction;
  leading?: ReactNode;
}

const TONE_ICON: Record<ToastTone, IconName> = {
  positive: "circleCheck",
  negative: "circleAlert",
  neutral: "info",
};

export function ToastCard({ title, description, tone = "neutral", action, leading }: ToastCardProps) {
  return (
    <div className={toastCardVariants()}>
      {leading ?? (
        <span className={toastIconVariants({ tone })}>
          <Icon name={TONE_ICON[tone]} size="lg" />
        </span>
      )}
      <div className="flex min-w-0 flex-col">
        <Text as="span" size="small">
          {title}
        </Text>
        {description ? (
          <Text as="span" size="small" variant="secondary">
            {description}
          </Text>
        ) : null}
      </div>
      {action ? (
        <Button variant="secondary" size="xsmall" onClick={action.onClick}>
          {action.label}
        </Button>
      ) : null}
    </div>
  );
}
