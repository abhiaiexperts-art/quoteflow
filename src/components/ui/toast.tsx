"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastOptions {
  id?: string;
  title?: string;
  message: string;
  type?: ToastType;
  duration?: number;
}

interface ToastItem extends ToastOptions {
  id: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
  success: (message: string, title?: string) => void;
  error: (message: string, title?: string) => void;
  warning: (message: string, title?: string) => void;
  info: (message: string, title?: string) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

// Event emitter for global toast calls outside of React component trees
type ToastListener = (toast: ToastOptions) => void;
const listeners = new Set<ToastListener>();

export const toast = {
  show: (options: ToastOptions) => {
    listeners.forEach((listener) => listener(options));
  },
  success: (message: string, title?: string) => {
    toast.show({ message, title, type: "success" });
  },
  error: (message: string, title?: string) => {
    toast.show({ message, title, type: "error" });
  },
  warning: (message: string, title?: string) => {
    toast.show({ message, title, type: "warning" });
  },
  info: (message: string, title?: string) => {
    toast.show({ message, title, type: "info" });
  },
};

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    // Fallback to global toast methods if used outside provider
    return toast;
  }
  return context;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (options: ToastOptions) => {
      const id = options.id || Math.random().toString(36).substring(2, 9);
      const newToast: ToastItem = {
        ...options,
        id,
        type: options.type || "info",
        duration: options.duration ?? 4000,
      };

      setToasts((prev) => [...prev.slice(-4), newToast]); // keep max 5 toasts

      if (newToast.duration && newToast.duration > 0) {
        setTimeout(() => {
          dismiss(id);
        }, newToast.duration);
      }
    },
    [dismiss]
  );

  useEffect(() => {
    const handleGlobalToast: ToastListener = (opts) => {
      showToast(opts);
    };
    listeners.add(handleGlobalToast);
    return () => {
      listeners.delete(handleGlobalToast);
    };
  }, [showToast]);

  const success = useCallback(
    (message: string, title?: string) => showToast({ message, title, type: "success" }),
    [showToast]
  );
  const error = useCallback(
    (message: string, title?: string) => showToast({ message, title, type: "error" }),
    [showToast]
  );
  const warning = useCallback(
    (message: string, title?: string) => showToast({ message, title, type: "warning" }),
    [showToast]
  );
  const info = useCallback(
    (message: string, title?: string) => showToast({ message, title, type: "info" }),
    [showToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, success, error, warning, info, dismiss }}>
      {children}

      {/* Floating Toast Notification Container */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none p-4 sm:p-0"
      >
        {toasts.map((t) => {
          const isSuccess = t.type === "success";
          const isError = t.type === "error";
          const isWarning = t.type === "warning";
          const isInfo = t.type === "info";

          return (
            <div
              key={t.id}
              role="alert"
              className={cn(
                "pointer-events-auto flex items-start gap-3 p-3.5 rounded-[var(--radius-lg)] bg-[var(--color-surface-card)] text-[var(--color-ink)] border shadow-xl transition-all duration-300 animate-in slide-in-from-bottom-3 fade-in",
                isSuccess && "border-emerald-500/30 dark:border-emerald-500/20",
                isError && "border-red-500/30 dark:border-red-500/20",
                isWarning && "border-amber-500/30 dark:border-amber-500/20",
                isInfo && "border-[var(--color-hairline)]"
              )}
            >
              {/* Type Icon */}
              <div className="shrink-0 mt-0.5">
                {isSuccess && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                {isError && <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />}
                {isWarning && <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
                {isInfo && <Info className="w-4 h-4 text-[var(--color-primary)]" />}
              </div>

              {/* Message Content */}
              <div className="flex-1 min-w-0 pr-1">
                {t.title && (
                  <p className="text-xs font-semibold text-[var(--color-ink)] leading-tight mb-0.5">
                    {t.title}
                  </p>
                )}
                <p className="text-xs text-[var(--color-ink-light)] leading-relaxed break-words">
                  {t.message}
                </p>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                className="shrink-0 text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors p-0.5 -mr-1 -mt-0.5 rounded cursor-pointer"
                aria-label="Dismiss toast"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
