import type { ReactNode } from "react";
import type { ToastAction } from "@racional/ui";

export const TOAST_DURATION_MS = 5_000;

export const TOAST_ERROR_DURATION_MS = 8_000;

export const TOAST_TONE = {
  POSITIVE: "positive",
  NEGATIVE: "negative",
  NEUTRAL: "neutral",
} as const;

export type ToastTone = (typeof TOAST_TONE)[keyof typeof TOAST_TONE];

export interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  action?: ToastAction;
  leading?: ReactNode;
}
