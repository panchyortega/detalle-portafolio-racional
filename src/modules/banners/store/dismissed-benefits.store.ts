import { createDismissedStore } from "@/lib/dismissed-store";
import { BENEFITS_DISMISSED_STORAGE_KEY } from "@/lib/storage-keys";

const store = createDismissedStore(BENEFITS_DISMISSED_STORAGE_KEY);

export const dismissBenefit = store.dismiss;

export const useDismissedBenefits = store.useIsDismissed;

export const clearDismissedBenefits = store.clear;
