export const safeStorage = {
  get<T>(
    key: string,
    fallback: T,
    validate?: (value: unknown) => value is T
  ): T {
    if (typeof window === "undefined") {
      return fallback;
    }

    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        return fallback;
      }
      const parsed: unknown = JSON.parse(raw);
      if (validate && !validate(parsed)) {
        return fallback;
      }
      return parsed as T;
    } catch {
      return fallback;
    }
  },

  set<T>(key: string, value: T): boolean {
    if (typeof window === "undefined") {
      return false;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  remove(key: string): void {
    if (typeof window === "undefined") {
      return;
    }

    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  },
};
