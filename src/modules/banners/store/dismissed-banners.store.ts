import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import { useHydrated } from "@tanstack/react-router";
import { z } from "zod";

const STORAGE_KEY = "racional.dismissed-banners";

const DISMISS_TTL_MS = 24 * 60 * 60 * 1000;

const dismissedAtSchema = z.record(z.string(), z.number()).catch({});

type DismissedAt = z.infer<typeof dismissedAtSchema>;

const NONE_DISMISSED: DismissedAt = {};

function readStored(): DismissedAt {
  if (typeof window === "undefined") return {};
  try {
    return dismissedAtSchema.parse(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}"));
  } catch {
    return {};
  }
}

const dismissedBannersStore = new Store<DismissedAt>(readStored());

if (typeof window !== "undefined") {
  dismissedBannersStore.subscribe(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(dismissedBannersStore.state));
  });
}

export function dismissBannerLocally(id: string): void {
  dismissedBannersStore.setState((state) => ({ ...state, [id]: Date.now() }));
}

export function clearDismissedBannersLocally(): void {
  dismissedBannersStore.setState(() => ({}));
}

export function isBannerDismissed(dismissedAt: DismissedAt, id: string): boolean {
  const at = dismissedAt[id];
  return at !== undefined && Date.now() - at < DISMISS_TTL_MS;
}

export function useDismissedBanners(): DismissedAt {
  const dismissed = useSelector(dismissedBannersStore, (state) => state);
  return useHydrated() ? dismissed : NONE_DISMISSED;
}
