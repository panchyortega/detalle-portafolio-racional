import { toast } from "@racional/ui";
import {
  TOAST_DURATION_MS,
  TOAST_ERROR_DURATION_MS,
  TOAST_TONE,
  type ToastInput,
} from "@/modules/toast/constants/toast";

export function showToast({ tone, ...input }: ToastInput): void {
  toast({
    ...input,
    tone,
    duration: tone === TOAST_TONE.NEGATIVE ? TOAST_ERROR_DURATION_MS : TOAST_DURATION_MS,
  });
}
