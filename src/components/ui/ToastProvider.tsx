"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

export type ToastTone = "info" | "success" | "error";

export interface ToastInput {
  title: string;
  message?: string;
  tone?: ToastTone;
}

interface ToastRecord extends ToastInput {
  id: number;
}

interface ToastContextValue {
  showToast: (toast: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastRecord | null>(null);
  const timerRef = useRef<number | null>(null);
  const counterRef = useRef(0);

  const dismiss = useCallback(() => {
    setToast(null);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const showToast = useCallback(
    ({ title, message, tone = "info" }: ToastInput) => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      counterRef.current += 1;
      setToast({ id: counterRef.current, title, message, tone });
      timerRef.current = window.setTimeout(() => {
        setToast(null);
        timerRef.current = null;
      }, 4000);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-20 right-4 z-50 flex max-w-[calc(100vw-2rem)] sm:max-w-sm"
      >
        {toast ? (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-ink)] shadow-xl"
          >
            <span className="mt-0.5 shrink-0" aria-hidden="true">
              {toast.tone === "success" ? (
                <CheckCircle2 className="h-5 w-5 text-[var(--color-green)]" />
              ) : toast.tone === "error" ? (
                <AlertCircle className="h-5 w-5 text-[var(--color-danger)]" />
              ) : (
                <Info className="h-5 w-5 text-[var(--color-gold)]" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-snug">{toast.title}</p>
              {toast.message ? (
                <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                  {toast.message}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss notification"
              className="inline-flex min-h-11 min-w-11 -mr-2 -my-2 items-center justify-center rounded-full text-[var(--ww-muted-light)] transition-colors hover:text-[var(--ww-snow)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
