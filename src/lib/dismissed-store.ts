import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import { useHydrated } from "@tanstack/react-router";
import { z } from "zod";

const dismissedSchema = z.record(z.string(), z.literal(true));

type Dismissed = z.infer<typeof dismissedSchema>;

function readStored(storageKey: string): Dismissed {
  if (typeof window === "undefined") return {};
  try {
    const parsed = dismissedSchema.safeParse(
      JSON.parse(window.localStorage.getItem(storageKey) ?? "{}"),
    );
    return parsed.success ? parsed.data : {};
  } catch {
    return {};
  }
}

export function createDismissedStore(storageKey: string) {
  const store = new Store<Dismissed>(readStored(storageKey));

  if (typeof window !== "undefined") {
    store.subscribe(() => {
      window.localStorage.setItem(storageKey, JSON.stringify(store.state));
    });
  }

  return {
    clear(): void {
      store.setState(() => ({}));
    },
    dismiss(id: string): void {
      store.setState((state) => ({ ...state, [id]: true }));
    },
    useIsDismissed(): (id: string) => boolean {
      const dismissed = useSelector(store, (state) => state);
      const hydrated = useHydrated();
      return (id) => !hydrated || dismissed[id] === true;
    },
  };
}
