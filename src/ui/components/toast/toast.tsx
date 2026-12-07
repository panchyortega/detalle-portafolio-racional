import { Toaster as SonnerToaster, toast as sonnerToast } from "sonner";
import { ToastCard, type ToastAction, type ToastCardProps } from "./toast-card";

export type { ToastAction, ToastTone } from "./toast-card";

export interface ToastOptions extends ToastCardProps {
  duration?: number;
}

const TOASTER_OFFSET = 16;

const TOASTER_GAP = 8;

const TOASTER_WIDTH = "560px";

function dismissingAction(action: ToastAction, id: string | number): ToastAction {
  return {
    label: action.label,
    onClick: () => {
      sonnerToast.dismiss(id);
      action.onClick();
    },
  };
}

export function toast({ duration, action, ...card }: ToastOptions): void {
  sonnerToast.custom(
    (id) => <ToastCard {...card} action={action ? dismissingAction(action, id) : undefined} />,
    { duration },
  );
}

export function Toaster() {
  return (
    <SonnerToaster
      position="top-center"
      offset={TOASTER_OFFSET}
      gap={TOASTER_GAP}
      style={{ "--width": TOASTER_WIDTH }}
      toastOptions={{ className: "w-full" }}
    />
  );
}
