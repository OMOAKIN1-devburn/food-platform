"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useShop } from "@/components/shop/ShopProvider";
import type { CartLine } from "./types";

// One cart per shop, so a cart for one shop never mixes with another
const KEY_PREFIX = "food-platform-cart-v2:";
const MAX_QTY = 9999;
const EMPTY: CartLine[] = [];

const caches = new Map<string, CartLine[]>();
const listeners = new Set<() => void>();

function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;
    const lines = data.filter(
      (l): l is CartLine =>
        typeof l === "object" &&
        l !== null &&
        typeof (l as CartLine).itemId === "string" &&
        Number.isInteger((l as CartLine).quantity) &&
        (l as CartLine).quantity > 0,
    );
    return lines.length > 0 ? lines : EMPTY;
  } catch {
    return EMPTY;
  }
}

function read(slug: string): CartLine[] {
  const cached = caches.get(slug);
  if (cached) return cached;
  let lines = EMPTY;
  try {
    lines = parse(window.localStorage.getItem(KEY_PREFIX + slug));
  } catch {
    lines = EMPTY;
  }
  caches.set(slug, lines);
  return lines;
}

function save(slug: string, lines: CartLine[]) {
  const next = lines.length > 0 ? lines : EMPTY;
  caches.set(slug, next);
  try {
    window.localStorage.setItem(KEY_PREFIX + slug, JSON.stringify(next));
  } catch {
    // Storage can be blocked (private mode). The cart still works until the tab closes.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key.startsWith(KEY_PREFIX)) {
      caches.clear();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const subscribeNoop = () => () => {};
const getServerSnapshot = () => EMPTY;

export function useCart() {
  const { vendor } = useShop();
  const slug = vendor.slug;

  const getSnapshot = useCallback(() => read(slug), [slug]);
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // false on the server and during hydration, true afterwards
  const ready = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  const setQuantity = useCallback(
    (itemId: string, quantity: number) => {
      const q = Math.min(Math.max(Math.floor(quantity), 0), MAX_QTY);
      const current = read(slug);
      const exists = current.some((l) => l.itemId === itemId);
      if (q === 0) {
        save(
          slug,
          current.filter((l) => l.itemId !== itemId),
        );
      } else if (exists) {
        save(
          slug,
          current.map((l) => (l.itemId === itemId ? { ...l, quantity: q } : l)),
        );
      } else {
        save(slug, [...current, { itemId, quantity: q }]);
      }
    },
    [slug],
  );

  const clear = useCallback(() => save(slug, EMPTY), [slug]);

  const quantityOf = (itemId: string) =>
    lines.find((l) => l.itemId === itemId)?.quantity ?? 0;

  const count = lines.reduce((sum, l) => sum + l.quantity, 0);

  return { lines, ready, count, quantityOf, setQuantity, clear };
}
