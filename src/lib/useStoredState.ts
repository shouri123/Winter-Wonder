"use client";

import { useCallback, useSyncExternalStore } from "react";
import { safeStorage } from "@/lib/storage";

const STORAGE_EVENT = "ww:local-storage-change";

function subscribeToStorageKey(key: string, onChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleNativeStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === key) {
      onChange();
    }
  };

  const handleCustomStorage = (event: Event) => {
    const detail = (event as CustomEvent<{ key?: string }>).detail;
    if (!detail?.key || detail.key === key) {
      onChange();
    }
  };

  window.addEventListener("storage", handleNativeStorage);
  window.addEventListener(STORAGE_EVENT, handleCustomStorage);

  return () => {
    window.removeEventListener("storage", handleNativeStorage);
    window.removeEventListener(STORAGE_EVENT, handleCustomStorage);
  };
}

function notifyKeyChanged(key: string): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key } }));
  }
}

export function useStoredState<T>(
  key: string,
  fallback: T,
  validate?: (value: unknown) => value is T
): [T, (next: T | ((prev: T) => T)) => void, () => void] {
  const subscribe = useCallback(
    (onStoreChange: () => void) => subscribeToStorageKey(key, onStoreChange),
    [key]
  );

  // Cache snapshot string so useSyncExternalStore gets referentially stable object values
  const getSnapshotRaw = useCallback(() => {
    if (typeof window === "undefined") return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }, [key]);

  const rawValue = useSyncExternalStore(subscribe, getSnapshotRaw, () => null);

  let value = fallback;
  if (rawValue !== null) {
    try {
      const parsed: unknown = JSON.parse(rawValue);
      if (!validate || validate(parsed)) {
        value = parsed as T;
      }
    } catch {
      value = fallback;
    }
  }

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const current = safeStorage.get(key, fallback, validate);
      const resolved =
        typeof next === "function"
          ? (next as (prev: T) => T)(current)
          : next;
      safeStorage.set(key, resolved);
      notifyKeyChanged(key);
    },
    [key, fallback, validate]
  );

  const resetValue = useCallback(() => {
    safeStorage.remove(key);
    notifyKeyChanged(key);
  }, [key]);

  return [value, setValue, resetValue];
}
