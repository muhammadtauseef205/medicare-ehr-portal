"use client";

import { CheckCircle2 } from "lucide-react";
import { useEhr } from "@/context/EhrContext";

export function ToastStack() {
  const { toasts } = useEhr();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex max-w-xs flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 px-4 py-2.5 text-xs font-medium text-slate-900 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-[#0c1a22]/95 dark:text-slate-100"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-500" />
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
